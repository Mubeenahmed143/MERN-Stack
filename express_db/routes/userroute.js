import express from  'express'
const router=express.Router();
import UserRController from '../controllers/usercontroller.js';

router.get('/mes',UserRController.mess)

router.post('/reg', UserRController.signup)
router.post('/logn', UserRController.login)
router.post('/logut', UserRController.logout)
router.get('/showuser', UserRController.GetAllDoc)
router.post('/forgot-password', UserRController.forgot_password);
router.post('/reset/:token', UserRController.reset_password);

export default router
