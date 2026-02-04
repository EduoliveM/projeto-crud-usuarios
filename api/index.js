import express from "express";
import userRoutes from "./Routes/users.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/usuarios", userRoutes);
app.post("/usuarios", userRoutes);
app.put("/usuarios/:id", userRoutes);
app.delete("/usuarios/:id", userRoutes);

app.listen(8800, () => {
  console.log("🚀 API rodando na porta 8800");
});

export default app;
