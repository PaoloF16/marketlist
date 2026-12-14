import { useState, useEffect, type FormEvent } from 'react';
import type { ShoppingItem } from '../types/shopping';

export type ShoppingItemInput = Omit<ShoppingItem, 'id' | 'purchased'>;

interface ShoppingItemFormProps {
  editingItem: ShoppingItem | null;
  onSave: (data: ShoppingItemInput) => void;
  onCancelEdit: () => void;
}

const CATEGORIES = ['Lácteos', 'Panadería', 'Frutas y Verduras', 'Limpieza', 'Básicos', 'Otros'];

export function ShoppingItemForm({ editingItem, onSave, onCancelEdit }: ShoppingItemFormProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [addedBy, setAddedBy] = useState('Yo');

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setQuantity(editingItem.quantity);
      setCategory(editingItem.category);
      setAddedBy(editingItem.addedBy);
    } else {
      setName('');
      setQuantity('');
      setCategory(CATEGORIES[0]);
      setAddedBy('Yo');
    }
  }, [editingItem]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quantity.trim()) return;

    onSave({
      name: name.trim(),
      quantity: quantity.trim(),
      category,
      addedBy: addedBy.trim() || 'Hijo',
    });

    if (!editingItem) {
      setName('');
      setQuantity('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 mb-6 space-y-4"
    >
      <h2 className="text-lg font-semibold text-slate-800">
        {editingItem ? 'Editar producto' : '¿Qué falta en casa?'}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Producto (ej. Leche)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="text"
          placeholder="Cantidad (ej. 2 litros)"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="¿Quién lo pide?"
          value={addedBy}
          onChange={(e) => setAddedBy(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
        >
          {editingItem ? 'Guardar cambios' : 'Añadir a la lista'}
        </button>

        {editingItem && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}