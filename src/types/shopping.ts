export type UserRole = "PADRE" | "HIJO";

export interface ShoppingItem{
    id: number;  //sirve para identificar el item en la base de datos
    name: string;  // nombre del item
    quantity : string; // cantidad del item
    category: string; //categoria del item 
    addedBy: string; // Quien lo pidio + userName
    purchased: boolean; // true or false si fue comprado o no 
}