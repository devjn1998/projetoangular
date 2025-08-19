import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { DecimalPipe, NgForOf } from '@angular/common';

interface Pedido {
  produto: string;
  quantidade: number;
  valor: number;
}

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [FormsModule, HttpClientModule, DecimalPipe, NgForOf],
  templateUrl: './produto-form.html',
  styleUrls: ['./produto-form.css']
})
export class ProdutoForm implements OnInit {
  produto: string = '';
  quantidade: number = 0;
  valor: number = 0.0;
  pedidos: Pedido[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.buscarPedidos();
  }

  onSubmit() {
    const pedido = {
      produto: this.produto,
      quantidade: this.quantidade,
      valor: this.valor
    };

    this.http.post('https://sua-api-dotnet.com/api/pedidos', pedido)
      .subscribe({
        next: () => {
          alert('Pedido enviado com sucesso!');
          this.buscarPedidos(); // Atualiza a lista após enviar
        },
        error: () => alert('Erro ao enviar pedido!')
      });
  }

  buscarPedidos() {
    this.http.get<Pedido[]>('https://sua-api-dotnet.com/api/pedidos/validados')
      .subscribe({
        next: (data) => this.pedidos = data,
        error: () => alert('Erro ao buscar pedidos!')
      });
  }
}