import { Router } from "express";
import {jogosRotas} from './jogos.rotas';
import { categoriasRotas } from "./categorias.rotas";

export const rotas = Router();

rotas.use('/jogos', jogosRotas);

rotas.use('/categorias',categoriasRotas);