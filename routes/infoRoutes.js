import express from 'express';
import { getAllAnswers } from '../controllers/infoController.js';
const router = express.Router();

router.get('/', getAllAnswers);

export default router;
