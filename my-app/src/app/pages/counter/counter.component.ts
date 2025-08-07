import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter.component',
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
  valor = signal(0)

  modificar(numero : number){
    this.valor.update(valorAtual => valorAtual + numero);
  }

  reset(){
    this.valor.set(0);
  }

}
