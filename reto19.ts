const notasEstudiantes: number[] = [8.5, 9.0, 7.2, 6.8, 9.5, 10.0, 5.5, 8.8, 7.9, 9.1];

const sumaTotal = notasEstudiantes.reduce((acumulador, notaActual) => {
    return acumulador + notaActual;
}, 0);

const promedioCurso = sumaTotal / notasEstudiantes.length;

console.log(`Suma total de las notas: ${sumaTotal}`);
console.log(`Promedio del curso: ${promedioCurso.toFixed(2)}`);