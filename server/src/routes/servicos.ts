import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Listar todos os serviços
router.get("/", async (_, res) => {
  const servicos = await prisma.servico.findMany({
    include: { veiculo: true },
  });
  res.json(servicos);
});

// Criar novo serviço
router.post("/", async (req, res) => {
  const { descricao, valor, status, veiculoId } = req.body;
  try {
    const novo = await prisma.servico.create({
      data: { descricao, valor, status, veiculoId },
    });
    res.json(novo);
  } catch (error) {
    res.status(400).json({ error: "Erro ao criar serviço", detalhes: error });
  }
});

// Atualizar status
router.put("/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const atualizado = await prisma.servico.update({
    where: { id },
    data: { status },
  });
  res.json(atualizado);
});

export default router;
