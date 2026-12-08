const mongoose = require('mongoose')

const LikesSchema = mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    like: {
        type: Boolean,
        default: false
    }
})

module.exports = mongoose.model("Likes", LikesSchema)