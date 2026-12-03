import { futimes } from "node:fs";
import { CampoOrdenacao, JogoNovo, JogoParcial } from "../tipos/jogo";


export function lerId(text:String): number | undefined {
    const id = Number(text);

    if (id <= 0 || !Number.isInteger(id)) {
        return undefined;
    }

    return id;
}

export function ehJogoParcial(valor: unknown): valor is JogoParcial {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        (typeof candidato.titulo === 'string' || candidato.titulo === undefined) &&
        (typeof candidato.preco === 'number' || candidato.preco === undefined) &&
        (typeof candidato.estoque === 'number' || candidato.estoque === undefined)
    );
}

export function ehJogoNovo(valor:unknown): valor is JogoNovo {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return(
        typeof candidato.titulo === 'string' &&
        typeof candidato.preco === 'number' &&
        typeof candidato.estoque === 'number'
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


const CAMPOS_ORDENACAO: string[] = ['nome', 'preco', 'estoque'];

export function ehCampoOrdenacao(valor:string): valor is CampoOrdenacao {
    return CAMPOS_ORDENACAO.includes(valor);
}

export function ehBoolean(valor:unknown): boolean {
    if (valor == 'true') {
        return true;
    }

    return false;
}