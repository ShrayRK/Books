const express = require("express")
const cors = require("cors")
const app = express()
require("dotenv").config()
const { InitializeConnection } = require("./db/db.connect");
const Book = require("./models/book.models");

app.use(cors())
app.use(express.json())

InitializeConnection();

app.get("/", (req, res) => {
    res.send("Hello, From Books Library Server.")
})

async function createBook(newBook){
    try {
        const book = new Book(newBook);
        const savedBook = await book.save();
        return savedBook
    } catch (error) {
        throw error;
    }
}

app.post("/books", async (req, res) => {
    try {
        const addedBook = await createBook(req.body)
        res.status(202).json({message: "New book added successfully.", book: addedBook})
    } 
    catch (error) {
        res.status(500).json({error: "Failed to add book."})
    }
})

async function readAllBooks(){
    try {
        const allBooks = await Book.find()
        return allBooks;
    } catch (error) {
        console.log(error)
    }
}

app.get("/books", async (req, res) => {
    try {
        const books = await readAllBooks()
        if (books.length != 0) {
            res.json(books)
        } else {
            res.status(404).json({error: "No books found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch books."})
    }
})

async function readBookByTitle(bookTitle){
    try {
        const bookByTitle = await Book.findOne({title: bookTitle})
        return bookByTitle;
    } catch (error) {
        console.log(error)
    }
}

app.get("/books/:title", async (req, res) => {
    try {
        const book = await readBookByTitle(req.params.title)
    if (book) {
        res.json(book)
    } else {
        res.status(404).json({error: "Book not found."})
    }
    } catch (error) {
        res.status(500).json({error: "Failed to find books."})
    }
})

async function readBooksByAuthor(bookAuthor){
    try {
        const bookByAuthor = await Book.find({author: bookAuthor})
        return bookByAuthor;
    } catch (error) {
        throw error
    }
}

app.get("/books/author/:author", async(req, res) => {
    try {
        const books = await readBooksByAuthor(req.params.author)
        if (books.length != 0) {
            res.json(books)
        } else {
            res.status(404).json({error: "Books not found."})
        }
    } catch (error) {
        res.status(500).json({error: "Data not found."})
    }
})

async function readAllBooksByGenre(bookGenre){
    try {
        const bookByGenre = await Book.find({genre: bookGenre})
        return bookByGenre
    } catch (error) {
        throw error
    }
}

app.get("/books/genre/:genre", async (req, res) => {
    try {
        const books = await readAllBooksByGenre(req.params.genre)
        if(books.length != 0){
            res.json(books)
        } else {
            res.status(404).json({error: "Books not found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch data."})
    }
})

async function readAllBooksByYear(bookYear){
    try {
        const bookByYear = await Book.find({publishedYear: bookYear})
        return bookByYear
    } catch (error) {
        throw error
    }
}

app.get("/books/year/:year", async (req, res) => {
    try {
        const books = await readAllBooksByYear(req.params.year)
        if(books.length != 0){
            res.json(books)
        } else {
            res.status(404).json({error: "Books not found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch data."})
    }
})

async function updateBookById(bookId, dataToUpdate){
    try {
        const updatedBook = await Book.findByIdAndUpdate(bookId, dataToUpdate, {new: true})
        return updatedBook
    } catch (error) {
        console.log("Error in updating Book.", error)
    }
}

app.post("/books/:bookId", async (req, res) => {
    try {
        const updateBook = await updateBookById(req.params.bookId, req.body)
        if(updateBook){
            res.status(201).json({message: "Book updated.", updateBook: updateBook})
        } else {
            res.status(404).json({error: "Book not updated."})
        }
    } catch (error) {
        res.status(500).json({error: "Book does not exist."})
    }
})

async function updateBookByTitle(bookTitle, dataToUpdate){
    try {
        const updatedBook = await Book.findOneAndUpdate({title: bookTitle}, dataToUpdate, {new: true})
        return updatedBook
    } catch (error) {
        console.log("Error in updating Book.", error)
    }
}

app.post("/books/title/:bookTitle", async (req, res) => {
    try {
        const updateBook = await updateBookByTitle(req.params.bookTitle, req.body)
        if(updateBook){
            res.status(201).json({message: "Book updated.", updateBook: updateBook})
        } else {
            res.status(404).json({error: "Book not updated."})
        }
    } catch (error) {
        res.status(500).json({error: "Book does not exist."})
    }
})

async function deleteBookById(bookId){
    try {
        const deleteBook = await Book.findByIdAndDelete(bookId)
    } catch (error) {
        console.log("Error in deleting Book.", error)
    }
}

app.delete("/books/:bookId", async (req, res) => {
    try {
        const bookDeleted = await deleteBookById(req.params.bookId)
        res.status(201).json({message: "Book deleted successfully."})
    } catch (error) {
        console.log("Failed to delete book.", error)
    }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Connected to Port, ${PORT}`)
})

