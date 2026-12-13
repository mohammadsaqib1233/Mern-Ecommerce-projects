import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoute from './rout/authRoutes.js';
import prouctrouts from './rout/productsRoutes.js';
import CartRouts from './rout/cart.js';
import addressRoutes from './rout/address.js';
import orderRoutes from './rout/order.js';
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoute);
app.use('/api/products', prouctrouts);
app.use('/api/cart', CartRouts);
app.use('/api/address', addressRoutes);
app.use('/api/order', orderRoutes);

app.get('/', (req, res) => {
    res.send('Api is Running');
})

connectDB();

app.listen(5001, () => {
    console.log('server is Running 5001');
})
