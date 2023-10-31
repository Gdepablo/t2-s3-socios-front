export interface atributosUsuario{
    id:number;
    rol:string;
    nombre:string;
    editando: boolean;
}


export interface atributosGrupo {
    id: number;
    name:string;
    description:string;
    usuarios: atributosUsuario[];
}

  
export const grupo: atributosGrupo = {
    id: 0,
    name: "Departamento Tecnico",
    description:"descripcion del departamento tecnico",
    usuarios: [
        { id: 1, rol: "Presidente" ,nombre:"asdsad", editando:false},
        { id: 2, rol: "Vicepresidente",nombre:"alexander",editando:false },
        { id: 3, rol:"Tesorero",nombre:"flores",editando:false},
        { id: 4, rol:"Tesorero", nombre:"Rodrigo",editando:false}
    ]
};
