import { useState } from 'react'
import { Plus, Search, Grid, List, Edit2, Trash2, Eye } from 'lucide-react'

const products = [
  { id: 'PRD-001', name: 'Camembert de Normandie AOP', category: 'Fromages', price: '8,50 €', stock: 245, status: 'Disponible', img: '🧀' },
  { id: 'PRD-002', name: 'Baguette Tradition Française', category: 'Boulangerie', price: '1,20 €', stock: 180, status: 'Disponible', img: '🥖' },
  { id: 'PRD-003', name: 'Côtes du Rhône Rouge 2021', category: 'Vins', price: '14,90 €', stock: 96, status: 'Disponible', img: '🍷' },
  { id: 'PRD-004', name: 'Foie Gras de Canard Entier', category: 'Charcuterie', price: '38,00 €', stock: 42, status: 'Stock faible', img: '🍯' },
  { id: 'PRD-005', name: 'Saumon Fumé Label Rouge', category: 'Poissonnerie', price: '22,50 €', stock: 67, status: 'Disponible', img: '🐟' },
  { id: 'PRD-006', name: 'Tomates Anciennes Bio', category: 'Fruits & Légumes', price: '3,80 €', stock: 0, status: 'Rupture', img: '🍅' },
  { id: 'PRD-007', name: 'Tarte Tatin Maison', category: 'Pâtisserie', price: '12,00 €', stock: 15, status: 'Stock faible', img: '🥧' },
  { id: 'PRD-008', name: 'Poulet Fermier Label Rouge', category: 'Viandes', price: '18,50 €', stock: 88, status: 'Disponible', img: '🍗' },
  { id: 'PRD-009', name: 'Huile d\'Olive Extra Vierge', category: 'Épicerie', price: '11,20 €', stock: 134, status: 'Disponible', img: '🫙' },
  { id: 'PRD-010', name: 'Champagne Brut NV', category: 'Vins', price: '29,90 €', stock: 58, status: 'Disponible', img: '🍾' },
  { id: 'PRD-011', name: 'Escargots de Bourgogne', category: 'Spécialités', price: '9,60 €', stock: 31, status: 'Disponible', img: '🐌' },
  { id: 'PRD-012', name: 'Croissant Pur Beurre', category: 'Boulangerie', price: '1,50 €', stock: 0, status: 'Rupture', img: '🥐' },
]

const statusBadge = {
  'Disponible': 'badge-green',
  'Stock faible': 'badge-yellow',
  'Rupture': 'badge-red',
}

export default function Products() {
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un produit..."
              className="pl-8 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088ff] w-60"
            />
          </div>
          <p className="text-sm text-slate-500">{filtered.length} produits</p>
        </div>
        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex border border-slate-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setView('grid')}
              className={`p-2 ${view === 'grid' ? 'bg-[#0088ff] text-white' : 'bg-white text-slate-500 hover:bg-slate-50'} transition-colors`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-2 ${view === 'list' ? 'bg-[#0088ff] text-white' : 'bg-white text-slate-500 hover:bg-slate-50'} transition-colors`}
            >
              <List size={16} />
            </button>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={15} />
            Nouveau Produit
          </button>
        </div>
      </div>

      {/* Grid View */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <div key={product.id} className="card p-4 hover:shadow-md transition-shadow group">
              {/* Image placeholder */}
              <div className="w-full aspect-square rounded-xl bg-slate-50 flex items-center justify-center text-5xl mb-4">
                {product.img}
              </div>
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2">{product.name}</h3>
                  <span className={`${statusBadge[product.status]} shrink-0 mt-0.5`}>{product.status}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{product.category}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[#0088ff] font-bold text-sm">{product.price}</span>
                  <span className="text-xs text-slate-500">Stock: {product.stock}</span>
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="flex-1 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
                    <Eye size={12} /> Voir
                  </button>
                  <button className="flex-1 py-1.5 text-xs bg-[#0088ff] rounded-lg text-white hover:bg-[#0066cc] transition-colors flex items-center justify-center gap-1">
                    <Edit2 size={12} /> Éditer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // List View
        <div className="card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="table-header text-left py-3 px-4">Produit</th>
                <th className="table-header text-left py-3 px-4">Catégorie</th>
                <th className="table-header text-left py-3 px-4">Prix</th>
                <th className="table-header text-left py-3 px-4">Stock</th>
                <th className="table-header text-left py-3 px-4">Statut</th>
                <th className="table-header text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{p.img}</span>
                      <div>
                        <p className="font-medium text-slate-800">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4"><span className="badge-blue">{p.category}</span></td>
                  <td className="py-3 px-4 font-semibold text-[#0088ff]">{p.price}</td>
                  <td className="py-3 px-4 text-slate-600">{p.stock}</td>
                  <td className="py-3 px-4"><span className={statusBadge[p.status]}>{p.status}</span></td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={15} /></button>
                      <button className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"><Edit2 size={15} /></button>
                      <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
