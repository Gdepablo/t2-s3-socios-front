/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily:{
        "Monserrat":['"Montserrat"', 'sans-serif']
       },
       colors:{
         "dark-blue": "#283549",
         "ligth-blue": "#67b4c0"
       },
       backgroundImage:{
        "eliminar-socio": "url('../images/icon_delete.png')",
        "editar-socio": "url('../images/icon_edit.png')",
        "modificar-socio": "url('../images/icon_modify.png')"
       }

    },
  },
  plugins: [],
}

