class CuentaBancaria {
    public titular: string;
    private saldo: number;

    constructor(titular: string, saldoInicial: number) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    depositar(cantidad: number): void {
        if (cantidad > 0) {
            this.saldo += cantidad;
            console.log(`Depósito exitoso. Se agregaron $${cantidad}`);
        } else {
            console.log("La cantidad a depositar debe ser mayor a 0");
        }
    }

    retirar(cantidad: number): void {
        if (cantidad <= 0) {
            console.log("La cantidad a retirar debe ser mayor a 0");
            return;
        }

        if (cantidad <= this.saldo) {
            this.saldo -= cantidad;
            console.log(`Retiro exitoso de $${cantidad}`);
        } else {
            console.log("Fondos insuficientes para este retiro");
        }
    }

    consultarSaldo(): number {
        return this.saldo;
    }
}

const cuenta = new CuentaBancaria("Juan Perez", 1000);
console.log(`Titular: ${cuenta.titular}`);
cuenta.depositar(500);
cuenta.retirar(300);
cuenta.retirar(2000); // Intento fallido
console.log(`Saldo final: $${cuenta.consultarSaldo()}`);