import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Listar todos os veículos
router.get("/", async (_, res) => {
  const veiculos = await prisma.veiculo.findMany({
    include: { cliente: true, servicos: true },
  });
  res.json(veiculos);
});

// Criar veículo
router.post("/", async (req, res) => {
  const { marca, modelo, ano, placa, clienteId } = req.body;
  try {
    const novo = await prisma.veiculo.create({
      data: { marca, modelo, ano, placa, clienteId },
    });
    res.json(novo);
  } catch (error) {
    res.status(400).json({ error: "Erro ao criar veículo", detalhes: error });
  }
});

// Buscar veículo por ID
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const veiculo = await prisma.veiculo.findUnique({
    where: { id },
    include: { cliente: true, servicos: true },
  });
  if (!veiculo) return res.status(404).json({ error: "Veículo não encontrado" });
  res.json(veiculo);
});

export default router;
