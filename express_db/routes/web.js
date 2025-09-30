import express from  'express'
const router=express.Router();
import StudentController from '../controllers/studentcontroller.js';
import { auth, authorize } from '../middelware/auth.js';

//ye authorization ki example ha
router.get('/mes',auth,authorize(['admin']),StudentController.mess)
router.get('/',StudentController.GetAllDoc)

router.post('/',StudentController.CreateDoc)


router.get('/:id',StudentController.GetSingleADocById)
router.put('/:id',StudentController.updateDocById)
router.delete('/:id',StudentController.deleteDocById)



export default router