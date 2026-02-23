import { Building2, MapPin, TrendingUp, Users, Plus, Eye, Edit2, Trash2 } from 'lucide-react'
import StatCard from '../components/StatCard'
import Table from '../components/Table'

const stores = [
  { id: 'MAG-001', name: 'Weaver Paris 8e', location: 'Paris, Île-de-France', manager: 'Sophie Martin', status: 'Actif', revenue: '142 500 €', employees: 12 },
  { id: 'MAG-002', name: 'Weaver Lyon Centre', location: 'Lyon, Auvergne-Rhône-Alpes', manager: 'Pierre Dubois', status: 'Actif', revenue: '98 300 €', employees: 8 },
  { id: 'MAG-003', name: 'Weaver Marseille Vieux-Port', location: 'Marseille, Provence-Alpes', manager: 'Isabelle Moreau', status: 'Actif', revenue: '87 150 €', employees: 9 },
  { id: 'MAG-004', name: 'Weaver Bordeaux Chartrons', location: 'Bordeaux, Nouvelle-Aquitaine', manager: 'Antoine Bernard', status: 'En maintenance', revenue: '61 200 €', employees: 6 },
  { id: 'MAG-005', name: 'Weaver Nantes Île de Nantes', location: 'Nantes, Pays de la Loire', manager: 'Claire Petit', status: 'Actif', revenue: '79 400 €', employees: 7 },
  { id: 'MAG-006', name: 'Weaver Toulouse Capitole', location: 'Toulouse, Occitanie', manager: 'Julien Robert', status: 'Fermé', revenue: '0 €', employees: 0 },
]

const columns = [
  { key: 'id', label: 'ID Magasin', className: 'w-32' },
  { key: 'name', label: 'Nom du Magasin' },
  { key: 'location', label: 'Localisation' },
  { key: 'manager', label: 'Responsable' },
  {
    key: 'status',
    label: 'Statut',
    render: (val) => {
      const map = { 'Actif': 'badge-green', 'En maintenance': 'badge-yellow', 'Fermé': 'badge-red' }
      return <span className={map[val] || 'badge'}>{val}</span>
    },
  },
  { key: 'revenue', label: 'CA Mensuel' },
  { key: 'employees', label: 'Employés', render: (v) => <span className="font-medium">{v}</span> },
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

export default function HeadOffice() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Magasins Actifs"
          value="4"
          subtitle="sur 6 magasins"
          icon={Building2}
          iconColor="bg-blue-100 text-[#0088ff]"
          trend={{ positive: true, value: '+1 ce mois' }}
        />
        <StatCard
          title="Régions Couvertes"
          value="6"
          subtitle="départements français"
          icon={MapPin}
          iconColor="bg-purple-100 text-purple-600"
        />
        <StatCard
          title="CA Total Mensuel"
          value="468 550 €"
          subtitle="tous magasins confondus"
          icon={TrendingUp}
          iconColor="bg-green-100 text-green-600"
          trend={{ positive: true, value: '+12,4% vs mois dernier' }}
        />
        <StatCard
          title="Employés Total"
          value="42"
          subtitle="ETP actifs"
          icon={Users}
          iconColor="bg-orange-100 text-orange-600"
        />
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-800">Réseau de Magasins</h2>
            <p className="text-xs text-slate-500 mt-0.5">{stores.length} établissements enregistrés</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={15} />
            Nouveau Magasin
          </button>
        </div>
        <Table columns={columns} data={stores} />
      </div>
    </div>
  )
}
