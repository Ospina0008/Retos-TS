// Interfaz con nombre único para evitar colisiones globales
interface EntidadConId {
    id: number;
}

class Repositorio<T extends EntidadConId> {
    private coleccion: T[] = [];

    public agregar(item: T): void {
        this.coleccion.push(item);
        console.log(`Elemento con ID ${item.id} agregado al repositorio.`);
    }

    public buscarPorId(id: number): T | undefined {
        return this.coleccion.find(elemento => elemento.id === id);
    }

    public eliminar(id: number): void {
        this.coleccion = this.coleccion.filter(elemento => elemento.id !== id);
        console.log(`Elemento con ID ${id} eliminado del repositorio.`);
    }

    public todos(): T[] {
        return this.coleccion;
    }
}

// Interfaces de prueba con nombres únicos
interface ProductoAlmacen { id: number; nombre: string; precio: number; }
interface UsuarioAlmacen { id: number; nombreUsuario: string; email: string; }

// --- Prueba con Repositorio de Productos ---
const repoProductos = new Repositorio<ProductoAlmacen>();
repoProductos.agregar({ id: 1, nombre: "Laptop", precio: 1200 });
repoProductos.agregar({ id: 2, nombre: "Mouse", precio: 25 });

console.log("Búsqueda de producto ID 1:", repoProductos.buscarPorId(1));
repoProductos.eliminar(2);
console.log("Catálogo completo actual:", repoProductos.todos());

// --- Prueba con Repositorio de Usuarios ---
const repoUsuarios = new Repositorio<UsuarioAlmacen>();
repoUsuarios.agregar({ id: 101, nombreUsuario: "r_gomez", email: "roberto@mail.com" });
console.log("Usuarios registrados:", repoUsuarios.todos());