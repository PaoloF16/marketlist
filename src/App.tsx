import { useState } from 'react';
import type { ShoppingItem, UserRole } from './types/shopping';
import { ShoppingItemCard } from './components/ShoppingItemCard';
import { ShoppingItemForm, type ShoppingItemInput } from './components/ShoppingItemForm';

const INITIAL_ITEMS: ShoppingItem[] = [
  { id: 1, name: 'Leche entera', quantity: '2 litros', category: 'Lácteos', addedBy: 'Yo', purchased: false },
  { id: 2, name: 'Pan de molde', quantity: '1 paquete', category: 'Panadería', addedBy: 'Hermano', purchased: false },
  { id: 3, name: 'Huevos', quantity: '1 docena', category: 'Básicos', addedBy: 'Hermana', purchased: false },
];

export function App() {
  const [items, setItems] = useState<ShoppingItem[]>(INITIAL_ITEMS);
  const [role, setRole] = useState<UserRole>('HIJO');
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);

  const handleDelete = (id: number) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleSaveItem = (data: ShoppingItemInput) => {
    if (editingItem) {
      setItems((prevItems) =>
        prevItems.map((item) =>
          item.id === editingItem.id ? { ...item, ...data } : item
        )
      );
      setEditingItem(null);
    } else {
      const newItem: ShoppingItem = {
        id: Date.now(),
        ...data,
        purchased: false,
      };
      setItems((prevItems) => [newItem, ...prevItems]);
    }
  };

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Lista de Casa</h1>
            <p className="text-sm text-slate-500">
              Vista actual: <span className="font-semibold text-indigo-600">{role}</span>
            </p>
          </div>

          <div className="flex bg-slate-200 p-1 rounded-lg self-start">
            <button
              onClick={() => handleRoleChange('HIJO')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition cursor-pointer ${
                role === 'HIJO' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Modo Hijo
            </button>
            <button
              onClick={() => handleRoleChange('PADRE')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition cursor-pointer ${
                role === 'PADRE' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Modo Padre
            </button>
          </div>
        </header>

        {role === 'HIJO' && (
          <ShoppingItemForm
            editingItem={editingItem}
            onSave={handleSaveItem}
            onCancelEdit={() => setEditingItem(null)}
          />
        )}

        <main className="space-y-3">
          {items.length === 0 ? (
            <p className="text-center text-slate-500 bg-white p-8 rounded-xl border border-slate-200">
              ¡No falta nada en casa! La lista está vacía.
            </p>
          ) : (
            items.map((item) => (
              <ShoppingItemCard
                key={item.id}
                item={item}
                role={role}
                onDelete={handleDelete}
                onEdit={setEditingItem}
              />
            ))
          )}
        </main>
      </div>
    </div>
  );
}

export default App;