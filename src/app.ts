import express from 'express';
import { rotas } from './rotas/index';
import { registrarRequisicao } from './middlewares/registrar-requisicao';
import { exigirJson } from './middlewares/exigir-json';
import { rotaNaoEncontrada } from './middlewares/rota-nao-encontrada';
import { tratarErros } from './middlewares/tratar-erros';
import { ambiente } from './config/ambiente';
import { documentacao } from './config/documentacao';

export const app = express();

app.disable('x-powered-by');

app.use('/docs', ...documentacao);
app.use(registrarRequisicao);
app.use(exigirJson);
app.use(express.json({ limit: ambiente.limiteCorpo }));
app.use(rotas);
app.use(rotaNaoEncontrada);
app.use(tratarErros);