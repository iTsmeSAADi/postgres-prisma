const { PrismaClient, Prisma } = require("@prisma/client");

const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const client = new PrismaClient({
  adapter,
});

async function addBook(title, published_at, author_id) {
  try {
    const book = await client.book.create({
      data: {
        title,
        published_at,
        author: {
          connect: { id: author_id },
        },
      },
      include: { author: true },
    });
    return book;
  } catch (error) {
    throw new Error(`An error occured at addBook ${error}`);
  }
}

async function getAllBooks() {
  try {
    const books = await client.book.findMany({
      include: { author: true },
    });
    return books;
  } catch (error) {
    throw new Error(`An error occured at getAllBooks ${error}`);
  }
}

async function getBookById(id) {
  try {
    const book = await client.book.findUnique({
      where: { id },
      include: { author: true },
    });
    if (!book) {
      throw new Error(`Book not found!`);
    }
    return book;
  } catch (error) {
    throw new Error(`An error occured at getBookById ${error}`);
  }
}

async function updateBook(id, title) {
  try {
    // const match = await client.book.findUnique({
    //   where: { id },
    //   include: { author: true },
    // });
    // if (!match) {
    //   throw new Error(`Book not found!`);
    // }
    // const book = await client.book.update({
    //   where: { id },
    //   data: { title },
    //   include: { author: true },
    // });

    // Using transactions - including above multiple operations

    const book = await client.$transaction(async (prisma) => {
      const match = await prisma.book.findUnique({
        where: { id },
        include: { author: true },
      });
      if (!match) {
        throw new Error(`Book not found!`);
      }

      return await prisma.book.update({
        where: { id },
        data: { title },
        include: { author: true },
      });
    });

    return book;
  } catch (error) {
    throw new Error(`An error occured at updateBook ${error}`);
  }
}

async function deleteBook(id) {
    try {
        const book = await client.book.delete({
            where: {id},
            include: {author: true}
        })

        return book
    } catch (error) {
        throw new Error(`An error occured at deleteBook ${error}`)
    }
}


module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook
};

