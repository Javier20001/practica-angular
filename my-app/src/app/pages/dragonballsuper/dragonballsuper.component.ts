import { Component, inject, signal } from '@angular/core';
import { CharacterlistComponent } from "../../components/characterList/characterlist.component";
import { Character } from '../../interfaces/character.interface';
import { CharacterformComponent } from "../../components/characterForm/characterform.component";
import { DragonBallService } from '../../services/dragonball.service';

@Component({
  selector: 'app-dragonball.component',
  imports: [CharacterlistComponent, CharacterformComponent],
  templateUrl: './dragonballsuper.component.html',
  styleUrl: './dragonballsuper.component.css'
})
export class DragonballSuperComponent {
  //usamos inject para inyectar el servicio
  dragonballService = inject(DragonBallService)
}
