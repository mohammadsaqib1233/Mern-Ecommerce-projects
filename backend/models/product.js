
// "title": "Macebook Air M2",
// "description": "Apple M2 chip Laptop",
// "price": 85000,
// "category":  "Laptop",
// "image": "https://example.com/mac.jpg",
// "stock": 10


import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
    },
    image: {
        type: String,
    },
    stock: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true,
});


export default mongoose.model('Product', productSchema)




