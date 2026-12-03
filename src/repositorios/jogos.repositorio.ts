import { prisma } from "../config/banco";
import { Jogo as JogoBanco } from '../generated/prisma/client';
import { FiltrosJogo, Pagina, Jogo, JogoNovo, JogoParcial } from "../tipos/jogo";

// Mapeia o registro do banco para o tipo da aplicação (Aula 16)
function paraJogo(registro: JogoBanco): Jogo {
  return {
    id: registro.id,
    titulo: registro.titulo,
    plataforma: registro.plataforma,
    preco: Number(registro.preco),
    dataLancamento: registro.dataLancamento.toISOString().slice(0, 10),
    estoque: registro.estoque,
    ativo: registro.ativo,
    descricao: registro.descricao ?? undefined,
  };
}

export async function listar(): Promise<Jogo[]> {
  const registros = await prisma.jogo.findMany({ orderBy: { id: 'asc' } });
  return registros.map(paraJogo);
}

export async function buscar(id: number): Promise<Jogo | undefined> {
  const registro = await prisma.jogo.findUnique({ where: { id } });
  return registro ? paraJogo(registro) : undefined;
}

export async function buscarPorTituloEPlataforma(titulo: string, plataforma: string): Promise<Jogo | undefined> {
  const registro = await prisma.jogo.findFirst({ where: { titulo, plataforma } });
  return registro ? paraJogo(registro) : undefined;
}

export async function criar(dados: JogoNovo): Promise<Jogo> {
  const registro = await prisma.jogo.create({
    data: {
      titulo: dados.titulo,
      plataforma: dados.plataforma,
      preco: dados.preco,
      dataLancamento: new Date(dados.dataLancamento),
      estoque: dados.estoque,
      ativo: dados.ativo,
      descricao: dados.descricao,
    },
  });
  return paraJogo(registro);
}

export async function substituir(id: number, dados: JogoNovo): Promise<Jogo | undefined> {
  if (!(await buscar(id))) {
    return undefined;
  }

  const registro = await prisma.jogo.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      plataforma: dados.plataforma,
      preco: dados.preco,
      dataLancamento: new Date(dados.dataLancamento),
      estoque: dados.estoque,
      ativo: dados.ativo ?? true, // PUT: o que não veio volta ao padrão
      descricao: dados.descricao ?? null, // PUT: o que não veio é apagado
    },
  });
  return paraJogo(registro);
}

export async function atualizar(id: number, dados: JogoParcial): Promise<Jogo | undefined> {
  if (!(await buscar(id))) {
    return undefined;
  }

  const registro = await prisma.jogo.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      plataforma: dados.plataforma,
      preco: dados.preco,
      dataLancamento: dados.dataLancamento ? new Date(dados.dataLancamento) : undefined,
      estoque: dados.estoque,
      ativo: dados.ativo,
      descricao: dados.descricao, // PATCH: undefined não altera a coluna
    },
  });
  return paraJogo(registro);
}

export async function remover(id: number): Promise<boolean> {
  const resultado = await prisma.jogo.deleteMany({ where: { id } });
  return resultado.count > 0;
}

export async function pesquisar(filtros: FiltrosJogo): Promise<Pagina<Jogo>> {
  const where = {
    titulo: filtros.busca ? { contains: filtros.busca } : undefined,
    plataforma: filtros.plataforma,
    preco: { gte: filtros.precoMin, lte: filtros.precoMax },
    estoque: filtros.emEstoque === undefined ? undefined : filtros.emEstoque ? { gt: 0 } : 0,
  };
  const [registros, total] = await Promise.all([
    prisma.jogo.findMany({
      where,
      orderBy: filtros.ordem ? { [filtros.ordem]: filtros.direcao } : { id: 'asc' },
      skip: (filtros.pagina - 1) * filtros.limite,
      take: filtros.limite,
    }),
    prisma.jogo.count({ where }),
  ]);
  return {
    dados: registros.map(paraJogo),
    total,
    pagina: filtros.pagina,
    limite: filtros.limite,
  };
}
