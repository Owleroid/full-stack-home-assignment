import { Request, Response, NextFunction } from "express";
import { AppError } from "../types";
import * as itemService from "../services/itemService";
import {
  validateQueryParams,
  validateId,
  validateItemPayload,
} from "../validators/itemValidators";

/**
 * Get a list of items with optional filtering and pagination
 * @param req.query.q - Optional search query to filter items by name
 * @param req.query.page - Optional page number (default: 1)
 * @param req.query.limit - Optional items per page (default: 10)
 * @returns List of items matching the criteria with pagination info
 * @throws {AppError} 400 - If query parameters are invalid
 */
export async function getItems(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const validationErrors = validateQueryParams(req.query);
    if (validationErrors.length > 0) {
      const err: AppError = new Error(
        `Invalid parameters: ${validationErrors.join(", ")}`
      );
      err.status = 400;
      throw err;
    }

    const { q, page, limit } = req.query;
    const items = await itemService.findItems(
      q as string | undefined,
      page ? parseInt(page as string) : 1,
      limit ? parseInt(limit as string) : 10
    );
    res.json(items);
  } catch (err) {
    next(err);
  }
}

/**
 * Get a single item by its ID
 * @param req.params.id - The ID of the item to retrieve
 * @returns The item if found
 * @throws {AppError} 400 - If ID is invalid
 * @throws {AppError} 404 - If item is not found
 */
export async function getItemById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    let itemId: number;
    try {
      itemId = validateId(req.params.id);
    } catch (error) {
      const validationError =
        error instanceof Error ? error : new Error("Invalid ID parameter");
      const err: AppError = new Error(
        `Invalid ID parameter: ${validationError.message}`
      );
      err.status = 400;
      throw err;
    }

    const item = await itemService.findItemById(itemId);
    if (!item) {
      const err: AppError = new Error(`Item with ID ${itemId} not found`);
      err.status = 404;
      throw err;
    }

    res.json(item);
  } catch (err) {
    next(err);
  }
}

/**
 * Create a new item
 * @param req.body - The item data (name and price required)
 * @returns The newly created item
 * @throws {AppError} 400 - If the item data is invalid
 */
export async function createItem(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const validatedData = validateItemPayload(req.body);
    const newItem = await itemService.createItem(validatedData);
    res.status(201).json(newItem);
  } catch (error) {
    const err: AppError =
      error instanceof Error ? error : new Error("Invalid request");
    err.status = 400;
    next(err);
  }
}
