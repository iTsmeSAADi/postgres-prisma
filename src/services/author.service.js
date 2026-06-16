const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("@prisma/client");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const client = new PrismaClient({
  adapter,
});

async function createAuthor(name) {
  try {
    const author = await client.author.create({
      data: {
        name,
      },
    });
    return author;
  } catch (error) {
    throw new Error(`An error occured at createAuthor ${error}`);
  }
}

async function deleteAuthor(id) {
  try {
    const author = await client.author.delete({
      where: { id },
      include: { books: true },
    });
    console.log(author)
    if (!author) {
      throw new Error("An error occured while deleting the book!");
    }
    return author
  } catch (error) {
    throw new Error(`An error occured at deleteAuthor ${error}`);
  }
}

module.exports = {
  createAuthor,
  deleteAuthor,
};

