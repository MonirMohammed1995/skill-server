import express, { Router } from 'express'
import { tutorController } from './tutor.controller';

const router = express.Router();

router.post('/',
    tutorController.createTutor
)

export const reviewRouter:Router = router;