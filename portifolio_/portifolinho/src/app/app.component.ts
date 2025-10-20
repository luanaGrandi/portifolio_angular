import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./Components/header/header.component";
import { CalculadoraService } from './Services/Calculadora/calculadora.service';
import { FooterComponent } from "./Components/footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'projetinho01';
  nome = signal("Luana")
  nomeEmCapslock = computed(() => this.nome().toUpperCase)
  url = "https://jpimg.com.br/uploads/2023/07/14-racas-de-cachorro-para-familias-com-criancas.jpg"
  mostrarOi = false
  toDos = ["Acordar", "tomar café", "sair"]
  calculadoraservice = inject(CalculadoraService)

  constructor(){
    this.nome.set("joao")
    this.nome.update((nomeAnterior) => "Mr." + nomeAnterior)

    console.log(this.calculadoraservice.add(5,8))

  }
  dizerOi(){
    this.mostrarOi = !this.mostrarOi
  }
}
