import { Router } from "express";
import {jogosRotas} from './jogos.rotas';

export const rotas = Router();

rotas.use('/jogos', jogosRotas);