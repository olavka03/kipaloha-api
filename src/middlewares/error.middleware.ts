import { NextFunction, Request, Response, ErrorRequestHandler } from 'express';
import { ApiError } from '@exceptions';

export const errorMiddleware: ErrorRequestHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof ApiError) {
    const { status, errors, message } = error;

    res.status(status).send({ message, success: false, errors });

    return;
  }

  res.status(500).send({
    message: (error as Error).message || 'Internal error',
    success: false,
    errors: {},
  });

  return;
};
