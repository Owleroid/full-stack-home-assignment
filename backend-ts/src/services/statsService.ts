import { Item, Stats } from "../types";
import { mean } from "../utils/stats";
import { readItems } from "./itemService";

// Cache configuration
const CACHE_DURATION = 5000; // 5 seconds
interface StatsCache {
  data: Stats;
  timestamp: number;
}
let statsCache: StatsCache | null = null;

function calculateStats(items: Item[]): Stats {
  if (items.length === 0) {
    return { total: 0, averagePrice: 0 };
  }

  const prices = items.map((item) => item.price);
  return {
    total: items.length,
    averagePrice: Number(mean(prices).toFixed(2)),
  };
}

export async function getStats(): Promise<Stats> {
  if (statsCache && Date.now() - statsCache.timestamp < CACHE_DURATION) {
    return statsCache.data;
  }

  const items = await readItems();
  const stats = calculateStats(items);
  statsCache = { data: stats, timestamp: Date.now() };
  return stats;
}
