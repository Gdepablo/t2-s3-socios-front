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