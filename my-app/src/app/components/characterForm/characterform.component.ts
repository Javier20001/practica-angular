import { Component, Input, input, output, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'characterform',
  imports: [],
  templateUrl: './characterform.component.html',
  styleUrl: './characterform.component.css'
})
export class CharacterformComponent {
  name = signal('');
  power = signal(0);

  // para enviar data de un hijo a un padre lo que hacemos es crear un output indicando de que tipo es
  // en este caso es un output de tipo Character
  newCharacter = output<Character>();

  guardarPersonaje(){
    if(!this.name() || !this.power() || this.power() <= 0) {
      alert('Por favor, ingrese un nombre y un poder válido.');
    }else{
      // creamos un nuevo personaje con los datos del formulario
      const nuevoPersonaje: Character = {
        id: 0,
        name: this.name(),
        power: this.power()
      };
      // emitimos el nuevo personaje al padre
      this.newCharacter.emit(nuevoPersonaje);
    }
  }
}
