import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormaPagamento } from '../FormaPagamento.model';
import { FormaPagamentoService } from '../forma-pagamento.service'; 

@Component({
  selector: 'app-forma-pagamento-update',
  templateUrl: './forma-pagamento-update.component.html',
  styleUrls: ['./forma-pagamento-update.component.css']
})
export class FormaPagamentoUpdateComponent implements OnInit {

  pagamento: FormaPagamento = {
    descricao: '',
    tipo: '',
    numeroParcelas: 0,
    diasEntreParcelas: 0,
    permiteTroco: false,
    taxaPercentual: 0,
    ativo: true
  };

  constructor(
    private pagamentoService: FormaPagamentoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pagamentoService.getById(+id).subscribe({
        next: (pagamento: FormaPagamento) => {
          this.pagamento = pagamento;
        },
        error: (e: any) => {
          this.pagamentoService.showMessage('Erro ao carregar forma de pagamento!');
          console.error(e);
          this.router.navigate(['/fpagamentos']);
        }
      });
    }
  }

  updatePagamento(): void {
    if (this.pagamento.id) {
      this.pagamentoService.update(this.pagamento).subscribe({
        next: () => {
          this.pagamentoService.showMessage('Forma de pagamento atualizada com sucesso!');
          this.router.navigate(['/fpagamentos']);
        },
        error: (e: any) => {
          this.pagamentoService.showMessage('Erro ao atualizar forma de pagamento!');
          console.error(e);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/fpagamentos']);
  }
}
