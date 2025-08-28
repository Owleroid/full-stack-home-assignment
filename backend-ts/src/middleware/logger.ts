import { Request, Response, NextFunction } from "express";
import chalk from "chalk";

interface RequestTimer {
  start: number;
  end?: number;
}

interface LoggerOptions {
  excludePaths?: string[];
  logBody?: boolean;
  logQuery?: boolean;
}

const defaultOptions: LoggerOptions = {
  excludePaths: ["/health", "/metrics"],
  logBody: true,
  logQuery: true,
};

// Color-coded status ranges
const getStatusColor = (status: number): chalk.Chalk => {
  if (status >= 500) return chalk.red;
  if (status >= 400) return chalk.yellow;
  if (status >= 300) return chalk.cyan;
  if (status >= 200) return chalk.green;
  return chalk.white;
};

// Format request/response size
const formatBytes = (bytes: number): string => {
  if (bytes === 0) return "0 B";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

export default (options: LoggerOptions = defaultOptions) => {
  const timers = new WeakMap<Request, RequestTimer>();

  return (req: Request, res: Response, next: NextFunction): void => {
    // Skip logging for excluded paths
    if (options.excludePaths?.includes(req.path)) {
      return next();
    }

    // Start timer
    timers.set(req, { start: Date.now() });

    // Log request
    console.log(
      "\n" + chalk.bold("→ Request:"),
      chalk.blue.bold(req.method),
      req.originalUrl
    );

    // Log headers
    console.log(
      chalk.dim("Headers:"),
      JSON.stringify(
        {
          "user-agent": req.headers["user-agent"],
          "content-type": req.headers["content-type"],
          "content-length": req.headers["content-length"],
        },
        null,
        2
      )
    );

    // Log query parameters if present and enabled
    if (options.logQuery && Object.keys(req.query).length > 0) {
      console.log(chalk.dim("Query:"), JSON.stringify(req.query, null, 2));
    }

    // Log request body if present and enabled
    if (options.logBody && req.body && Object.keys(req.body).length > 0) {
      console.log(chalk.dim("Body:"), JSON.stringify(req.body, null, 2));
    }

    // Capture response data
    const originalSend = res.send;
    res.send = function (body: any): Response {
      res.send = originalSend;
      const timer = timers.get(req);
      if (timer) {
        timer.end = Date.now();
        const duration = timer.end - timer.start;
        const statusColor = getStatusColor(res.statusCode);
        const contentLength = Buffer.byteLength(
          typeof body === "string" ? body : JSON.stringify(body)
        );

        // Log response
        console.log(
          chalk.bold("← Response:"),
          statusColor.bold(`${res.statusCode} ${res.statusMessage}`),
          chalk.dim(`(${duration}ms)`)
        );
        console.log(chalk.dim("Size:"), formatBytes(contentLength));
        console.log(""); // Empty line for separation
      }
      return originalSend.call(this, body);
    };

    next();
  };
};
