import express, { Router } from 'express'
import { tutorProfileController } from './tutorProfile.controller';


const router = express.Router();

router.post('/api/tutor-profiles',
   tutorProfileController.createTutorProfile
)

export const tutorProfileRouter:Router = router;