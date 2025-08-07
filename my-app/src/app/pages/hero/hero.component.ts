import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hero.component',
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
name = signal("ironman");
age = signal(30);

getHeroDescription(){
  return `${this.name()} is ${this.age()} years old.`;
}

changeHero(){
  this.name.set("spiderman");
  this.age.set(22);
}

changeAge(){
  this.age.set(60)
}

resetForm(){
  this.name.set("ironman");
  this.age.set(30);
}

}
