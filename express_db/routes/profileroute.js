import express from  'express'

import ProfilController from '../controllers/profilecontroller.js';
import { auth, authorize } from '../middelware/auth.js';
const router=express.Router();
router.get('/pro', auth, ProfilController.getProfile);
router.post('/pro', auth, ProfilController.createProfile);
router.put('/pro',auth,  ProfilController.updateProfile);


export default router


//authorization ki example student waly route web.js m ha//