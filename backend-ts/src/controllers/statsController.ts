import { Request, Response, NextFunction } from "express";
import * as statsService from "../services/statsService";

/**
 * Get statistics about items (total count and average price)
 * @returns Stats object containing total items and average price
 * @throws {AppError} 500 - If there's an error calculating stats
 */
export async function getStats(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const stats = await statsService.getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
}
