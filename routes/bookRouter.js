import express from "express";
import Book from "../models/book.js";

const BookRouter = express.Router();

BookRouter.post('/api/v1/books', async (req, res) => {
    try {
        const {title, author, genre, publishYear, isAvailable} = req.body;
        const isExisted = await Book.findOne({title, author});
        if (isExisted)
            return res.status(409).json({error: 'Book already exist!'});
        const newBook = await Book.create({
            title,
            author,
            genre,
            publishYear,
            isAvailable,
        })
        res.status(201).json(newBook);
    } catch (error) {
        res.status(409).json({ error : error.message });
    }
})

BookRouter.get('/api/v1/books', async (req, res) => {
    try {
        const books = await Book.find();
        res.status(201).json(books);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

BookRouter.get('/api/v1/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

BookRouter.delete('/api/v1/books/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        res.status(201).json( {message: "book deleted successfully"});
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

BookRouter.put('/api/v1/books/:id', async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.status(200).json(updatedBook);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

export default BookRouter;