import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { logger } from '../config/logger';
import { config } from '../config';
import mongoose from 'mongoose';
import { ZodError } from 'zod';

export const errorConverter = (
  err: Error,
  _req: Request,
  _res: Response,
  next: NextFunction
): void => {
  let error = err;

  if (!(error instanceof ApiError)) {
    // Handle Mongoose validation errors
    if (error instanceof mongoose.Error.ValidationError) {
      const messages = Object.values(error.errors).map((e) => e.message);
      error = ApiError.badRequest(messages.join(', '), 'VALIDATION_ERROR');
    }
    // Handle Mongoose cast errors (invalid ObjectId)
    else if (error instanceof mongoose.Error.CastError) {
      error = ApiError.badRequest(`Invalid ${error.path}:  ${error.value}`, 'CAST_ERROR');
    }
    // Handle duplicate key errors
    else if ((error as { code?: number }).code === 11000) {
      error = ApiError.conflict('Duplicate field value entered');
    }
    // Handle Zod validation errors
    else if (error instanceof ZodError) {
      const messages = error.issues.map((e) => `${e.path.join('.')}: ${e.message}`);
      error = ApiError.badRequest(messages.join(', '), 'VALIDATION_ERROR');
    }
    // Handle other errors
    else {
      const statusCode = 500;
      const message = error.message || 'Internal Server Error';
      error = new ApiError(statusCode, message, false);
    }
  }

  next(error);
};

export const errorHandler = (
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const { statusCode = 500, message, code, isOperational } = err;

  // Log error
  if (! isOperational) {
    logger.error('Unexpected error:', {
      message:  err.message,
      stack: err.stack,
      statusCode,
    });
  } else {
    logger.warn('Operational error:', { message, statusCode, code });
  }

  const response = {
    success: false,
    message,
    code,
    ...(config.env === 'development' && {
      stack: err.stack,
    }),
  };

  res.status(statusCode).json(response);
};

// 404 handler
export const notFoundHandler = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  next(ApiError.notFound(`Route ${req.originalUrl} not found`));
};