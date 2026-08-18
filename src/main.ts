import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// import { RoleGuard } from './auh/role.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.useGlobalGuards(new RoleGuard());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
