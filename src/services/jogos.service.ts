import { ErroNegocio } from '../erros/erro-negocio';
import * as repositorio from '../repositorios/jogos.repositorio';
import {
    Estatisticas, FiltrosJogo, Pagina, Jogo, JogoNovo, JogoParcial,
} from '../tipos/jogo';


// ---------- Regras auxiliares (não exportadas) ----------
function garantirEncontrado(jogo: Jogo | undefined): Jogo {
    if (!jogo) {
        throw new ErroNegocio('nao-encontrado', 'Jogo não encontrado');
    }
    return jogo;
}
function validarPreco(preco: number | undefined): void {
    if (preco !== undefined && preco <= 0) {
        throw new ErroNegocio('regra-violada', 'O preço deve ser maior que zero');
    }
}
function validarEstoque(estoque: number | undefined): void {
    if (estoque !== undefined && (!Number.isInteger(estoque) || estoque < 0)) {
        throw new ErroNegocio('regra-violada', 'O estoque deve ser um inteiro maior ou igual a zero');
    }
}
async function garantirTituloDisponivel(titulo: string, plataforma: string, idAtual?: number): Promise<void> {
    const existente = await repositorio.buscarPorTituloEPlataforma(titulo, plataforma);
    if (existente && existente.id !== idAtual) {
        throw new ErroNegocio('conflito', `Já existe o jogo "${titulo}" para a plataforma "${plataforma}"`);
    }
}

// ---------- Operações ----------
export function pesquisar(filtros: FiltrosJogo): Promise<Pagina<Jogo>> {
    return repositorio.pesquisar(filtros);
}
export async function buscar(id: number): Promise<Jogo> {
    return garantirEncontrado(await repositorio.buscar(id));
}
export async function criar(dados: JogoNovo): Promise<Jogo> {
    validarPreco(dados.preco);
    validarEstoque(dados.estoque);
    await garantirTituloDisponivel(dados.titulo, dados.plataforma);
    return repositorio.criar(dados);
}
export async function substituir(id: number, dados: JogoNovo): Promise<Jogo> {
    await buscar(id);
    validarPreco(dados.preco);
    validarEstoque(dados.estoque);
    await garantirTituloDisponivel(dados.titulo, dados.plataforma, id);
    return garantirEncontrado(await repositorio.substituir(id, dados));
}
export async function atualizar(id: number, dados: JogoParcial): Promise<Jogo> {
    const atual = await buscar(id);
    validarPreco(dados.preco);
    validarEstoque(dados.estoque);
    // no PATCH, o campo que não veio continua com o valor atual
    await garantirTituloDisponivel(dados.titulo ?? atual.titulo, dados.plataforma ?? atual.plataforma, id);
    return garantirEncontrado(await repositorio.atualizar(id, dados));
}

export async function remover(id: number): Promise<void> {
    const jogo = await buscar(id);
    if (jogo.estoque > 0) {
        throw new ErroNegocio('conflito',
            'Jogo com estoque não pode ser removido. Zere o estoque antes.');
    }
    await repositorio.remover(id);
}
export async function estatisticas(): Promise<Estatisticas> {
    const jogos = await repositorio.listar();
    return {
        total: jogos.length,
        valorEmEstoque: jogos.reduce(
            (total, jogo) => total + jogo.preco * jogo.estoque, 0),
    };
}
/* A ordem das verificações importa: primeiro existe? (404), depois as regras (422, 409).
Alterar um jogo inexistente responde 404, mesmo que o título esteja repetido. */