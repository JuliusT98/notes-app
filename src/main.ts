import * as crypto from "crypto";

(global as any).crypto = crypto;

import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableCors(); // allow frontend dev server to talk to API

    // Swagger (OpenAPI)
    const config = new DocumentBuilder()
        .setTitle('Notes API')
        .setDescription('API for the Notes App')
        .setVersion('1.0')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    app.useGlobalPipes(
        new ValidationPipe({
            transform: true, //Daten/Parameter in JSON
            whitelist: true,
        }),
    );
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();