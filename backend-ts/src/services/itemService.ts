import fs from "fs/promises";
import path from "path";
import { Item } from "../types";

const DATA_PATH = path.join(__dirname, "../../../data/items.json");

// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
interface CacheEntry {
  data: Item[];
  timestamp: number;
}
let dataCache: CacheEntry | null = null;

// Data access functions
export async function readItems(): Promise<Item[]> {
  if (dataCache && Date.now() - dataCache.timestamp < CACHE_DURATION) {
    return dataCache.data;
  }

  const raw = await fs.readFile(DATA_PATH, "utf-8");
  const data = JSON.parse(raw);
  dataCache = { data, timestamp: Date.now() };
  return data;
}

export async function writeItems(items: Item[]): Promise<void> {
  await fs.writeFile(DATA_PATH, JSON.stringify(items, null, 2));
  dataCache = { data: items, timestamp: Date.now() };
}

// Query functions
export async function findItems(
  query?: string,
  limit?: number
): Promise<Item[]> {
  let items = await readItems();

  if (query) {
    const searchRegex = new RegExp(
      query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );
    items = items.filter((item) => searchRegex.test(item.name));
  }

  if (limit && limit > 0) {
    items = items.slice(0, limit);
  }

  return items;
}

export async function findItemById(id: number): Promise<Item | null> {
  const items = await readItems();
  return (
    items.find((i): i is Item => {
      if (typeof i.id !== "number") {
        console.warn(`Invalid item ID type found in data: ${typeof i.id}`);
        return false;
      }
      return i.id === id;
    }) || null
  );
}

export async function createItem(item: Omit<Item, "id">): Promise<Item> {
  if (!item.name || !item.price) {
    throw new Error("Item must have name and price");
  }
  const items = await readItems();
  const newItem = { ...item, id: Date.now() } as Item;
  items.push(newItem);
  await writeItems(items);
  return newItem;
}
