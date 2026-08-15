import { Component, Input, inject, OnInit, numberAttribute } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Cliente, ClientesService } from '../clientes';

@Component({
  selector: 'app-editarclientes',
  imports: [RouterLink, MatButtonModule, ReactiveFormsModule],
  templateUrl: './editarclientes.html',
  styleUrl: './editarclientes.css',
})
export class Editarclientes implements OnInit {
  @Input({ transform: numberAttribute }) id!: number;

  private fb = inject(FormBuilder);
  private servicioClientes = inject(ClientesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  clienteId!: number;

  clienteForm: FormGroup = this.fb.group({
    cedula: ['', Validators.required],
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    direccion: [''],
    telefono: [''],
    email: ['', [Validators.required, Validators.email]],
    esConsumidorFinal: [true]
  });

  ngOnInit(): void {
    this.clienteId = this.id || Number(this.route.snapshot.paramMap.get('id'));

    if (this.clienteId) {
      this.servicioClientes.obtenertodoslosClientes().subscribe({
        next: (clientes: Cliente[]) => {
          const encontrado = clientes.find((c) => c.clienteId === this.clienteId);
          if (encontrado) {
            this.clienteForm.patchValue(encontrado);
          }
        },
        error: (err: unknown) => console.error('Error al obtener el cliente:', err)
      });
    }
  }

  guardar(): void {
    if (this.clienteForm.invalid) return;

    const clienteEditado: Cliente = {
      clienteId: this.clienteId,
      ...this.clienteForm.value
    };

    this.servicioClientes.actualizarCliente(this.clienteId, clienteEditado).subscribe({
      next: () => {
        this.router.navigate(['/listarClientes']);
      },
      error: (err: unknown) => {
        console.error('Error al actualizar el cliente:', err);
      }
    });
  }
}