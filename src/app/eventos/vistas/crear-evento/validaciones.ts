import { Formulario } from "src/app/departamento/formulario-departamento/formulario-departamento.component";

export function baseErrors(){
    return {
        flyer: '',
        nombre: '',
        descripcion: '',
        fechaInicio: '',
        horaInicio:'',
        fechaFin: '',
        horaFin:'',
        urlInvitacion: '',
        departamento: '',
        tipoEvento: '',
        ubicacionProvincia: '',
        ubicacionLocalidad:'',
        ubicacionCalle:'',
        ubicacionAltura:'',
        urlEncuentro: '',
      };
}

// Define una función para realizar validaciones
export function validarFormulario(formulario: any) {
    const errores = baseErrors();
    
    errores.nombre = !formulario.nombre ? 'El campo nombre es obligatorio': '';
    errores.descripcion = !formulario.descripcion? 'El campo descripcion es obligatorio': '';
    errores.fechaInicio = !formulario.fechaInicio? 'El campo fecha de inicio es obligatorio': '';
    errores.horaInicio = !formulario.horaInicio || formulario.horaInicio==='Ninguno'? 'El campo Hora de Inicio es obligatorio': '';
    errores.fechaFin = !formulario.fechaFin ? 'El campo fecha de fin es obligatorio': '';
    errores.horaFin = !formulario.horaFin || formulario.horaFin==='Ninguno'? 'El campo Hora de Finalizacion es obligatorio': '';
  
/*     if (!formulario.urlInvitacion) {
      errores.urlInvitacion = 'El campo URL de invitación es obligatorio';
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formulario.urlInvitacion)) {
      errores.urlInvitacion = 'El formato de la URL de invitación es incorrecto';
    }
   */
    errores.departamento = formulario.departamento === 0? 'El campo departamento es obligatorio': '';
    errores.tipoEvento = !formulario.tipoEvento || formulario.tipoEvento === 'Ninguno'? 'El campo tipo de evento es obligatorio':'';
  
  
    if (formulario.tipoEvento === 'PRESENCIAL' || formulario.tipoEvento === 'HIBRIDO') {
      errores.ubicacionProvincia = !formulario.ubicacion.provincia?'El campo ubicación es obligatorio':'';
      errores.ubicacionLocalidad = !formulario.ubicacion.localidad?'El campo ubicación es obligatorio':'';
      errores.ubicacionCalle = !formulario.ubicacion.calle?'El campo ubicación es obligatorio':'';
      errores.ubicacionAltura = !formulario.ubicacion.altura?'El campo ubicación es obligatorio':'';
    }
    if(formulario.tipoEvento === 'VIRTUAL' || formulario.tipoEvento === 'HIBRIDO'){
        const regexURL = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;

        errores.urlEncuentro = !formulario.urlEncuentro ? "El campo de la URL del encuentro es obligatorio": regexURL.test(formulario.urlEncuentro)?'': 'El formato de la URL de encuentro es incorrecto';
    }

    return errores;
  }

export function tieneErrores(objeto: any) {
    for (const clave in objeto) {
      if (objeto.hasOwnProperty(clave) && objeto[clave] !== "") {
        return true;
      }
    }
    return false;
  }


function obtenerFecha(fecha: string){
    // Supongamos que tienes una fecha en cualquier formato
    const fechaOriginal = new Date(fecha);

    // Obtiene los componentes de la fecha
    const dia = fechaOriginal.getUTCDate();
    const mes = fechaOriginal.getMonth() + 1; // Mes se indexa desde 0, por lo que sumamos 1
    const anio = fechaOriginal.getFullYear();

    // Formatea la fecha en el formato "día/mes/año"
    const fechaFormateada = `${dia}-${mes}-${anio}`;

    return fechaFormateada;

}
export function modificarFormulario(formulario: any){
    let cambioFormulario = {
        flyer:formulario.flyer,
        nombre:formulario.nombre,
        descripcion:formulario.descripcion,
        fechaInicio: obtenerFecha(formulario.fechaInicio) + 'T' + formulario.horaInicio,
        fechaFin: obtenerFecha(formulario.fechaFin) + 'T' + formulario.horaFin,
        urlInvitacion:formulario.urlInvitacion,
        departamento:formulario.departamento,
        tipoEvento:formulario.tipoEvento,
        ubicacion:formulario.tipoEvento === 'PRESENCIAL' || formulario.tipoEvento==='HIBRIDO'?formulario.ubicacion: null,
        urlEncuentro:formulario.tipoEvento === 'VIRTUAL' || formulario.tipoEvento==='HIBRIDO'?formulario.urlEncuentro: null,
        estado:formulario.estado
      };
    return cambioFormulario;
}

export function copiarTextoAlPortapapeles(texto: string): boolean {
  try {
    // Crea un elemento de textarea temporal
    const elementoTemporal = document.createElement('textarea');
    elementoTemporal.value = texto;

    // Agrega el elemento al DOM para poder seleccionarlo
    document.body.appendChild(elementoTemporal);

    // Selecciona el texto en el elemento
    elementoTemporal.select();

    // Copia el texto al portapapeles utilizando el API de Clipboard
    document.execCommand('copy');

    // Elimina el elemento temporal del DOM
    document.body.removeChild(elementoTemporal);

    return true;
  } catch (error) {
    console.error('Error al copiar al portapapeles:', error);
    return false;
  }
}

// Ejemplo de uso
/*
const cadena = "algo";
const exito = copiarTextoAlPortapapeles(cadena);

if (exito) {
  console.log('Texto copiado al portapapeles con éxito.');
} else {
  console.log('No se pudo copiar al portapapeles.');
}
*/
