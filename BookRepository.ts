import { BookModel } from './model/book'
import Book from './types/interface'
import { injectable } from 'inversify'

@injectable()
abstract class BooksRepository {
    async createBook(book: Book) {
        try {
            const newBook = new BookModel(book)
            await newBook.save()
            return newBook
        } catch (e) {
            console.error(e)
        }
    }

    async getBook(id: number) {
        try {
            return await BookModel.findById(id).select('')
        } catch (e) {
            console.error(e)
        }
    }

    async getBooks() {
        try {
            return await BookModel.find().select('')
        } catch (e) {
            console.error(e)
        }
    }

    async updateBook(id: number, book: Book) {
        try {
            const findBook = await BookModel.findById(id)
            await findBook.updateOne(book)
            return findBook
        } catch (e) {
        console.error(e)
        }
    }

     async deleteBook(id: number) {
        try {
            await BookModel.deleteOne({ _id: id })
        } catch (e) {
            console.error(e)
        }
    }
}

export default BooksRepository