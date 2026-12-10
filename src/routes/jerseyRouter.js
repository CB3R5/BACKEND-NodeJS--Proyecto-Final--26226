import { Router } from 'express';
import { getJerseys, getJersey, postJersey} from '../controllers/jerseyController.js';

const router = Router();

router.get('/', getJerseys);
router.get('/:id', getJersey);

router.post('/', postJersey);

export default router;