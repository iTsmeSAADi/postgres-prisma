const authorService = require("../services/author.service");

exports.createAuthor = async (req, res) => {
  const { name } = req.body;
  try {
    const author = await authorService.createAuthor(name);
    res.status(201).json({ author });
  } catch (error) {
    console.log(`An error occured at createAuthor controller ${error}`);
    res.status(500);
    res
      .status(500)
      .json(`An error occured at the createAuthor controller ${error}`);
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const author = await authorService.deleteAuthor(parseInt(req?.params?.id));
    res.status(200).json({ author });
  } catch (error) {
    res
      .status(500)
      .json(`An error occured at the deleteAuthor controller ${error}`);
  }
};
