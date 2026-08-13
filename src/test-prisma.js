import prisma from "./database/prisma.js";

/*
const createAuthor = await prisma.author.create({
  data: {
    name: "Igor D. S. Guimarães",
  },
});
console.log("Criado");
console.log(createAuthor);

const authors = await prisma.author.findMany();

console.log("Buscando Todos");
console.log(authors);

const author = await prisma.author.findUnique({
  where: {
    id: createAuthor.id,
  },
});

console.log("Busca Unitária");
console.log(author);

const authorUpdade = await prisma.author.update({
  where: {
    id: createAuthor.id,
  },
  data: {
    name: "Igor Guimarães",
  },
});

console.log("Update!!!! ");
console.log(authorUpdade);

const deletAuthor = await prisma.author.delete({
  where: {
    id: createAuthor.id,
  },
});

console.log("Usuário deltado!");
console.log(deletAuthor);
 

//const author = await prisma.author.findFirst();

const book = await prisma.book.create({
  data: {
    title: "Clean Code",
    year: 2008,
    authorId: 1,
  },
});



const book = await prisma.book.delete({
  where: {
    id: 2,
  },
});


const book = await prisma.book.findMany({
  include: {
    author: true,
  },
});


const book = await prisma.book.create({
  data: {
    title: "Clean Architecture",
    year: 2012,
    author: {
      connect: {
        id: 1,
      },
    },
  },
});

*/

const book = await prisma.book.findMany({
  select: {
    id: true,
    title: true,
    title: true,
    year: true,
  },
});

console.log(book);

await prisma.$disconnect();
