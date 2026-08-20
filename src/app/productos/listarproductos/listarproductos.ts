import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Producto, ProductosService } from '../productos-service';

@Component({
  selector: 'app-listarproductos',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatPaginatorModule, MatTableModule, RouterLink],
  templateUrl: './listarproductos.html',
  styleUrl: './listarproductos.css',
})
export class Listarproductos implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'activo', 'cantidad', 'codigo', 'descripcion', 'fechaCreacion',
    'nombre', 'precioUnitario', 'productoId', 'acciones',
  ];
  dataSource = new MatTableDataSource<Producto>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  private servicioProductos = inject(ProductosService);
  private router = inject(Router);

  ngOnInit(): void {
    this.dataSource.filterPredicate = (producto, filtro) =>
      Object.values(producto).some((valor) => String(valor).toLowerCase().includes(filtro));

    this.servicioProductos.obtenertodoslosProductos().subscribe({
      next: (respuesta) => this.dataSource.data = respuesta,
      error: (error) => console.error('Error al obtener los productos:', error),
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  aplicarFiltro(event: Event): void {
    const valor = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = valor;

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editarProducto(producto: Producto): void {
    this.router.navigate(['/editarProductos', producto.productoId]);
  }

  eliminarProducto(producto: Producto): void {
    if (!window.confirm(`¿Eliminar el producto "${producto.nombre}"?`)) return;

    this.servicioProductos.eliminarProducto(producto.productoId).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter(
          (item) => item.productoId !== producto.productoId,
        );
      },
      error: (error) => {
        console.error('Error al eliminar el producto:', error);
        window.alert('No fue posible eliminar el producto. Inténtalo nuevamente.');
      },
    });
  }
}