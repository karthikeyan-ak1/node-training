import { AppDataSource } from "./dataSource";


async function bootstrap() {
  try {
    await AppDataSource.initialize();
    console.log("PostgreSQL connected successfully");
  } catch (err) {
    console.error("DB connection failed", err);
  }
}

bootstrap();
