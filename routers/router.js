const express = require('express')
const router = express.Router()
const fileMulter = require('../middleware/file')
const Book = require('../model/book')
const container = require('../container')
const BooksRepository = require('../BookRepository')

router.get('/', async (req, res) => {
    try {
        const repo = container.get(BooksRepository)
        const books = await repo.getBooks()
        res.status(200).json(books).redirect("")
    } catch (e) {
        res.status(404).redirect("../middleware/err-404")
    }
})

router.get('/:id', async (req, res) => {
    const { id } = req.params
    try {
        const repo = container.get(BooksRepository)
        const book = await repo.getBooks(id)
        res.status(200).json(book)
    } catch (e) {
        res.status(404).redirect("../middleware/err-404")
    }
})

router.get('/:id/download', async (req, res) => {
    const { id } = req.params
    try {
        const repo = container.get(BooksRepository)
        const book = await repo.getBooks(id)
        if (!req.file) {
        res.json(null)
        return
        }
        const { path } = req.file
        book = {
        ...book,
        fileName: path
        }
        await book.save()
    } catch (e) {
        res.status(404).redirect("../middleware/err-404")
    }
})

router.post('/:id/upload', fileMulter.single('file'), async (req, res) => {
    const { id } = req.params
    try {
        const repo = container.get(BooksRepository)
        const book = await repo.getBooks(id)
        if (!req.file) {
        res.json(null)
        return
        };
        const { path } = req.file
        book = {
        ...book,
        fileName: path
        }
        await book.save()
    } catch (e) {
        res.status(404)
        res.status(404).redirect("../middleware/err-404")
    }
})


router.post('/', async (req, res) => {
    const { id, title, description, authors, favorite, fileCover, fileName, isbn } = req.body
    const newBook = new Book({ id, title, description, authors, favorite, fileCover, fileName, isbn })
    try {
        const repo = container.get(BooksRepository)
        const book = await repo.createBook(newBook)
        await book.save()
        res.status(201).json(book)
    } catch (e) {
        res.status(404).redirect("../middleware/err-404")
    }
})

router.put('/:id', async (req, res) => {
    const { title, description, authors, favorite, fileCover, fileName, isbn } = req.body
    const { id } = req.params
    try {
        const repo = container.get(BooksRepository)
        const book = await repo.getBook(id)
        await book.findByIdAndUpdate(id, { title, description, authors, favorite, fileCover, fileName, isbn })
        res.redirect(`/api/books/${id}`)
    } catch (e) {
        res.status(404).redirect("../middleware/err-404")
    }
})

router.delete('/:id', async (req, res) => {
    const { id } = req.params
    try {
        const repo = container.get(BooksRepository)
        await repo.deleteOne({ _id: id })
        res.status(200).send("deleted")
    } catch (e) {
        res.status(404).redirect("../middleware/err-404")
    }
})

module.exports = router