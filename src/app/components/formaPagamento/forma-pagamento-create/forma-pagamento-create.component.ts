import { Component, OnInit } from '@angular/core';
import { FormaPagamentoService } from '../forma-pagamento.service';
import { Router } from '@angular/router';
import { FormaPagamento } from '../FormaPagamento.model';

@Component({
  selector: 'app-forma-pagamento-create',
  templateUrl: './forma-pagamento-create.component.html',
  styleUrls: ['./forma-pagamento-create.component.css']
})

export class FormaPagamentoCreateComponent implements OnInit {

  pagamento: FormaPagamento = {
    descricao: '',
    tipo: '',
    numeroParcelas: 0,
    diasEntreParcelas: 0,
    permiteTroco: false,
    taxaPercentual: 0,
    ativo: false
  }

  //importando pagamentoService
  constructor(private pagamentoService: FormaPagamentoService,
    private router: Router) { }

  ngOnInit(): void {   
  }

  createPagamento(): void {
    this.pagamentoService.create(this.pagamento).subscribe({
      next: () => {
        this.pagamentoService.showMessage('Forma de pagamento criada com sucesso!');
        this.router.navigate(['/fpagamentos']);
      },
      error: (e: any) => {
        this.pagamentoService.showMessage('Erro ao criar forma de pagamento!');
        console.error(e);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/fpagamentos'])
  }

}
