import prisma from "../database/prisma.js";

export async function getBooks(req, res) {
  try {
    const book = await prisma.book.findMany({
      include: {
        author: true,
      },
    });

    if (!book) {
      return res.status(404).json({
        message: "Não foi possível carregar todos os livros",
      });
    }

    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({
      message: "erro ao carregar livros.",
    });
  }
}

export async function getBookById(req, res) {
  try {
    const { id } = req.params;

    const book = await prisma.book.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        author: true,
      },
    });

    if (!book) {
      return res.status(404).json({
        message: " Livro não encontrado!",
      });
    }

    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({
      message: "Erro ao encontrar Livro",
    });
  }
}

export async function bookDelete(req, res) {
  try {
    const { id } = req.params;

    console.log(id);

    const book = await prisma.book.delete({
      where: {
        id: Number(id),
      },
    });
    if (!book) {
      return res.status(404).json({
        message: "Livro não foi encontrado",
      });
    }
    res.status(200).json({
      message: "Removido com sucesso!",
    });
  } catch (err) {
    res.status(500).json({
      message: "Erro ao deletar livro",
    });
  }
}

export async function createBook(req, res) {
  try {
    const { title, year, authorId } = req.body;

    const author = await prisma.author.findUnique({
      where: {
        id: Number(authorId),
      },
    });

    if (!author) {
      return res.status(404)({
        message: "Autor não encontrado.",
      });
    }

    const book = await prisma.book.create({
      data: {
        title,
        year,
        authorId: Number(authorId),
      },
    });

    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({
      message: "Erro ao cadastrar livro.",
    });
  }
}

export async function updateBook(req, res) {
  try {
    const { id } = req.params;
    const { title, year, authorId } = req.body;

    const authorExists = await prisma.author.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (authorExists === authorId) {
      const update = await prisma.book.update({
        where: {
          author: authorExists.id,
        },
        data: {
          title,
          year,
          authorId: authorExists,
        },
      });
    }

    if (!authorExists)
      [
        res.status(404).json({
          message: "erro ao enditar livro, ou não encontrou o autor",
        }),
      ];

    res.status(200).json(authorExists);
  } catch (err) {
    res.status(500).json({
      message: "erro ao editar livro",
    });
  }
}
