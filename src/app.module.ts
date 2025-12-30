import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './modules/products/products.module';
import { AuthModule } from './modules/auth/auth.module';
import { Product } from './modules/products/entities/product.entity';
import { User } from './modules/auth/entities/user.entity';
import { JwtAuthGuard } from './commons/guards/jwt-auth.guard';
import { RolesGuard } from './commons/guards/roles.guard';
import { TransformInterceptor } from './commons/interceptors/transform.interceptor';
import { LoggingInterceptor } from './commons/interceptors/logging.interceptor';
import { config } from './config';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: config.database.type,
      host: config.database.host,
      port: config.database.port,
      username: config.database.username,
      password: config.database.password,
      database: config.database.database,
      entities: [Product, User],
      synchronize: config.database.synchronize,
    }),
    ProductsModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
  ],
})
export class AppModule {}
