import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Vérifie chaque corps de requête à partir de son DTO
  // et refuse les champs qui n'y sont pas déclarés.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Documentation Swagger : http://localhost:3000/api
  const swaggerConfig = new DocumentBuilder()
    .setTitle('API E-commerce')
    .setDescription('Gestion des produits et des utilisateurs')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document);

  const port = app.get(ConfigService).get<string>('PORT') ?? '3000';
  await app.listen(port);
  console.log(`API : http://localhost:${port}`);
  console.log(`Swagger : http://localhost:${port}/api`);
}
await bootstrap();
