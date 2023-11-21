export function esRequerido(valor: string): string {
    if (valor.trim() === '') {
      return 'El campo es requerido.';
    }
    return '';
  }
export function validarEmail(email: string): string{
    // Patrón simple para verificar una dirección de correo electrónico básica
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!patronEmail.test(email)) {
      return 'Ingrese una dirección de correo electrónico válida';
    }
  
    return ''; // La dirección de correo electrónico es válida
  }

// Función de validación para comprobar si la horaFin es mayor que la horaInicio y si ambas son horas válidas
export function validarHoraFin(horaInicio: string, horaFin: string): string {
  if (!esHoraValida(horaInicio) || !esHoraValida(horaFin)) {
    return 'Ingrese horas válidas.';
  }

  const horaInicioDate = new Date(`2000-01-01T${horaInicio}`);
  const horaFinDate = new Date(`2000-01-01T${horaFin}`);

  return horaFinDate <= horaInicioDate ? 'La hora de finalización debe ser mayor que la hora de inicio.' : '';
}

// Función para verificar si una cadena representa una hora válida
function esHoraValida(hora: string): boolean {
  const patronHora = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;
  return patronHora.test(hora);
}


export function adecuarRespuesta(reserva: any){
  let reserva_modifcada = {
      "descripcion" : reserva.descripcion,
      "fecha" : reserva.fecha,
      "horaInicio" : reserva.horaInicio + ':00',
      "horaFin" : reserva.horaFin + ':00',
      "departamento" : Number(reserva.departamento),
      "responsable" : {
          "nombre" : reserva.nombre,
          "mail" : reserva.mail
      },
      "recursosSolicitados" : reserva.recursos,
      "espacioFisico" : Number(reserva.espacio)
  };
  return reserva_modifcada;
}