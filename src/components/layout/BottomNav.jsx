import { useApp } from '../../context/AppContext'
import { TOUS_LES_ITEMS, BOTTOM_NAV_DIRECTEUR, BOTTOM_NAV_MAGASINIER, BOTTOM_NAV_FOURNISSEUR } from './navConfig'

export default function BottomNav() {
  const { estDirecteur, estFournisseur, page, naviguerVers, t } = useApp()

  const ids = estDirecteur ? BOTTOM_NAV_DIRECTEUR : estFournisseur ? BOTTOM_NAV_FOURNISSEUR : BOTTOM_NAV_MAGASINIER
  const items = ids.map((id) => TOUS_LES_ITEMS.find((it) => it.id === id)).filter(Boolean)

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/10 bg-white/95 backdrop-blur md:hidden">
      {items.map(({ id, label, labelKey, icon: Icon }) => (
        <button
          key={id}
          onClick={() => naviguerVers(id)}
          className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-medium ${
            page === id ? 'text-[var(--color-signal-600)]' : 'text-[var(--color-ink-600)]'
          }`}
        >
          <Icon size={19} />
          {t(labelKey) || label}
        </button>
      ))}
    </nav>
  )
}
