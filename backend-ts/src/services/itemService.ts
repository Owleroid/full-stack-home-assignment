import fs from "fs";
import path from "path";
import { Item, PaginatedResponse } from "../types";

const DATA_FILE = path.join(__dirname, "../../../data/items.json");
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

interface CacheEntry {
  data: Item[];
  timestamp: number;
}

let dataCache: CacheEntry | null = null;

// Data access functions
export async function readItems(): Promise<Item[]> {
  if (dataCache && Date.now() - dataCache.timestamp < CACHE_TTL) {
    return dataCache.data;
  }

  const data = await fs.promises.readFile(DATA_FILE, "utf-8");
  const items = JSON.parse(data) as Item[];
  dataCache = { data: items, timestamp: Date.now() };
  return items;
}

export async function writeItems(items: Item[]): Promise<void> {
  await fs.promises.writeFile(DATA_FILE, JSON.stringify(items, null, 2));
  dataCache = { data: items, timestamp: Date.now() };
}

// Query functions
export async function findItems(
  query?: string,
  page: number = 1,
  limit: number = 1000
): Promise<PaginatedResponse<Item>> {
  let items = await readItems();
  const total = items.length;

  if (query) {
    const searchRegex = new RegExp(
      query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );
    items = items.filter((item) => searchRegex.test(item.name));
  }

  // Calculate pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedItems = items.slice(startIndex, endIndex);
  const totalPages = Math.ceil(items.length / limit);

  return {
    data: paginatedItems,
    total: items.length,
    page,
    limit,
    totalPages,
  };
}

export async function findItemById(id: number): Promise<Item | null> {
  const items = await readItems();
  try {
    const item = items.find((item) => item.id === id);
    return item || null;
  } catch (error) {
    return null;
  }
}

export async function createItem(item: Omit<Item, "id">): Promise<Item> {
  if (!item.name || !item.price) {
    throw new Error("Name and price are required");
  }
  const items = await readItems();
  const newItem = {
    name: item.name,
    price: item.price,
    id: Math.max(...items.map((i) => i.id), 0) + 1,
  } as Item;
  items.push(newItem);
  await writeItems(items);
  return newItem;
}
