export function construirParametrosURL(selectDepartamento: number, selectModalidad: string, selectEstado: number): string {
  console.log(selectDepartamento,selectModalidad,selectEstado);
    const parametros = [];
  
    if (selectDepartamento != 0) {
      parametros.push(`departamentoId=${selectDepartamento}`);
    }
  
    if (selectModalidad !== 'Por Modalidad') {
      parametros.push(`tipoEvento=${selectModalidad}`);
    }
  
    if (selectEstado != 0) {
      parametros.push(`estadoId=${selectEstado}`);
    }
    console.log(parametros.join('&'));
    return parametros.join('&');
  }