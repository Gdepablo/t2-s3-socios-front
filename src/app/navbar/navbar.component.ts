import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.css"],
})
export class NavbarComponent implements OnInit {
  private urlFront:string = 'https://acc-squad-m1s2-front-dev.dds.disilab.cpci.org.ar';
  constructor() {
    this.ocultarNav();
  }

  ngOnInit() {}
  public ocultarNav(){
    const currentURL = window.location.href;
    const urlLocal = 'http://localhost:4200' + '/eventos/invitacion';
    const urlToHide = this.urlFront + '/eventos/invitacion';
     
    if (currentURL.startsWith(urlToHide) || currentURL.startsWith(urlLocal)) {
      const navElement = document.getElementById('nav');
      const mainElement = document.getElementById('main');
      if (navElement) {
          navElement.style.display = 'none'; // Oculta el elemento con el ID 'nav'
      }
      if (mainElement) {
        mainElement.style.marginTop = '0'; // Oculta el elemento con el ID 'nav'
      }
    }
  }
}
