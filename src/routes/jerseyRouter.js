import { Router } from 'express';
import { getJerseys, getJersey, postJersey} from '../controllers/jerseyController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', getJerseys);
router.get('/:id', getJersey);

router.post('/', verifyToken, postJersey);

export default router;