import express from "express";
import authRoutes from "./routes/auth.routes"
import dashboardRoutes from "./routes/dashboard.routes"
import adminRoutes from "./routes/admin.routes"
import userRoutes from "./routes/user.routes"

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/home", dashboardRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes )

export default app;
