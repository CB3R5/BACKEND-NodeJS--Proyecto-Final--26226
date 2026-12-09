import { Router } from 'express';
import { getJerseys, getJersey } from '../controllers/jerseyController.js';

const router = Router();

router.get('/', getJerseys);
router.get('/:id', getJersey);

export default router;