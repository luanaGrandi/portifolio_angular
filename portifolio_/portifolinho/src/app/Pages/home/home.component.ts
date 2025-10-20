import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  @ViewChild('meusProjetos') meusProjetos!: ElementRef;

  scrollToProjetos() {
    this.meusProjetos.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }
}
