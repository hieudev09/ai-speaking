import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { createLogger } from '@ai-platform/logger';

const log = createLogger('ExceptionsFilter');

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      response.status(status).json(
        typeof body === 'string'
          ? { statusCode: status, message: body }
          : body,
      );
      return;
    }

    const err = exception instanceof Error ? exception : new Error(String(exception));
    log.error(
      {
        err,
        method: request.method,
        url: request.url,
      },
      `Unhandled exception: ${err.message}`,
    );

    const isProd = process.env['NODE_ENV'] === 'production';
    const message = isProd
      ? 'Internal server error'
      : `Internal server error: ${err.message}`;

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message,
    });
  }
}
