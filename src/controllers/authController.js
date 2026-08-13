import prisma from "../database/prisma.js";

export async function getAuthor(req, res) {
  try {
    const authros = await prisma.author.findMany();

    res.status(200).json(authros);
  } catch (err) {
    res.status(500).json({
      message: "Autores não foram encontrados",
    });
  }
}

export async function createAuthor(req, res) {
  try {
    const { name } = req.body;

    const createAuthors = await prisma.author.create({
      data: {
        name,
      },
    });
    res.status(201).json(createAuthors);
  } catch (err) {
    res.status(500).json({
      message: "Erro ao criar usuário.",
    });
  }
}

export async function getAuthorById(req, res) {
  try {
    const { id } = req.params;

    const author = await prisma.author.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!author) {
      return res.status(404).json({
        message: "Autor não encontrado",
      });
    }

    res.status(200).json(author);
  } catch (err) {
    res.status(404).json({
      message: "Erro ao buscar Autor.",
    });
  }
}

export async function deleteAuthor(req, res) {
  try {
    const { id } = req.params;

    const author = await prisma.author.delete({
      where: {
        id: Number(id),
      },
    });

    if (!author) {
      res.status(404).json({
        message: "Autor não encontrado.",
      });
    }
    res.status(200).json({ message: "Usuário deletado com seucesso" });
  } catch (err) {
    res.status(500).json({
      message: "Erro ao deletar usuário!",
    });
  }
}

export async function authorUpdate(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const authorExists = await prisma.author.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!authorExists) {
      return res.status(404).json({
        message: "Autor não encontrado",
      });
    }

    const author = await prisma.author.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
      },
    });

    res.status(200).json(author);
  } catch (err) {
    res.status(500).json({
      message: "Erro ao editar Autor",
    });
  }
}
