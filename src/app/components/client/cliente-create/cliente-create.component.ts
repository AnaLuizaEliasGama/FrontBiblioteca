import { Router } from "@angular/router";
import { Cliente } from "../cliente.model";
import { ClienteService } from "../cliente.service";
import { Component } from "@angular/core";

@Component({
  selector: 'app-cliente-create',
  templateUrl: './cliente-create.component.html', 
  styleUrls: ['./cliente-create.component.css']
})


export class ClienteCreateComponent {

  cliente: Cliente = {
    cliNome: '',
    cliCpf: '',
    cliRg: '',
    cliDataNascimento: '',
    cliSexo: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    cep: '',
    pais: 'Brasil',
    telefone: '',
    email: '',
    whatsapp: ''
  };

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) { }

  createCliente(): void {
    this.clienteService.create(this.cliente).subscribe({
      next: () => {
        this.clienteService.showMessage('Cliente cadastrado com sucesso!');
        this.router.navigate(['/clientes']);
      },
      error: (e: any) => {
        this.clienteService.handleError(e);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/clientes']);
  }
}
