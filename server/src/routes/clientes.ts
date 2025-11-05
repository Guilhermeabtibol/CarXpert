import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Listar todos os clientes
router.get("/", async (_, res) => {
  const clientes = await prisma.cliente.findMany({ include: { veiculos: true } });
  res.json(clientes);
});

// Criar cliente
router.post("/", async (req, res) => {
  const { nome, telefone, email } = req.body;
  const novo = await prisma.cliente.create({ data: { nome, telefone, email } });
  res.json(novo);
});

export default router;
