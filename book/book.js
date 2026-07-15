const { v4: uuid } = require('uuid')

class Book {
  constructor(
    id = 0,
    title = "",
    description = "",
    authors = "",
    favorite = "",
    fileCover = "",
    fileName = "",
    isbn = ""
  ) {
    this.id = uuid()
    this.title = title
    this.description = description
    this.authors = authors
    this.favorite = favorite
    this.fileCover = fileCover
    this.fileName = fileName
    this.isbn = isbn
  }
}

module.exports = Book