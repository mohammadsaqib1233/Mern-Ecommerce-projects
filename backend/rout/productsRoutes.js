import express from 'express';
import {
    createProduct,
    getallproduct,
    updateproduct,
    deleteproduct
} from '../controllers/productController.js';


const router = express.Router();

router.post('/add', createProduct);

router.get('/', getallproduct);

router.put('/update/:id', updateproduct);

router.delete('/delete/:id', deleteproduct);


export default router;