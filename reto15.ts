class CalculadoraUtil {
    // Propiedad estática de solo lectura
    public static readonly PI: number = 3.1415926535;

    // Método estático para calcular el área de un círculo
    public static calcularAreaCirculo(radio: number): number {
        return this.PI * radio * radio;
    }

    // Método estático para conversión de temperatura
    public static celsiusAFahrenheit(celsius: number): number {
        return (celsius * 9 / 5) + 32;
    }
}

// Llamadas directas a los métodos de la clase sin usar "new"
const areaCirculo = CalculadoraUtil.calcularAreaCirculo(7);
const temperaturaF = CalculadoraUtil.celsiusAFahrenheit(28);

console.log(`Área del círculo (radio 7): ${areaCirculo.toFixed(2)}`);
console.log(`28°C en grados Fahrenheit: ${temperaturaF}°F`);