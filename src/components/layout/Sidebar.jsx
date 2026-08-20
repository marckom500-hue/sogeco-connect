import { ChevronDown, ShieldCheck, User, Truck as TruckIcon, Store } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useState } from 'react'
import { NAV_COMMUN, NAV_DIRECTEUR, NAV_FOURNISSEUR, NAV_PROFIL } from './navConfig'

export default function Sidebar() {
  const {
    utilisateurs, utilisateurActifId, setUtilisateurActifId, estDirecteur, estFournisseur,
    magasins, magasinActifId, utilisateurActif, page, naviguerVers, t,
  } = useApp()
  const [switchOpen, setSwitchOpen] = useState(false)

  const magasinNom = (id) => magasins.find((m) => m.id === id)?.nom

  const navPrincipale = estFournisseur ? NAV_FOURNISSEUR : NAV_COMMUN
  const RoleIcon = estDirecteur ? ShieldCheck : estFournisseur ? TruckIcon : User

  const item = (id, label, Icon) => (
    <button
      key={id}
      onClick={() => naviguerVers(id)}
      className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
        page === id ? 'bg-[var(--color-signal-500)] text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={17} />
      {label}
    </button>
  )

  return (
    <aside className="hidden h-screen w-72 flex-none flex-col bg-[var(--color-ink-950)] text-white md:flex">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-signal-500)]">
          <Store size={18} />
        </div>
        <div>
          <div className="font-display text-[15px] font-bold leading-tight">SOGECO Connect</div>
          <div className="text-[11px] text-white/50">Réseau des magasins — Bafoussam</div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="relative">
          <button
            onClick={() => setSwitchOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-left hover:bg-white/10"
          >
            <div className="flex items-center gap-2.5">
              <RoleIcon size={16} className={estDirecteur ? 'text-[var(--color-signal-500)]' : 'text-white/50'} />
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                  {estDirecteur ? t('role_directeur') : estFournisseur ? t('role_fournisseur') : t('role_magasinier')}
                </div>
                <div className="font-display text-sm font-semibold">
                  {utilisateurActif?.nom}
                  {!estDirecteur && !estFournisseur && <span className="ml-1 font-normal text-white/50">— {magasinNom(magasinActifId)}</span>}
                </div>
              </div>
            </div>
            <ChevronDown size={16} className={`text-white/50 transition-transform ${switchOpen ? 'rotate-180' : ''}`} />
          </button>
          {switchOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-20 max-h-80 overflow-auto rounded-xl border border-white/10 bg-[var(--color-ink-900)] p-1.5 shadow-xl">
              {utilisateurs.map((u) => (
                <button
                  key={u.id}
                  onClick={() => { setUtilisateurActifId(u.id); setSwitchOpen(false); naviguerVers('dashboard') }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10 ${utilisateurActifId === u.id ? 'bg-white/10' : ''}`}
                >
                  <div className="font-medium">{u.nom}</div>
                  <div className="text-xs text-white/40">{u.role}{u.magasinId ? ` — ${magasinNom(u.magasinId)}` : ''}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {navPrincipale.map(({ id, label, labelKey, icon }) => item(id, t(labelKey) || label, icon))}
        {estDirecteur && (
          <>
            <div className="px-3.5 pt-4 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/30">
              {t('nav_administration')}
            </div>
            {NAV_DIRECTEUR.map(({ id, label, labelKey, icon }) => item(id, t(labelKey) || label, icon))}
          </>
        )}
        <div className="px-3.5 pt-4 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/30" />
        {item(NAV_PROFIL.id, t(NAV_PROFIL.labelKey), NAV_PROFIL.icon)}
      </nav>

      <div className="border-t border-white/10 px-6 py-4 text-xs text-white/40">
        {t('footer_demo')}
      </div>
    </aside>
  )
}
