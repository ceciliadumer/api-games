import express from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import { rotas } from './rotas/index';
import { registrarRequisicao } from './middlewares/registrar-requisicao';
import { exigirJson } from './middlewares/exigir-json';
import { rotaNaoEncontrada } from './middlewares/rota-nao-encontrada';
import { tratarErros } from './middlewares/tratar-erros';
import { ambiente } from './config/ambiente';

const documento = YAML.load('./docs/openapi.yaml');

export const app = express();

app.disable('x-powered-by');

app.use('/docs', swaggerUi.serve, swaggerUi.setup(documento));
app.use(registrarRequisicao);
app.use(exigirJson);
app.use(express.json({ limit: ambiente.limiteCorpo }));
app.use(rotas);
app.use(rotaNaoEncontrada);
app.use(tratarErros);