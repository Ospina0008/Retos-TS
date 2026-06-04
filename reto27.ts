interface Libro {
    isbn: string;
    titulo: string;
    autor: string;
}

const biblioteca: Libro[] = [
    { isbn: "978-3-16-148410-0", titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes" },
    { isbn: "978-0-452-28423-4", titulo: "Cien años de soledad", autor: "Gabriel García Márquez" },
    { isbn: "978-84-206-5932-9", titulo: "Ficciones", autor: "Jorge Luis Borges" }
];

const isbnBuscar = "978-0-452-28423-4";
const libroEncontrado = biblioteca.find(libro => libro.isbn === isbnBuscar);

if (libroEncontrado) {
    console.log(`Resultado de la búsqueda: Libro encontrado.`);
    console.log(`Título: ${libroEncontrado.titulo} | Autor: ${libroEncontrado.autor}`);
} else {
    console.log("Error: El libro con el ISBN especificado no existe en el registro.");
}