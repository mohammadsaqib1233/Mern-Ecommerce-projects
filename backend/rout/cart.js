import express from 'express';
import {
    addToCart,
    removeItem,
    updateQuantity,
    getCartbyUserId
} from '../controllers/cartController.js';

const router = express.Router();



// add item to cart

router.post('/add', addToCart);

router.post('/remove', removeItem);

router.post('/update', updateQuantity);

router.get('/:userId', getCartbyUserId);


export default router;