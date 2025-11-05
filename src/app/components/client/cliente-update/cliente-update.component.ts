import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Cliente } from '../cliente.model';
import { ClienteService } from '../cliente.service';

@Component({
  selector: 'app-cliente-update',
  templateUrl: './cliente-update.component.html',
  styleUrls: ['./cliente-update.component.css']
})
export class ClienteUpdateComponent implements OnInit {

  cliente: Cliente | null = null; 

  constructor(
    private clienteService: ClienteService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.clienteService.readById(+id).subscribe({
        next: (clienteData) => {
          this.cliente = clienteData;
        },
        error: (e) => {
          this.clienteService.handleError(e);
          this.router.navigate(['/clientes']);
        }
      });
    } else {
        this.clienteService.showMessage('ID do cliente não encontrado.', true);
        this.router.navigate(['/clientes']);
    }
  }

  updateCliente(): void {
    if (!this.cliente || !this.cliente.id) {
        this.clienteService.showMessage('Erro: Dados do cliente incompletos ou não carregados.', true);
        console.error("Tentativa de update sem o objeto cliente ou sem ID.");
        return;
    }

    this.clienteService.update(this.cliente).subscribe({
      next: () => {
        this.clienteService.showMessage('Cliente atualizado com sucesso!');
        this.router.navigate(['/clientes']);
      },
      error: (e) => {
        if (e.status === 409) {
          this.clienteService.showMessage('Erro de Concorrência: Os dados foram alterados por outro usuário. Por favor, recarregue e tente novamente.', true);
          this.ngOnInit(); 
        } else {
          this.clienteService.handleError(e);
        }
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/clientes']);
  }
}