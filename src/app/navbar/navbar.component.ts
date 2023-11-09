import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.css"],
})
export class NavbarComponent implements OnInit {
  constructor() {
    this.ocultarNav();
  }

  ngOnInit() {}
  public ocultarNav(){
    const currentURL = window.location.href;
    const urlToHide = 'http://localhost:4200/eventos/registrarse';
    console.log(currentURL);  
    if (currentURL === urlToHide) {
      const navElement = document.getElementById('nav');
      if (navElement) {
          navElement.style.display = 'none'; // Oculta el elemento con el ID 'nav'
      }
    }
  }
}
