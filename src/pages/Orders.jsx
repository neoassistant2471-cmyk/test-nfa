import { useState } from 'react'
import { Search, Plus, Download, Eye, Truck } from 'lucide-react'
import Table from '../components/Table'

const orders = [
  { id: 'CMD-2026-0147', date: '23 fév. 2026', customer: 'Magasin Paris 8e', supplier: 'Fromagerie des Alpes', amount: '3 450 €', items: 8, status: 'Livré' },
  { id: 'CMD-2026-0146', date: '22 fév. 2026', customer: 'Magasin Lyon Centre', supplier: 'Boucherie Lefèvre', amount: '1 875 €', items: 5, status: 'En transit' },
  { id: 'CMD-2026-0145', date: '21 fév. 2026', customer: 'Magasin Marseille', supplier: 'Légumes Bio Provence', amount: '640 €', items: 12, status: 'En cours' },
  { id: 'CMD-2026-0144', date: '20 fév. 2026', customer: 'Magasin Bordeaux', supplier: 'Vinerie Château Bordeaux', amount: '5 200 €', items: 3, status: 'Livré' },
  { id: 'CMD-2026-0143', date: '20 fév. 2026', customer: 'Magasin Nantes', supplier: 'Poissonnerie Atlantique', amount: '2 140 €', items: 6, status: 'En attente' },
  { id: 'CMD-2026-0142', date: '19 fév. 2026', customer: 'Magasin Paris 8e', supplier: 'Boulangerie Artisanale Simon', amount: '980 €', items: 20, status: 'Livré' },
  { id: 'CMD-2026-0141', date: '18 fév. 2026', customer: 'Magasin Lyon Centre', supplier: 'Maison Dupont & Fils', amount: '7 320 €', items: 15, status: 'Annulé' },
  { id: 'CMD-2026-0140', date: '17 fév. 2026', customer: 'Magasin Toulouse', supplier: 'Épicerie Fine de Paris', amount: '1 560 €', items: 9, status: 'Livré' },
  { id: 'CMD-2026-0139', date: '16 fév. 2026', customer: 'Magasin Marseille', supplier: 'Fromagerie des Alpes', amount: '2 890 €', items: 7, status: 'Livré' },
  { id: 'CMD-2026-0138', date: '15 fév. 2026', customer: 'Magasin Nantes', supplier: 'Maison Dupont & Fils', amount: '4 100 €', items: 11, status: 'En transit' },
]

const statusMap = {
  'Livré': 'badge-green',
  'En transit': 'badge-blue',
  'En cours': 'badge-yellow',
  'En attente': 'badge-yellow',
  'Annulé': 'badge-red',
}

const columns = [
  { key: 'id', label: 'N° Commande', render: (v) => <span className="font-mono text-xs font-semibold text-slate-700">{v}</span> },
  { key: 'date', label: 'Date' },
  { key: 'customer', label: 'Magasin Destinataire' },
  { key: 'supplier', label: 'Fournisseur' },
  { key: 'items', label: 'Articles', render: (v) => <span className="font-medium">{v}</span> },
  { key: 'amount', label: 'Montant', render: (v) => <span className="font-semibold text-slate-800">{v}</span> },
  {
    key: 'status',
    label: 'Statut',
    render: (v) => <span className={statusMap[v] || 'badge'}>{v}</span>,
  },
  {
    key: 'actions',
    label: 'Actions',
    render: (_, row) => (
      <div className="flex items-center gap-2">
        <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Voir détail"><Eye size={15} /></button>
        <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Suivre livraison"><Truck size={15} /></button>
        <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors" title="Télécharger"><Download size={15} /></button>
      </div>
    ),
  },
]

export default function Orders() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('Tous')

  const statuses = ['Tous', 'Livré', 'En transit', 'En cours', 'En attente', 'Annulé']

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.supplier.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'Tous' || o.status === filterStatus
    return matchSearch && matchStatus
  })

  // Summary counts
  const counts = {
    total: orders.length,
    livré: orders.filter((o) => o.status === 'Livré').length,
    transit: orders.filter((o) => o.status === 'En transit').length,
    attente: orders.filter((o) => o.status === 'En attente' || o.status === 'En cours').length,
  }

  return (
    <div className="space-y-6">
      {/* Summary pills */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Commandes', value: counts.total, color: 'text-slate-800' },
          { label: 'Livrées', value: counts.livré, color: 'text-green-600' },
          { label: 'En Transit', value: counts.transit, color: 'text-[#0088ff]' },
          { label: 'En Attente', value: counts.attente, color: 'text-amber-600' },
        ].map((item) => (
          <div key={item.label} className="card text-center">
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-sm text-slate-500 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="card p-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-800">Liste des Commandes</h2>
            <p className="text-xs text-slate-500 mt-0.5">{filtered.length} résultat(s)</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Status filter */}
            <div className="flex gap-1">
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
                    filterStatus === s
                      ? 'bg-[#0088ff] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="pl-8 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088ff] w-44"
              />
            </div>
            <button className="btn-primary flex items-center gap-2">
              <Plus size={15} />
              Nouvelle Commande
            </button>
          </div>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  )
}
