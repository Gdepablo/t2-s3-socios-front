import { Component } from '@angular/core';
import { Data } from '../interfaces/data';
@Component({
  selector: 'app-tabla-departamentos',
  templateUrl: './tabla-departamentos.component.html',
  styleUrls: ['./tabla-departamentos.component.css']
})
export class TablaDepartamentosComponent {
  mostrar:boolean = false;
  datos = [{
    nombre:"Asuntos Institucionales y Comunicación",
    description:"Su objetivo es desarrollar la estrategia institucional y de comunicación para posicionar la agenda de propuestas de política pública para la mejora de los sectores de la IAB ante el Gobierno Nacional, los Gobiernos Provinciales y los Gobiernos Municipales.",
    icono:"/assets/logos/logo-ejemplo.png"
  },
  {
    nombre:"Economía, Desarrollo Regional y PyME",
    description:"Su objetivo es el diseño de propuestas y seguimiento en materia de políticas de desarrollo productivo, acceso al financiamiento y mejora de la competitividad de los sectores de la industria de alimentos y bebidas, en particular las economías regionales y el entramado PyME.",
    icono:"/assets/logos/logo-ejemplo.png"
  },
  {
    nombre:"Normativa Alimentaria",
    description:"Su objetivo principal consiste en el seguimiento y análisis de las regulaciones alimentarias vigentes y proyectos de las mismas, sean estos de carácter regional (MERCOSUR), nacional, provincial o municipal, dando cobertura a distintas instancias de discusión normativa.",
    icono:"/assets/logos/logo-ejemplo.png"
  },
  {
    nombre:"Política Fiscal y Tributaria",
    description:"Su objetivo principal es analizar, evaluar y proponer las mejoras del sistema tributario que alcanza a la IAB, con intención de disminuir la carga tributaria y simplificar los regímenes correspondientes.",
    icono:"/assets/logos/logo-ejemplo.png"
  }
  ];

  cambiarEstado(){
    this.mostrar = !this.mostrar;
    console.log("Se muestra la tabla");
  }

  tamañoListas:number = 2;
  divideEnSublistas() {
    var sublistas = [];
    for (var i = 0; i < this.datos.length; i += this.tamañoListas) {
      sublistas.push(this.datos.slice(i, i + this.tamañoListas));
    }
    return sublistas;
  }
}
