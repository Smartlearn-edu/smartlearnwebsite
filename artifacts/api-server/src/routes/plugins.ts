import { Router, type IRouter } from "express";
import { db, pool, pluginsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin, adminLogin, loginRateLimiter } from "../middlewares/auth";
import { insertPluginSchema, updatePluginSchema } from "@workspace/db";

const router: IRouter = Router();

let pluginColumnsEnsured = false;
async function ensurePluginColumns() {
  if (pluginColumnsEnsured) return;
  try {
    await pool.query("ALTER TABLE IF EXISTS plugins ADD COLUMN IF NOT EXISTS video_url text");
    await pool.query("ALTER TABLE IF EXISTS plugins ADD COLUMN IF NOT EXISTS kofi_url text");
    await pool.query("ALTER TABLE IF EXISTS plugins ADD COLUMN IF NOT EXISTS show_kofi boolean NOT NULL DEFAULT true");
    await pool.query("ALTER TABLE IF EXISTS plugins ADD COLUMN IF NOT EXISTS show_freemius boolean NOT NULL DEFAULT false");
    pluginColumnsEnsured = true;
  } catch {
    // Ignore here; the subsequent Drizzle query will surface real connection errors.
  }
}

router.post("/admin/login", loginRateLimiter, adminLogin);

router.get("/plugins", async (_req, res) => {
  try {
    await ensurePluginColumns();
    const rows = await db
      .select()
      .from(pluginsTable)
      .orderBy(pluginsTable.id);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch plugins" });
  }
});

router.get("/plugins/:slug", async (req, res) => {
  try {
    await ensurePluginColumns();
    const [row] = await db
      .select()
      .from(pluginsTable)
      .where(eq(pluginsTable.slug, req.params.slug));
    if (!row) {
      res.status(404).json({ error: "Plugin not found" });
      return;
    }
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch plugin" });
  }
});

router.post("/plugins", requireAdmin, async (req, res) => {
  try {
    await ensurePluginColumns();
    const data = insertPluginSchema.parse(req.body);
    const normalized = {
      ...data,
      videoUrl: data.videoUrl?.trim() ? data.videoUrl.trim() : null,
      kofiUrl: data.kofiUrl?.trim() ? data.kofiUrl.trim() : null,
    };
    const [row] = await db.insert(pluginsTable).values(normalized).returning();
    res.status(201).json(row);
  } catch (err: unknown) {
    if (err && typeof err === "object" && "issues" in err) {
      res.status(400).json({ error: "Validation failed", details: err });
      return;
    }
    res.status(500).json({ error: "Failed to create plugin" });
  }
});

router.patch("/plugins/:id", requireAdmin, async (req, res) => {
  try {
    await ensurePluginColumns();
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }
    const data = updatePluginSchema.parse(req.body);
    const normalized = {
      ...data,
      ...(data.videoUrl !== undefined
        ? { videoUrl: data.videoUrl?.trim() ? data.videoUrl.trim() : null }
        : {}),
      ...(data.kofiUrl !== undefined
        ? { kofiUrl: data.kofiUrl?.trim() ? data.kofiUrl.trim() : null }
        : {}),
      updatedAt: new Date(),
    };
    const [row] = await db
      .update(pluginsTable)
      .set(normalized)
      .where(eq(pluginsTable.id, id))
      .returning();
    if (!row) {
      res.status(404).json({ error: "Plugin not found" });
      return;
    }
    res.json(row);
  } catch (err: unknown) {
    if (err && typeof err === "object" && "issues" in err) {
      res.status(400).json({ error: "Validation failed", details: err });
      return;
    }
    res.status(500).json({ error: "Failed to update plugin" });
  }
});

router.delete("/plugins/:id", requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }
    const [row] = await db
      .delete(pluginsTable)
      .where(eq(pluginsTable.id, id))
      .returning();
    if (!row) {
      res.status(404).json({ error: "Plugin not found" });
      return;
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete plugin" });
  }
});

export default router;
