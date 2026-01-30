import { Request, Response } from 'express';

import { prisma } from '../prisma.js';

type ProdutoCreateBody = {
  nome?: unknown;
  precoCents?: unknown;
  imageUrl?: unknown;
};

type ProdutoUpdateBody = {
  nome?: unknown;
  precoCents?: unknown;
  imageUrl?: unknown;
};

function toIntId(value: string): number | null {
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

function isNullableString(v: unknown): v is string | null {
  return v === null || typeof v === 'string';
}

function isNonNegativeInt(v: unknown): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0;
}

export async function listar(req: Request, res: Response): Promise<Response> {
  const produtos = await prisma.produto.findMany({
    orderBy: { id: 'desc' },
  });
  return res.json(produtos);
}

export async function obter(req: Request, res: Response): Promise<Response> {
  const id = toIntId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'id inválido' });

  const produto = await prisma.produto.findUnique({ where: { id } });
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });

  return res.json(produto);
}

export async function criar(req: Request, res: Response): Promise<Response> {
  const body = req.body as ProdutoCreateBody;

  if (!isNonEmptyString(body.nome)) {
    return res.status(400).json({ erro: 'Campo "nome" é obrigatório' });
  }

  // Aceita precoCents como number ou string numérica para facilitar a vida dos alunos
  const precoCentsRaw = body.precoCents;
  const precoCentsNumber =
    typeof precoCentsRaw === 'string' ? Number(precoCentsRaw) : precoCentsRaw;

  if (!isNonNegativeInt(precoCentsNumber)) {
    return res
      .status(400)
      .json({ erro: 'Campo "precoCents" deve ser um inteiro >= 0' });
  }

  if (body.imageUrl !== undefined && !isNullableString(body.imageUrl)) {
    return res
      .status(400)
      .json({ erro: 'Campo "imageUrl" deve ser string ou null' });
  }

  const produto = await prisma.produto.create({
    data: {
      nome: body.nome.trim(),
      precoCents: precoCentsNumber,
      imageUrl: body.imageUrl === undefined ? null : body.imageUrl,
    },
  });

  return res.status(201).json(produto);
}

export async function atualizar(req: Request, res: Response): Promise<Response> {
  const id = toIntId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'id inválido' });

  const body = req.body as ProdutoUpdateBody;

  const data: { nome?: string; precoCents?: number; imageUrl?: string | null } = {};

  if (body.nome !== undefined) {
    if (!isNonEmptyString(body.nome)) {
      return res.status(400).json({ erro: 'Campo "nome" inválido' });
    }
    data.nome = body.nome.trim();
  }

  if (body.precoCents !== undefined) {
    const precoCentsNumber =
      typeof body.precoCents === 'string' ? Number(body.precoCents) : body.precoCents;

    if (!isNonNegativeInt(precoCentsNumber)) {
      return res
        .status(400)
        .json({ erro: 'Campo "precoCents" deve ser um inteiro >= 0' });
    }
    data.precoCents = precoCentsNumber;
  }

  if (body.imageUrl !== undefined) {
    if (!isNullableString(body.imageUrl)) {
      return res
        .status(400)
        .json({ erro: 'Campo "imageUrl" deve ser string ou null' });
    }
    data.imageUrl = body.imageUrl;
  }

  try {
    const produto = await prisma.produto.update({ where: { id }, data });
    return res.json(produto);
  } catch (e: unknown) {
    // Prisma lança erro se o registro não existe
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
}

export async function remover(req: Request, res: Response): Promise<Response> {
  const id = toIntId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'id inválido' });

  try {
    await prisma.produto.delete({ where: { id } });
    return res.status(204).send();
  } catch (e: unknown) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
}
