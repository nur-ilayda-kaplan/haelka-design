// One-time seed script: copies each fallback product's full image gallery
// (data/products.ts's fallbackProducts) into the product_images table,
// matched by slug. Run after supabase/migrations/001_phase1_status_audit_product_images.sql.
//
// Usage: npm run seed:product-images
//
// Reads fallbackProducts directly instead of hand-copying file paths into
// SQL, so filenames with spaces/parentheses/Turkish characters can't get
// transcribed incorrectly.

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvLocal(): void {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) {
    return;
  }
  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    const eq = trimmed.indexOf("=");
    if (eq === -1) {
      continue;
    }
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

async function main() {
  const { createClient } = await import("@supabase/supabase-js");
  const { fallbackProducts } = await import("../data/products");

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error(
      "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set (checked process.env and .env.local).",
    );
    process.exitCode = 1;
    return;
  }

  const supabase = createClient(url, key);

  for (const product of fallbackProducts) {
    const { data: row, error: findError } = await supabase
      .from("products")
      .select("id")
      .eq("slug", product.slug)
      .maybeSingle();

    if (findError || !row) {
      console.warn(
        `Skipping ${product.slug}: not found in products table (${findError?.message ?? "no matching row"}).`,
      );
      continue;
    }

    const { error: deleteError } = await supabase
      .from("product_images")
      .delete()
      .eq("product_id", row.id);

    if (deleteError) {
      console.error(
        `Failed clearing existing images for ${product.slug}: ${deleteError.message}`,
      );
      continue;
    }

    const rows = product.images.map((image_url, index) => ({
      product_id: row.id,
      image_url,
      sort_order: index,
    }));

    const { error: insertError } = await supabase
      .from("product_images")
      .insert(rows);

    if (insertError) {
      console.error(
        `Failed inserting images for ${product.slug}: ${insertError.message}`,
      );
      continue;
    }

    console.log(`Seeded ${rows.length} images for ${product.slug}.`);
  }
}

main();
