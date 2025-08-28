import { Item } from "../types";

export function validateQueryParams(query: {
  limit?: unknown;
  q?: unknown;
}): string[] {
  const errors: string[] = [];

  if (query.limit !== undefined) {
    const limitNum = Number(query.limit);
    if (isNaN(limitNum) || limitNum < 1) {
      errors.push("limit must be a positive number");
    }
  }

  if (query.q !== undefined && typeof query.q !== "string") {
    errors.push("search query must be a string");
  }

  return errors;
}

export function validateId(id: unknown): number {
  if (typeof id !== "string") {
    throw new Error("ID must be provided");
  }

  const parsedId = parseInt(id, 10);
  if (isNaN(parsedId) || parsedId < 1) {
    throw new Error("ID must be a positive integer");
  }

  return parsedId;
}

export function validateItemPayload(data: unknown): Omit<Item, "id"> {
  const errors: string[] = [];

  if (!data || typeof data !== "object") {
    throw new Error("Invalid payload: expected an object");
  }

  const { name, price, ...rest } = data as Record<string, unknown>;

  if (!name || typeof name !== "string") {
    errors.push("name must be a non-empty string");
  }

  if (typeof price !== "number" || isNaN(price) || price < 0) {
    errors.push("price must be a positive number");
  }

  if (errors.length > 0) {
    throw new Error(`Invalid item data: ${errors.join(", ")}`);
  }

  return { name, price, ...rest } as Omit<Item, "id">;
}
