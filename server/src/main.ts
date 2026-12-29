import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Тот же порт указан в target прокси: client/vite.config.ts.
  await app.listen(3000);
}
await bootstrap();
