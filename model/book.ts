import { model, Schema } from 'mongoose'
import Book from '../types/interface'

const schema = new Schema<Book>({
    id: {
        type: Number,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: '',
    },
    authors: {
        type: String,
        required: true,
        default: '',
    },
    favorite: {
        type: Boolean,
        default: '',
    },
    fileCover: {
        type: String,
        default: '',
    },
    fileName: {
        type: String,
        default: '',
    },
    isbn: {
        type: String,
        required: true,
        default: '',
    },
});

export const BookModel = model('Book', schema);