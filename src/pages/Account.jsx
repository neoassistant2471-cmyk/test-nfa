import { useState } from 'react'
import { Camera, Save, Shield, Bell, Globe } from 'lucide-react'

export default function Account() {
  const [profile, setProfile] = useState({
    firstName: 'Alexandre',
    lastName: 'Dubois',
    email: 'a.dubois@weaver.fr',
    phone: '+33 1 44 82 56 30',
    role: 'Administrateur Principal',
    department: 'Direction Générale',
    location: 'Paris, France',
    bio: 'Responsable de la gestion et du développement du réseau de magasins Weaver sur l\'ensemble du territoire français.',
  })

  const [notifications, setNotifications] = useState({
    email: true,
    orders: true,
    suppliers: false,
    reports: true,
    system: true,
  })

  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Profile card */}
      <div className="card">
        <div className="flex items-start gap-6">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#0088ff] to-[#0066cc] flex items-center justify-center text-white text-3xl font-bold select-none">
              AD
            </div>
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full border border-slate-200 shadow flex items-center justify-center text-slate-500 hover:text-blue-600 transition-colors">
              <Camera size={14} />
            </button>
          </div>
          {/* Info */}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-800">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">{profile.role}</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="badge-blue">{profile.department}</span>
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <Globe size={12} /> {profile.location}
              </span>
            </div>
          </div>
          <span className="badge-green">Actif</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Profile form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-base font-semibold text-slate-800 mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-[#0088ff] rounded-full inline-block"></span>
              Informations personnelles
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Prénom</label>
                  <input
                    type="text"
                    value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nom</label>
                  <input
                    type="text"
                    value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Adresse e-mail</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Rôle</label>
                  <select
                    value={profile.role}
                    onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] bg-white"
                  >
                    <option>Administrateur Principal</option>
                    <option>Administrateur</option>
                    <option>Gestionnaire</option>
                    <option>Éditeur</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Département</label>
                  <input
                    type="text"
                    value={profile.department}
                    onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Biographie</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Save size={15} />
                  Enregistrer
                </button>
                {saved && (
                  <span className="text-sm text-green-600 font-medium animate-pulse">
                    ✓ Modifications enregistrées
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Password */}
          <div className="card">
            <h3 className="text-base font-semibold text-slate-800 mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-[#0088ff] rounded-full inline-block"></span>
              <Shield size={16} className="text-slate-600" />
              Sécurité & Mot de passe
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe actuel</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nouveau mot de passe</label>
                  <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Confirmer</label>
                  <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff]" />
                </div>
              </div>
              <button className="btn-secondary">Changer le mot de passe</button>
            </div>
          </div>
        </div>

        {/* Right: Notifications */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-base font-semibold text-slate-800 mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-[#0088ff] rounded-full inline-block"></span>
              <Bell size={16} className="text-slate-600" />
              Notifications
            </h3>
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Notifications par e-mail' },
                { key: 'orders', label: 'Nouvelles commandes' },
                { key: 'suppliers', label: 'Mises à jour fournisseurs' },
                { key: 'reports', label: 'Rapports hebdomadaires' },
                { key: 'system', label: 'Alertes système' },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{label}</span>
                  <button
                    onClick={() => setNotifications({ ...notifications, [key]: !notifications[key] })}
                    className={`relative w-11 h-6 rounded-full transition-colors ${notifications[key] ? 'bg-[#0088ff]' : 'bg-slate-200'}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notifications[key] ? 'translate-x-5' : ''}`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Account info */}
          <div className="card">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Informations du compte</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Membre depuis</dt>
                <dd className="font-medium text-slate-700">Janv. 2021</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Dernière connexion</dt>
                <dd className="font-medium text-slate-700">Aujourd'hui</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Sessions actives</dt>
                <dd className="font-medium text-slate-700">2</dd>
              </div>
            </dl>
            <button className="mt-4 w-full text-sm text-red-500 hover:text-red-700 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
              Déconnexion de toutes les sessions
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
