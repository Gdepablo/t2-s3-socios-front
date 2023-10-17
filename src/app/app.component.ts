import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent { /** Acá no se hace un carajo, la posta está en administracionComponent y dialog-body, el primero es la vista de la tabla (con la funcionalidad en TS)
 y el segundo es el formulario de post, etc. Usen la rama de feature-validaciones en el back, al menos hasta que implementen lo de las imagenes (que hay algo comentado pero
 no es funcional). Dejo una URL util: https://blog.angular-university.io/angular-file-upload/
 Sin embargo el app.component HTML es el que renderiza toodo, y después tenés enchufado los tags tipo <router-outlet> que es
 el nombre del selector que aparece en el component (por ejemplo el de éste es app-root entonces si hipotéticamente quisiera
 insertarlo sería <app-root></app-root>*/
  title = "COPAL";
}
