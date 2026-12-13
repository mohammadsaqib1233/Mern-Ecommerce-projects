import mongoose from "mongoose";

const userschema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
}, {
    timestamps: true
})

export default mongoose.model('User', userschema);


// "name" : "saqib",
// "email" : "msaqib@gmail.com",
// "password": "12345" 