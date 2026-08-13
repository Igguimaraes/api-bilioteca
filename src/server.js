import express from "express";
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";

const PORT = 3000;
const app = express();

app.use(express.json());

app.use(authRoutes);

app.use(bookRoutes);

app.listen(PORT, () => {
  console.log(` API,  Rodando na porta, http://localhost:${PORT}`);
});
