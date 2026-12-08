const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    productName: { 
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    images: [{
        url:{
            type: String,
            required: true,
            trim: true
        },
        publicId:{
            type: String,
            trim: true
        },
    }],
    thumbnails: [{
        url:{
            type: String,
            trim: true
        },
        publicId:{
            type: String,
            trim: true
        },
    }],
    category: {
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true,
        min: 0
    },
    stock:{
        type: Number,
        required: true,
        min: 0
    },
    sold:{
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Product', ProductSchema)