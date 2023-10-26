export interface atributosUsuario{
    id:number;
    rol:string;
}


export interface atributosGrupo {
    id: number;
    name:string;
    description:string;
    usuarios: atributosUsuario[];
}

  
export const grupo: atributosGrupo = {
    id: 1,
    name: "Departamento Tecnico",
    description:"descripcion del departamento tecnico",
    usuarios: [
        { id: 1, rol: "Presidente" },
        { id: 2, rol: "Vicepresidente" },
        { id: 3, rol:"Tesorero"}
    ]
}
;
export default grupo;