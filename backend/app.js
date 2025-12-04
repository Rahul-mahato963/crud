import express from "express";
import cors from "cors";          // <-- import cors
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(cors());                // <-- enable CORS for all origins
app.use(express.json());
app.use("/api/users", userRoutes);

export default app;
