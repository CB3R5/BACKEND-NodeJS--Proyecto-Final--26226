import { Router } from 'express';
import { getJerseys } from '../controllers/jerseyController.js';

const router = Router();

router.get('/', getJerseys);
router.get('/:id', getJe