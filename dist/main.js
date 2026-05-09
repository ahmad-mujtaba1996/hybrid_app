"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.TCP,
        options: { port: 8889 },
    });
    await app.startAllMicroservices();
    await app.listen(3000);
    console.log('Hybrid app is running on port number: 3000 (REST) and 8889(TCP)');
}
bootstrap();
//# sourceMappingURL=main.js.map