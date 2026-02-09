import app from "./app";
import { AppDataSource } from "./dataSource";

const PORT = 3000;

async function startServer() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Server connection failed", err);
  }
}

startServer();
