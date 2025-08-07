import { Component, input, Input } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'characterlist',
  imports: [],
  templateUrl: './characterlist.component.html',
  styleUrl: './characterlist.component.css'
})
export class CharacterlistComponent {
  Characters = input.required<Character[]>();
  Titulo = input.required<string>();
}
