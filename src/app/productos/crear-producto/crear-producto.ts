import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ProductosService } from '../productos-service';

@Component({
  selector: 'app-crear-producto',
  imports: [CommonModule, RouterLink, MatButtonModule, ReactiveFormsModule],
  templateUrl: './crear-producto.html',
  styleUrl: './crear-producto.css',
})
export class CrearProducto {
  enviado = false;
  private fb = inject(FormBuilder);
  private servicioProductos = inject(ProductosService);
  private router = inject(Router);

  productoForm: FormGroup = this.fb.group({
    codigo: ['', Validators.required],
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    precioUnitario: [0, [Validators.required, Validators.min(0)]],
    cantidad: [0, [Validators.required, Validators.min(0)]],
    activo: [true],
    fechaCreacion: [new Date().toISOString()]
  });

  guardar(): void {
    this.enviado = true;
    this.productoForm.markAllAsTouched();
    if (this.productoForm.invalid) return;

    this.servicioProductos.crearProducto(this.productoForm.value).subscribe({
      next: () => {
        this.router.navigate(['/listarProductos']);
      },
      error: (err: unknown) => {
        console.error('Error al crear el producto:', err);
        window.alert('Ocurrió un error al guardar el producto.');
      }
    });
  }

  mostrarError(campo: string): boolean {
    return this.enviado && this.productoForm.get(campo)?.invalid === true;
  }
}