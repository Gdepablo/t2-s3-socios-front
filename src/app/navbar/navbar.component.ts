import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.css"],
})
export class NavbarComponent implements OnInit {
  private urlFront:string = 'http://localhost:4200';
  constructor() {
    this.ocultarNav();
  }

  ngOnInit() {}
  public ocultarNav(){
    const currentURL = window.location.href;
    const urlToHide = this.urlFront + '/eventos/invitacion';
     
    if (currentURL.startsWith(urlToHide)) {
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
