import { Request, Response, NextFunction } from "express";

// AppError lets us attach a status code to any error
export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}
 
// Global error handler — registered LAST in app.ts
export const errorHandler = (
    err: AppError | Error, req: Request, res: Response, next: NextFunction) => {
  const statusCode = (err as AppError).statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};
