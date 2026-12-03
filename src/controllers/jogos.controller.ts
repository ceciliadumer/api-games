import { type Request, type Response } from "express";
import * as service from "../services/jogos.service";
import { FiltrosJogo } from "../tipos/jogo";
import { HttpStatus } from "../tipos/http";
import {
  ehJogoNovo,
  ehJogoParcial,
  lerId,
  ehCampoOrdenacao,
  lerInteiro,
  lerNumero,
  lerTexto,
  lerBooleano,
} from "../validacao/jogo.validacao";
import { ErroHttp } from "../erros/erro-http";

type RequisicaoComId = Request<{ id: string }>;

export function obterId(req: RequisicaoComId): number {
  const id = lerId(req.params.id);

  if (id === undefined) {
    throw new ErroHttp(HttpStatus.badRequest, "id inválido");
  }
  return id;
}

export function obterFiltros(query: Request["query"]): FiltrosJogo {
  const pagina = lerInteiro(query.pagina, 1);
  const limite = lerInteiro(query.limite, 10);
  const precoMin = lerNumero(query.precoMin);
  const precoMax = lerNumero(query.precoMax);
  const ordem = lerTexto(query.ordem);
  const direcao = lerTexto(query.direcao) ?? "asc";
  const emEstoque = lerBooleano(query.emEstoque);

  if (pagina === undefined || limite === undefined || limite > 100) {
    throw new ErroHttp(
      HttpStatus.badRequest,
      "pagina e limite devem ser inteiros positivos (limite máximo: 100)"
    );
  }
  if (Number.isNaN(precoMin) || Number.isNaN(precoMax)) {
    throw new ErroHttp(HttpStatus.badRequest, "precoMin e precoMax devem ser números");
  }
  if (ordem !== undefined && !ehCampoOrdenacao(ordem)) {
    throw new ErroHttp(HttpStatus.badRequest, "ordem deve ser titulo, preco ou estoque");
  }
  if (direcao !== "asc" && direcao !== "desc") {
    throw new ErroHttp(HttpStatus.badRequest, "direcao deve ser asc ou desc");
  }
  if (emEstoque === null) {
    throw new ErroHttp(HttpStatus.badRequest, "emEstoque deve ser true ou false");
  }

  return {
    busca: lerTexto(query.busca),
    plataforma: lerTexto(query.plataforma),
    precoMin,
    precoMax,
    ordem,
    direcao,
    pagina,
    limite,
    emEstoque,
  };
}

export async function listar(req: Request, res: Response): Promise<void> {
  const resultado = await service.pesquisar(obterFiltros(req.query));
  res.status(HttpStatus.ok).json(resultado);
}

export async function buscar(req: RequisicaoComId, res: Response): Promise<void> {
  const jogo = await service.buscar(obterId(req));
  res.status(HttpStatus.ok).json(jogo);
}

export async function criar(req: Request, res: Response): Promise<void> {
  const corpo: unknown = req.body;

  if (!ehJogoNovo(corpo)) {
    throw new ErroHttp(HttpStatus.invalidEntity, "Campos obrigatórios: titulo, plataforma, preco, dataLancamento (AAAA-MM-DD) e estoque");
  }

  const novo = await service.criar(corpo);
  res.status(HttpStatus.created).location(`/jogos/${novo.id}`).json(novo);
}

export async function substituir(req: RequisicaoComId, res: Response): Promise<void> {
  const id = obterId(req);
  const corpo: unknown = req.body;

  if (!ehJogoNovo(corpo)) {
    throw new ErroHttp(HttpStatus.invalidEntity, "Campos obrigatórios: titulo, plataforma, preco, dataLancamento (AAAA-MM-DD) e estoque");
  }

  res.status(HttpStatus.ok).json(await service.substituir(id, corpo));
}

export async function atualizar(req: RequisicaoComId, res: Response): Promise<void> {
  const id = obterId(req);
  const corpo: unknown = req.body;

  if (!ehJogoParcial(corpo)) {
    throw new ErroHttp(HttpStatus.invalidEntity, "Campos com tipo ou formato inválido");
  }

  res.status(HttpStatus.ok).json(await service.atualizar(id, corpo));
}

export async function remover(req: RequisicaoComId, res: Response): Promise<void> {
  await service.remover(obterId(req));
  res.status(HttpStatus.noContent).end();
}

export async function estatisticas(req: Request, res: Response): Promise<void> {
  res.status(HttpStatus.ok).json(await service.estatisticas());
}