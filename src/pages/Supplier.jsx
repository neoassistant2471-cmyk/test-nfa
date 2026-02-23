import { useState } from 'react'
import { Plus, Eye, Edit2, Trash2, Search } from 'lucide-react'
import Table from '../components/Table'

const suppliers = [
  { id: 'FRN-001', name: 'Maison Dupont & Fils', contact: 'Henri Dupont', email: 'h.dupont@dupont-fils.fr', phone: '+33 1 42 56 78 90', category: 'Alimentation', status: 'Actif', since: 'Jan 2021' },
  { id: 'FRN-002', name: 'Boucherie Lefèvre', contact: 'Michel Lefèvre', email: 'm.lefevre@boucherie-lefevre.fr', phone: '+33 4 72 38 91 45', category: 'Viandes', status: 'Actif', since: 'Mar 2020' },
  { id: 'FRN-003', name: 'Fromagerie des Alpes', contact: 'Sandrine Gautier', email: 's.gautier@fromagerie-alpes.fr', phone: '+33 4 50 22 17 63', category: 'Produits Laitiers', status: 'Actif', since: 'Juin 2019' },
  { id: 'FRN-004', name: 'Vinerie Château Bordeaux', contact: 'François Mercier', email: 'f.mercier@chateau-bordeaux.fr', phone: '+33 5 57 81 24 99', category: 'Boissons', status: 'Actif', since: 'Sep 2022' },
  { id: 'FRN-005', name: 'Boulangerie Artisanale Simon', contact: 'Thierry Simon', email: 't.simon@boulangerie-simon.fr', phone: '+33 1 38 54 67 21', category: 'Boulangerie', status: 'En attente', since: 'Nov 2023' },
  { id: 'FRN-006', name: 'Légumes Bio Provence', contact: 'Marie-Claire Bonnet', email: 'mc.bonnet@bio-provence.fr', phone: '+33 4 90 32 11 78', category: 'Fruits & Légumes', status: 'Actif', since: 'Fév 2021' },
  { id: 'FRN-007', name: 'Épicerie Fine de Paris', contact: 'Édouard Roux', email: 'e.roux@epicerie-paris.fr', phone: '+33 1 44 73 85 30', category: 'Épicerie', status: 'Inactif', since: 'Avr 2018' },
  { id: 'FRN-008', name: 'Poissonnerie Atlantique', contact: 'Bernard Morin', email: 'b.morin@poissonnerie-atl.fr', phone: '+33 2 98 46 53 77', category: 'Poissonnerie', status: 'Actif', since: 'Jul 2022' },
]

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Fournisseur', render: (v) => <span className="font-medium text-slate-800">{v}</span> },
  { key: 'contact', label: 'Contact' },
  { key: 'email', label: 'E-mail' },
  { key: 'category', label: 'Catégorie', render: (v) => <span className="badge-blue">{v}</span> },
  {
    key: 'status',
    label: 'Statut',
    render: (v) => {
      const map = { 'Actif': 'badge-green', 'En attente': 'badge-yellow', 'Inactif': 'badge-red' }
      return <span className={map[v] || 'badge'}>{v}</span>
    },
  },
  { key: 'since', label: 'Depuis' },
  {
    key: 'actions',
    label: 'Actions',
    render: (_, row) => (
      <div className="flex items-center gap-2">
        <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={15} /></button>
        <button className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"><Edit2 size={15} /></button>
        <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
      </div>
    ),
  },
]

export default function Supplier() {
  const [search, setSearch] = useState('')

  const filtered = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.contact.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Fournisseurs', value: suppliers.length, color: 'text-slate-800' },
          { label: 'Actifs', value: suppliers.filter(s => s.status === 'Actif').length, color: 'text-green-600' },
          { label: 'Inactifs / En attente', value: suppliers.filter(s => s.status !== 'Actif').length, color: 'text-red-500' },
        ].map((item) => (
          <div key={item.label} className="card text-center">
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-sm text-slate-500 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="card p-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-800">Liste des Fournisseurs</h2>
            <p className="text-xs text-slate-500 mt-0.5">{filtered.length} résultat(s)</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="pl-8 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088ff] w-48"
              />
            </div>
            <button className="btn-primary flex items-center gap-2">
              <Plus size={15} />
              Ajouter
            </button>
          </div>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  )
}
