import { CampoOrdenacao, JogoNovo, JogoParcial } from "../tipos/jogo";


export function lerId(text:String): number | undefined {
    const id = Number(text);

    if (id <= 0 || !Number.isInteger(id)) {
        return undefined;
    }

    return id;
}

function ehTexto(valor: unknown): boolean {
    return typeof valor === 'string' && valor.trim() !== '' && valor.length <= 100;
}

// Aceita apenas datas reais no formato AAAA-MM-DD
function ehData(valor: unknown): boolean {
    if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        return false;
    }
    const data = new Date(valor);
    return !Number.isNaN(data.getTime()) && data.toISOString().startsWith(valor);
}

export function ehJogoParcial(valor: unknown): valor is JogoParcial {
    if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        (candidato.titulo === undefined || ehTexto(candidato.titulo)) &&
        (candidato.plataforma === undefined || ehTexto(candidato.plataforma)) &&
        (candidato.preco === undefined || typeof candidato.preco === 'number') &&
        (candidato.dataLancamento === undefined || ehData(candidato.dataLancamento)) &&
        (candidato.estoque === undefined || typeof candidato.estoque === 'number') &&
        (candidato.ativo === undefined || typeof candidato.ativo === 'boolean') &&
        (candidato.descricao === undefined ||
            (typeof candidato.descricao === 'string' && candidato.descricao.length <= 500))
    );
}

export function ehJogoNovo(valor:unknown): valor is JogoNovo {
    if (!ehJogoParcial(valor)) {
        return false;
    }

    return(
        valor.titulo !== undefined &&
        valor.plataforma !== undefined &&
        valor.preco !== undefined &&
        valor.dataLancamento !== undefined &&
        valor.estoque !== undefined
    );
}

export function lerTexto(valor:unknown): string | undefined {
    return typeof valor === 'string' && valor.trim() !== '' ? valor.trim() : undefined;
}

export function lerNumero(valor:unknown): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? undefined : Number(texto);
}

export function lerInteiro(valor:unknown, padrao: number): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? padrao : lerId(texto);
}


const CAMPOS_ORDENACAO: string[] = ['titulo', 'preco', 'estoque'];

export function ehCampoOrdenacao(valor:string): valor is CampoOrdenacao {
    return CAMPOS_ORDENACAO.includes(valor);
}

// undefined = não veio; null = valor inválido
export function lerBooleano(valor:unknown): boolean | undefined | null {
    if (valor === undefined) return undefined;
    if (valor === 'true') return true;
    if (valor === 'false') return false;
    return null;
}
