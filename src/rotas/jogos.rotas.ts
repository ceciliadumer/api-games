import { Router } from "express";
import * as controller from '../controllers/jogos.controller';
import {metodoNaoPermitido} from '../middlewares/metodo-nao-permitido'

export const jogosRotas = Router();

jogosRotas.route('/estatisticas')
  .get(controller.estatisticas)
  .all(metodoNaoPermitido);

jogosRotas.route('/')
.get(controller.listar)
.post(controller.criar)
.all(metodoNaoPermitido);

jogosRotas.route('/:id')
.get(controller.buscar)
.patch(controller.atualizar)
.put(controller.substituir)
.delete(controller.remover)
.all(metodoNaoPermitido)