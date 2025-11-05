import express from "express";
import cors from "cors";
import clientesRouter from "./routes/clientes.ts";
import veiculosRouter from "./routes/veiculos.ts";
import servicosRouter from "./routes/servicos.ts";

const app = express();
app.use(cors());
app.use(express.json());

// Rotas
app.use("/clientes", clientesRouter);
app.use("/veiculos", veiculosRouter);
app.use("/servicos", servicosRouter);

app.listen(3333, () => console.log("🚀 Servidor rodando em http://localhost:3333"));
