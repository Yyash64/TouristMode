import express from 'express';
import { analyzeUser } from '../controllers/analysis.controller.js';

const router = express.Router();

router.get('/:handle', analyzeUser);

export default router;