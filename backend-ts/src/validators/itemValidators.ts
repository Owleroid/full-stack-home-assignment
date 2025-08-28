import { Item } from "../types";

export function validateQueryParams(query: {
  limit?: unknown;
  page?: unknown;
  q?: unknown;
}): string[] {
  const errors: string[] = [];

  if (query.limit !== undefined) {
    const limitNum = Number(query.limit);
    if (isNaN(limitNum) || limitNum < 1) {
      errors.push("limit must be a positive number");
    }
  }

  if (query.page !== undefined) {
    const pageNum = Number(query.page);
    if (isNaN(pageNum) || pageNum < 1) {
      errors.push("page must be a positive number");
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

  const numId = parseInt(id, 10);
  if (isNaN(numId) || numId < 1) {
    throw new Error("Invalid ID format");
  }

  return numId;
}

export function validateItemPayload(data: unknown): Omit<Item, "id"> {
  const errors: string[] = [];

  if (!data || typeof data !== "object") {
    throw new Error("Invalid item data");
  }

  const { name, price } = data as Record<string, unknown>;

  if (!name || typeof name !== "string") {
    errors.push("name is required and must be a string");
  }

  if (typeof price !== "number" || price <= 0) {
    errors.push("price must be a positive number");
  }

  if (errors.length > 0) {
    throw new Error(errors.join(", "));
  }

  return data as Omit<Item, "id">;
}
