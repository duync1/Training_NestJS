import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;
    const startTime = Date.now();

    this.logger.log(`→ ${method} ${url}`);

    return next.handle().pipe(
      tap({
        next: () => {
          const response = context.switchToHttp().getResponse<Response>();
          const delay = Date.now() - startTime;
          this.logger.log(
            `← ${method} ${url} ${response.statusCode} - ${delay}ms`,
          );
        },
        error: (error: unknown) => {
          const delay = Date.now() - startTime;
          const status =
            error && typeof error === 'object' && 'status' in error
              ? (error.status as number)
              : 500;
          this.logger.error(`← ${method} ${url} ${status} - ${delay}ms`);
        },
      }),
    );
  }
}
