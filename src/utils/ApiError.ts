export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly code?: string;

  constructor(
    statusCode: number,
    message: string,
    isOperational = true,
    code?:  string
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.code = code;

    Error.captureStackTrace(this, this.constructor);
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static badRequest(message: string, code?: string): ApiError {
    return new ApiError(400, message, true, code);
  }

  static unauthorized(message = 'Unauthorized'): ApiError {
    return new ApiError(401, message, true, 'UNAUTHORIZED');
  }

  static forbidden(message = 'Forbidden'): ApiError {
    return new ApiError(403, message, true, 'FORBIDDEN');
  }

  static notFound(message = 'Resource not found'): ApiError {
    return new ApiError(404, message, true, 'NOT_FOUND');
  }

  static conflict(message:  string): ApiError {
    return new ApiError(409, message, true, 'CONFLICT');
  }

  static unprocessableEntity(message: string): ApiError {
    return new ApiError(422, message, true, 'UNPROCESSABLE_ENTITY');
  }

  static internal(message = 'Internal server error'): ApiError {
    return new ApiError(500, message, false, 'INTERNAL_ERROR');
  }
}