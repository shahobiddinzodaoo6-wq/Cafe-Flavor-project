"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const prisma_exception_filter_1 = require("./common/filters/prisma-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({ origin: 'http://localhost:3000', credentials: true });
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new prisma_exception_filter_1.PrismaExceptionFilter());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Flavor Cafe API')
        .setDescription('Backend API for the Flavor cafe management system. ' +
        'Supports menu browsing, order placement with custom ingredients, ' +
        'and real-time admin notifications via WebSockets (Socket.io namespace: /orders).\n\n' +
        '**Authentication:** Use `POST /api/auth/register` or `POST /api/auth/login` to get a JWT token, ' +
        'then click **Authorize** and enter: `Bearer <token>`')
        .setVersion('1.0')
        .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' }, 'access-token')
        .addTag('Auth', 'Register and login')
        .addTag('Categories', 'Menu categories (GET public, mutations ADMIN)')
        .addTag('Products', 'Menu products (GET public, mutations ADMIN)')
        .addTag('Ingredients', 'Extra ingredients (GET public, mutations ADMIN)')
        .addTag('Users', 'User management (ADMIN)')
        .addTag('Orders', 'Order placement and status management')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = process.env.PORT ?? 3001;
    await app.listen(port);
    console.log(`Application running on:  http://localhost:${port}/api`);
    console.log(`Swagger docs at:          http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map