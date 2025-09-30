import express from  'express'
const router=express.Router();
import Category from '../controllers/category.js';



router.get('/',Category.getCategories);
router.post('/',Category.CreateDoc)
router.get('/:id',Category.Singlecat)
router.put('/:id',Category.updateDocById)
router.delete('/:id',Category.deleteDocById)

export default router