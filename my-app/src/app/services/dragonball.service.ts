import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

// los servicios son clases que se encargan de manejar la lógica de negocio de la aplicación


const obtenerDelLocalStorage = (): Character[] => {
 const characters = localStorage.getItem('characters');
 return characters ? JSON.parse(characters) : [];
};

// con el decorador @Injectable indicamos que esta clase es un servicio y puede ser inyectado en otros componentes o servicios a nivel raiz
@Injectable({providedIn: 'root'})
export class DragonBallService {

  characters = signal<Character[]>(obtenerDelLocalStorage());

  guardarEnLocalStora = effect(()=>{
    localStorage.setItem('characters', JSON.stringify(this.characters()))
  })

  guardarPersonaje(character: Character) {
    character.id = this.characters().length + 1;
    this.characters.update(chars => [...chars, character]);
    alert(`Personaje ${character.name} guardado con éxito!`);
  }

}
