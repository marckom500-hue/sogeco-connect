import { X, ChevronDown, ShieldCheck, User, Truck as TruckIcon, Store } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { NAV_COMMUN, NAV_DIRECTEUR, NAV_FOURNISSEUR, NAV_PROFIL } from './navConfig'

export default function MobileMenu({ open, onClose }) {
  const {
    utilisateurs, utilisateurActifId, setUtilisateurActifId, estDirecteur, estFournisseur,
    magasins, page, naviguerVers, t,
  } = useApp()
  const [switchOpen, setSwitchOpen] = useState(false)

  if (!open) return null

  const magasinNom = (id) => magasins.find((m) => m.id === id)?.nom
  const navPrincipale = estFournisseur ? NAV_FOURNISSEUR : NAV_COMMUN
  const RoleIcon = estDirecteur ? ShieldCheck : estFournisseur ? TruckIcon : User

  const aller = (id) => { naviguerVers(id); onClose() }

  const item = (id, label, Icon) => (
    <button
      key={id}
      onClick={() => aller(id)}
      className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium ${
        page === id ? 'bg-[var(--color-signal-500)] text-white' : 'text-white/80'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  )

  return (
    <div className="fixed inset-0 z-50 flex md:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative flex h-full w-[85%] max-w-sm flex-col bg-[var(--color-ink-950)] text-white shadow-2xl">
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-signal-500)]">
              <Store size={16} />
            </div>
            <span className="font-display text-sm font-bold">SOGECO Connect</span>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 hover:bg-white/10" aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pb-4">
          <button
            onClick={() => setSwitchOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-left"
          >
            <div className="flex items-center gap-2.5">
              <RoleIcon size={16} className={estDirecteur ? 'text-[var(--color-signal-500)]' : 'text-white/50'} />
              <div className="font-display text-sm font-semibold">{utilisateurs.find((u) => u.id === utilisateurActifId)?.nom}</div>
            </div>
            <ChevronDown size={16} className={`transition-transform ${switchOpen ? 'rotate-180' : ''}`} />
          </button>
          {switchOpen && (
            <div className="mt-1.5 max-h-56 overflow-auto rounded-xl border border-white/10 bg-[var(--color-ink-900)] p-1.5">
              {utilisateurs.map((u) => (
                <button
                  key={u.id}
                  onClick={() => { setUtilisateurActifId(u.id); setSwitchOpen(false); aller('dashboard') }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm ${utilisateurActifId === u.id ? 'bg-white/10' : ''}`}
                >
                  <div className="font-medium">{u.nom}</div>
                  <div className="text-xs text-white/40">{u.role}{u.magasinId ? ` — ${magasinNom(u.magasinId)}` : ''}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-auto px-4">
          {navPrincipale.map(({ id, label, labelKey, icon }) => item(id, t(labelKey) || label, icon))}
          {estDirecteur && (
            <>
              <div className="px-3.5 pt-4 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/30">
                {t('nav_administration')}
              </div>
              {NAV_DIRECTEUR.map(({ id, label, labelKey, icon }) => item(id, t(labelKey) || label, icon))}
            </>
          )}
          {item(NAV_PROFIL.id, t(NAV_PROFIL.labelKey), NAV_PROFIL.icon)}
        </nav>
      </div>
    </div>
  )
}
