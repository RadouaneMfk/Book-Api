import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title : {
        type: String, 
        required: [true, "book title is required"]
    },
    author : {
        type: String,
        required: [true, "author name is required"]
    },
    genre: String,
    publishYear: {
        type: Number,
        required: [true, "publish year is required"]
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
}, { timestamps : true }
);

const Book = mongoose.model('Book', bookSchema);

export default Book;