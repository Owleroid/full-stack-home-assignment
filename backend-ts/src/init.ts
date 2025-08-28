import fs from "fs";
import path from "path";

const DATA_FILE = path.join(__dirname, "../../data/items.json");
const MIN_ITEMS = 2000;

export function ensureItemsExist(): void {
  try {
    // Check if items.json exists and has enough items
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      const items = JSON.parse(data);

      if (Array.isArray(items) && items.length >= MIN_ITEMS) {
        console.log(`✅ Items file exists with ${items.length} items`);
        return;
      }
    }

    // If we get here, we need to generate items
    console.log(
      "⚠️  Items file missing or insufficient, generating 2000 items..."
    );

    // Run the generation script
    const { execSync } = require("child_process");
    execSync("npm run generate-items", {
      cwd: path.join(__dirname, ".."),
      stdio: "inherit",
    });

    console.log("✅ Items generated successfully");
  } catch (error) {
    console.error("❌ Failed to ensure items exist:", error);
    console.log('Please run "npm run generate-items" manually');
  }
}
