import { Component, OnInit } from '@angular/core';

interface Pagar {
  fornecedor: string;
  vencimento: string;
  pagamento: string;
  valor: number;
}

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: false
})
export class PagarPage implements OnInit {

  pagar: Pagar = {
    fornecedor: '',
    vencimento: '',
    pagamento: '',
    valor: 0
  };

  listaPagamentos: Pagar[] = [];

  constructor() {}

  ngOnInit() {}

  cadastrar() {
    const fornecedor = this.pagar.fornecedor.trim();
    const vencimento = this.pagar.vencimento;
    const pagamento = this.pagar.pagamento;
    const valor = this.pagar.valor;

    if (!fornecedor || !vencimento || !pagamento || !valor) {
      return;
    }

    this.listaPagamentos.unshift({
      fornecedor,
      vencimento,
      pagamento,
      valor
    });

    this.limparFormulario();
  }

  excluir(index: number) {
    this.listaPagamentos.splice(index, 1);
  }

  limparFormulario() {
    this.pagar = {
      fornecedor: '',
      vencimento: '',
      pagamento: '',
      valor: 0
    };
  }
}