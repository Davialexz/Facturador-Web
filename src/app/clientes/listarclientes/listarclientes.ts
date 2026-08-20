import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Cliente, ClientesService } from '../clientes';

@Component({
  selector: 'app-listarclientes',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatTableModule, RouterLink],
  templateUrl: './listarclientes.html',
  styleUrl: './listarclientes.css',
})
export class Listarclientes implements OnInit {
  displayedColumns: string[] = [
    'clienteId', 'cedula', 'nombres', 'apellidos', 'direccion', 'telefono', 'email', 'esConsumidorFinal', 'acciones'
  ];
  dataSource = new MatTableDataSource<Cliente>();

  private servicioClientes = inject(ClientesService);
  private router = inject(Router);

  ngOnInit(): void {
    this.dataSource.filterPredicate = (cliente, filtro) =>
      Object.values(cliente).some((valor) => String(valor).toLowerCase().includes(filtro));

    this.servicioClientes.obtenertodoslosClientes().subscribe({
      next: (respuesta: Cliente[]) => this.dataSource.data = respuesta,
      error: (error: unknown) => console.error('Error al obtener los clientes:', error),
    });
  }

  aplicarFiltro(event: Event): void {
    const valor = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = valor;
  }

  editarCliente(cliente: Cliente): void {
    this.router.navigate(['/editarClientes', cliente.clienteId]);
  }

  eliminarCliente(cliente: Cliente): void {
    if (!window.confirm(`¿Eliminar al cliente "${cliente.nombres} ${cliente.apellidos}"?`)) return;

    this.servicioClientes.eliminarCliente(cliente.clienteId!).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter(
          (item) => item.clienteId !== cliente.clienteId,
        );
      },
      error: (error: unknown) => {
        console.error('Error al eliminar el cliente:', error);
        window.alert('No fue posible eliminar el cliente. Inténtalo nuevamente.');
      },
    });
  }
}