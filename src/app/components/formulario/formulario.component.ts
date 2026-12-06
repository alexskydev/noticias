import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent implements OnInit {
  @Output() parametrosSeleccionados = new EventEmitter<any>()

  categoriaSeleccionada = 'general';
  paisSeleccionado = 'co';

  categorias: any[] = [
    { value: 'general', nombre: 'General' },
    { value: 'business', nombre: 'Negocios' },
    { value: 'entertainment', nombre: 'Entretenimiento' },
    { value: 'health', nombre: 'Salud' },
    { value: 'science', nombre: 'Ciencia' },
    { value: 'sports', nombre: 'Deportes' },
    { value: 'technology', nombre: 'Tecnología' },
  ]

  paises: any[] = [
    { value: 'co', nombre: 'Colombia' },
    { value: 'ec', nombre: 'Ecuador' },
    { value: 'pe', nombre: 'Perú' },
    { value: 'ar', nombre: 'Argentina' },
    { value: 'br', nombre: 'Brasil' },
    { value: 'cl', nombre: 'Chile' },
    { value: 'uy', nombre: 'Uruguay' },
    { value: 'mx', nombre: 'México' },
    { value: 'cr', nombre: 'Costa Rica' },
    { value: 'pa', nombre: 'Panamá' },
    { value: 've', nombre: 'Venezuela' },
    { value: 'us', nombre: 'Estados Unidos' },
    { value: 'es', nombre: 'España' },
  ]

  constructor() { }

  ngOnInit(): void {
  }

  buscarNoticia() {
    const PARAMENTROS = {
      categoria: this.categoriaSeleccionada,
      pais: this.paisSeleccionado
    }

    this.parametrosSeleccionados.emit(PARAMENTROS)

  }

}
