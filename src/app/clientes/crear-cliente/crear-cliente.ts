import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ClientesService } from '../clientes';

@Component({
  selector: 'app-crear-cliente',
  imports: [CommonModule, RouterLink, MatButtonModule, ReactiveFormsModule],
  templateUrl: './crear-cliente.html',
  styleUrl: './crear-cliente.css',
})
export class CrearCliente {
  enviado = false;
  private fb = inject(FormBuilder);
  private servicioClientes = inject(ClientesService);
  private router = inject(Router);

  clienteForm: FormGroup = this.fb.group({
    cedula: ['', Validators.required],
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    direccion: ['', Validators.required],
    telefono: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    esConsumidorFinal: [true]
  });

  guardar(): void {
    this.enviado = true;
    this.clienteForm.markAllAsTouched();
    if (this.clienteForm.invalid) return;

    this.servicioClientes.crearCliente(this.clienteForm.value).subscribe({
      next: () => {
        this.router.navigate(['/listarClientes']);
      },
      error: (err: unknown) => {
        console.error('Error al crear el cliente:', err);
        window.alert('Ocurrió un error al guardar el cliente. Revisa la consola para más detalles.');
      }
    });
  }

  mostrarError(campo: string): boolean {
    return this.enviado && this.clienteForm.get(campo)?.invalid === true;
  }
}