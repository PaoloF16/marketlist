import type { ShoppingItem, UserRole} from "../types/shopping";

interface ShoppingItemCardProps {
    item: ShoppingItem;
    role: UserRole;
    onDelete: (id: number) => void;
    onEdit : (item: ShoppingItem) => void;

}
export function ShoppingItemCard({ item, role, onDelete, onEdit }:ShoppingItemCardProps){
    return(
        <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-800 text-lg">{item.name}</h3>
          <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
            {item.category}
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Cantidad: <span className="font-medium text-slate-700">{item.quantity}</span> · Pedido por {item.addedBy}
        </p>
      </div>

      {role === 'PADRE' ? (
        <button
          onClick={() => onDelete(item.id)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-3 py-2 rounded-lg transition cursor-pointer"
        >
          Comprado 
        </button>
      ) : (
        <button
          onClick={() => onEdit(item)}
          className="bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-medium px-3 py-2 rounded-lg transition cursor-pointer"
        >
          Editar
        </button>
      )}
    </div>
    );
}