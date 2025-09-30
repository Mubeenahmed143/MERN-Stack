import express from  'express'
const router=express.Router();
import productController from '../controllers/productcontroller.js';



router.post('/add', productController.postProduct);
router.get('/',productController.fetchalldata)
router.delete('/:id',productController.deleteById)
router.put('/:id',productController.updateProduct)

router.get('/:id',productController.GetSingleADocById)
export default router
