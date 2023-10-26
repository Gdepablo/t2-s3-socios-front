export interface Rol {
    id: number;
    rol: string;
}
  
export const roles: Rol[] = [
    {id:0, rol:"Seleccione un rol"},
    { id: 1, rol: 'Presidente' },
    { id: 2, rol: 'Vicepresidente' },
    {id:3,rol:'tesorero'}
];