import { createContext, useContext, useState, useCallback } from 'react'
import { magasins } from '../data/magasins'
import { utilisateurs } from '../data/utilisateurs'
import { produits } from '../data/produits'
import { fournisseurs as fournisseursInitiaux, getFournisseurParCategorie } from '../data/fournisseurs'
import { stocks as stocksInitiaux } from '../data/stocks'
import { mouvementsInitiaux } from '../data/mouvements'
import { bonsCommandeInitiaux } from '../data/bonsCommande'
import { auditInitial } from '../data/audit'
import { dictionnaire } from '../i18n/dictionnaire'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [utilisateurActifId, setUtilisateurActifId] = useState('USR-DIR')
  const [magasinsListe, setMagasinsListe] = useState(magasins)
  const [utilisateursListe, setUtilisateursListe] = useState(utilisateurs)
  const [fournisseursListe, setFournisseursListe] = useState(fournisseursInitiaux)
  const [magasinConsulteId, setMagasinConsulteId] = useState('ALL')
  const [stocks, setStocks] = useState(stocksInitiaux)
  const [seuils, setSeuils] = useState(() =>
    Object.fromEntries(produits.map((p) => [p.sku, p.seuilCritique]))
  )
  const [mouvements, setMouvements] = useState(mouvementsInitiaux)
  const [bonsCommande, setBonsCommande] = useState(bonsCommandeInitiaux)
  const [notifications, setNotifications] = useState([])
  const [journalAudit, setJournalAudit] = useState(auditInitial)
  const [langue, setLangue] = useState('fr')
  const [page, setPage] = useState('dashboard')

  const utilisateurActif = utilisateursListe.find((u) => u.id === utilisateurActifId)
  const role = utilisateurActif?.role || 'Magasinier'
  const estDirecteur = role === 'Directeur'
  const estFournisseur = role === 'Fournisseur'
  const fournisseurActif = estFournisseur
    ? fournisseursListe.find((f) => f.id === utilisateurActif?.fournisseurId)
    : null

  const magasinActifId = estDirecteur ? magasinConsulteId : utilisateurActif?.magasinId

  const t = useCallback((cle) => dictionnaire[langue]?.[cle] ?? dictionnaire.fr[cle] ?? cle, [langue])

  const naviguerVers = useCallback((cible) => setPage(cible), [])

  const pushNotification = useCallback((message, tone = 'info') => {
    const id = `${Date.now()}-${Math.random()}`
    setNotifications((prev) => [...prev, { id, message, tone }])
    setTimeout(() => setNotifications((prev) => prev.filter((n) => n.id !== id)), 5000)
  }, [])

  const logAction = useCallback((action, cible, details) => {
    setJournalAudit((prev) => [
      {
        id: `AUD-${1000 + Math.floor(Math.random() * 9000)}`,
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        utilisateur: utilisateurActif?.nom || 'Système',
        role: utilisateurActif?.role || 'Automatique',
        action, cible, details,
      },
      ...prev,
    ])
  }, [utilisateurActif])

  const getQuantite = useCallback(
    (magasinId, sku) => stocks.find((s) => s.magasinId === magasinId && s.sku === sku)?.quantite ?? 0,
    [stocks]
  )

  const modifierSeuil = useCallback((sku, valeur) => {
    setSeuils((prev) => ({ ...prev, [sku]: Number(valeur) }))
    logAction('Seuil modifié', produits.find((p) => p.sku === sku)?.nom || sku, `Nouveau seuil : ${valeur}`)
  }, [logAction])

  // ---- Magasins (CRUD) ----
  const ajouterMagasin = useCallback(
    ({ nom, quartier, responsable }) => {
      const id = `MAG-${quartier.slice(0, 3).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`
      const nouveau = { id, nom, quartier, responsable, type: 'Magasin de quartier', x: 15 + Math.random() * 70, y: 15 + Math.random() * 70 }
      setMagasinsListe((prev) => [...prev, nouveau])
      setStocks((prev) => [...prev, ...produits.map((p) => ({ magasinId: id, sku: p.sku, quantite: 0, derniereMaj: 'Nouveau magasin' }))])
      const magasinierId = `USR-${quartier.slice(0, 3).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`
      setUtilisateursListe((prev) => [...prev, { id: magasinierId, nom: responsable, role: 'Magasinier', magasinId: id, poste: 'Magasinier', email: '', telephone: '' }])
      pushNotification(`Magasin « ${nom} » ajouté au réseau, avec ${responsable} comme magasinier.`, 'success')
      logAction('Magasin créé', nom, `Quartier ${quartier}, responsable ${responsable}`)
      return id
    },
    [pushNotification, logAction]
  )

  const modifierMagasin = useCallback(({ id, nom, quartier, responsable }) => {
    setMagasinsListe((prev) => prev.map((m) => (m.id === id ? { ...m, nom, quartier, responsable } : m)))
    pushNotification(`Magasin « ${nom} » mis à jour.`, 'success')
    logAction('Magasin modifié', nom, `Quartier ${quartier}, responsable ${responsable}`)
  }, [pushNotification, logAction])

  const supprimerMagasin = useCallback((id) => {
    const m = magasinsListe.find((mg) => mg.id === id)
    setMagasinsListe((prev) => prev.filter((mg) => mg.id !== id))
    setStocks((prev) => prev.filter((s) => s.magasinId !== id))
    pushNotification(`Magasin « ${m?.nom} » supprimé.`, 'info')
    logAction('Magasin supprimé', m?.nom || id, '')
  }, [magasinsListe, pushNotification, logAction])

  // ---- Magasiniers (CRUD) ----
  const ajouterMagasinier = useCallback(
    ({ nom, magasinId, poste, email, telephone }) => {
      const id = `USR-${magasinId.slice(4, 7)}${Math.floor(Math.random() * 90 + 10)}`
      setUtilisateursListe((prev) => [...prev, { id, nom, role: 'Magasinier', magasinId, poste: poste || 'Magasinier', email: email || '', telephone: telephone || '' }])
      pushNotification(`Compte magasinier créé pour ${nom}.`, 'success')
      logAction('Magasinier créé', nom, `Affecté à ${magasinId}`)
      return id
    },
    [pushNotification, logAction]
  )

  const modifierMagasinier = useCallback(({ id, nom, magasinId, poste, email, telephone }) => {
    setUtilisateursListe((prev) => prev.map((u) => (u.id === id ? { ...u, nom, magasinId, poste, email, telephone } : u)))
    pushNotification(`Compte de ${nom} mis à jour.`, 'success')
    logAction('Magasinier modifié', nom, `Affecté à ${magasinId}`)
  }, [pushNotification, logAction])

  const supprimerMagasinier = useCallback((id) => {
    const u = utilisateursListe.find((x) => x.id === id)
    setUtilisateursListe((prev) => prev.filter((x) => x.id !== id))
    pushNotification(`Compte de ${u?.nom} supprimé.`, 'info')
    logAction('Magasinier supprimé', u?.nom || id, '')
  }, [utilisateursListe, pushNotification, logAction])

  // ---- Fournisseurs (CRUD) ----
  const ajouterFournisseur = useCallback(({ nom, categorie, contact, ville }) => {
    const id = `FRN-${100 + Math.floor(Math.random() * 900)}`
    setFournisseursListe((prev) => [...prev, { id, nom, categorie, contact, ville }])
    const usrId = `USR-${id}`
    setUtilisateursListe((prev) => [...prev, { id: usrId, nom, role: 'Fournisseur', fournisseurId: id, poste: 'Compte fournisseur', email: '', telephone: contact }])
    pushNotification(`Fournisseur « ${nom} » ajouté, compte créé.`, 'success')
    logAction('Fournisseur créé', nom, `Catégorie ${categorie}`)
    return id
  }, [pushNotification, logAction])

  const modifierFournisseur = useCallback(({ id, nom, categorie, contact, ville }) => {
    setFournisseursListe((prev) => prev.map((f) => (f.id === id ? { ...f, nom, categorie, contact, ville } : f)))
    pushNotification(`Fournisseur « ${nom} » mis à jour.`, 'success')
    logAction('Fournisseur modifié', nom, `Catégorie ${categorie}`)
  }, [pushNotification, logAction])

  const supprimerFournisseur = useCallback((id) => {
    const f = fournisseursListe.find((x) => x.id === id)
    setFournisseursListe((prev) => prev.filter((x) => x.id !== id))
    setUtilisateursListe((prev) => prev.filter((u) => u.fournisseurId !== id))
    pushNotification(`Fournisseur « ${f?.nom} » supprimé.`, 'info')
    logAction('Fournisseur supprimé', f?.nom || id, '')
  }, [fournisseursListe, pushNotification, logAction])

  // ---- Profil utilisateur ----
  const modifierProfil = useCallback(({ id, nom, email, telephone }) => {
    setUtilisateursListe((prev) => prev.map((u) => (u.id === id ? { ...u, nom, email, telephone } : u)))
    pushNotification('Profil mis à jour.', 'success')
    logAction('Profil modifié', nom, '')
  }, [pushNotification, logAction])

  // ---- Bons de commande ----
  const verifierSeuilEtCommander = useCallback(
    (magasinId, sku, nouvelleQuantite) => {
      const seuil = seuils[sku]
      if (nouvelleQuantite > seuil) return
      const produit = produits.find((p) => p.sku === sku)
      const fournisseur = getFournisseurParCategorie(produit.categorie)
      if (!fournisseur) return
      const dejaEnCours = bonsCommande.some((bc) => bc.magasinId === magasinId && bc.sku === sku && bc.statut !== 'Reçu' && bc.statut !== 'Rejeté par le fournisseur')
      if (dejaEnCours) return
      const id = `BC-${5000 + Math.floor(Math.random() * 9000)}`
      setBonsCommande((prev) => [
        {
          id, sku, produitNom: produit.nom, magasinId,
          fournisseurId: fournisseur.id, fournisseurNom: fournisseur.nom,
          quantiteSuggeree: seuil * 3,
          statut: 'En attente de confirmation fournisseur',
          origine: "Seuil d'alerte atteint",
          dateEmission: new Date().toISOString().slice(0, 10),
        },
        ...prev,
      ])
      pushNotification(`Seuil atteint sur ${produit.nom} — bon de commande émis à ${fournisseur.nom}.`, 'info')
      logAction('Bon de commande émis', `${produit.nom} → ${fournisseur.nom}`, `Magasin ${magasinId}, seuil ${seuil}`)
    },
    [seuils, bonsCommande, pushNotification, logAction]
  )

  const creerMouvement = useCallback(
    ({ type, sku, magasinId, quantite, demandePar }) => {
      const produit = produits.find((p) => p.sku === sku)
      const id = `MVT-${3000 + Math.floor(Math.random() * 9000)}`
      const nouveau = {
        id, type, sku, produitNom: produit.nom, magasinId, quantite,
        statut: 'En attente de validation',
        demandePar: demandePar || utilisateurActif?.nom || 'Magasinier',
        validePar: null,
        dateCreation: new Date().toISOString().slice(0, 10),
        dateValidation: null,
        signatureDataUrl: null,
      }
      setMouvements((prev) => [nouveau, ...prev])
      pushNotification(`${id} créé, en attente de signature du directeur.`, 'info')
      logAction('Demande créée', `${id} — ${type} ${produit.nom}`, `Magasin ${magasinId}, ${quantite} unité(s)`)
      return id
    },
    [pushNotification, utilisateurActif, logAction]
  )

  const validerMouvement = useCallback(
    (mouvementId, nomSignataire, signatureDataUrl) => {
      const m = mouvements.find((mv) => mv.id === mouvementId)
      if (!m) return
      const delta = m.type === 'Approvisionnement' ? m.quantite : -m.quantite
      const stockActuel = stocks.find((s) => s.magasinId === m.magasinId && s.sku === m.sku)?.quantite ?? 0
      const nouvelleQte = Math.max(0, stockActuel + delta)

      setStocks((s) => s.map((row) => (row.magasinId === m.magasinId && row.sku === m.sku ? { ...row, quantite: nouvelleQte } : row)))
      setMouvements((prev) =>
        prev.map((mv) =>
          mv.id === mouvementId
            ? { ...mv, statut: 'Validé', validePar: nomSignataire, dateValidation: new Date().toISOString().slice(0, 10), signatureDataUrl }
            : mv
        )
      )
      if (m.type === 'Déstockage') verifierSeuilEtCommander(m.magasinId, m.sku, nouvelleQte)
      pushNotification(`${m.id} validé et signé par ${nomSignataire}.`, 'success')
      logAction('Signature — Validation', `${m.id} — ${m.type} ${m.produitNom}`, `Signé par ${nomSignataire}`)
    },
    [mouvements, stocks, pushNotification, verifierSeuilEtCommander, logAction]
  )

  const rejeterMouvement = useCallback(
    (mouvementId, nomSignataire) => {
      const m = mouvements.find((mv) => mv.id === mouvementId)
      setMouvements((prev) =>
        prev.map((mv) => (mv.id === mouvementId ? { ...mv, statut: 'Rejeté', validePar: nomSignataire, dateValidation: new Date().toISOString().slice(0, 10) } : mv))
      )
      pushNotification(`${mouvementId} rejeté par ${nomSignataire}.`, 'info')
      logAction('Signature — Rejet', `${mouvementId} — ${m?.type} ${m?.produitNom}`, `Rejeté par ${nomSignataire}`)
    },
    [pushNotification, logAction, mouvements]
  )

  // Le fournisseur confirme (ou non) qu'il peut honorer le bon de commande.
  const confirmerBonCommandeFournisseur = useCallback((bcId, accepte) => {
    const bc = bonsCommande.find((b) => b.id === bcId)
    setBonsCommande((prev) =>
      prev.map((b) => (b.id === bcId ? { ...b, statut: accepte ? 'Confirmé par le fournisseur' : 'Rejeté par le fournisseur' } : b))
    )
    pushNotification(
      accepte ? `${bcId} confirmé — approvisionnement en cours.` : `${bcId} décliné par le fournisseur.`,
      accepte ? 'success' : 'info'
    )
    logAction(
      accepte ? 'Bon de commande confirmé (fournisseur)' : 'Bon de commande refusé (fournisseur)',
      `${bcId} — ${bc?.produitNom}`,
      accepte ? 'Le fournisseur peut livrer.' : 'Le fournisseur ne peut pas livrer.'
    )
  }, [bonsCommande, pushNotification, logAction])

  // Le magasin (magasinier/directeur) confirme la réception physique.
  const confirmerReceptionBonCommande = useCallback((bcId) => {
    const bc = bonsCommande.find((b) => b.id === bcId)
    if (!bc || bc.statut !== 'Confirmé par le fournisseur') return
    setBonsCommande((prev) => prev.map((b) => (b.id === bcId ? { ...b, statut: 'Reçu' } : b)))
    setStocks((prev) =>
      prev.map((row) =>
        row.magasinId === bc.magasinId && row.sku === bc.sku ? { ...row, quantite: row.quantite + bc.quantiteSuggeree } : row
      )
    )
    pushNotification(`${bcId} réceptionné — stock mis à jour.`, 'success')
    logAction('Réception confirmée', `${bcId} — ${bc.produitNom}`, `${bc.quantiteSuggeree} unité(s) ajoutées au stock`)
  }, [bonsCommande, pushNotification, logAction])

  const value = {
    magasins: magasinsListe,
    utilisateurs: utilisateursListe,
    utilisateurActif,
    utilisateurActifId,
    setUtilisateurActifId,
    role,
    estDirecteur,
    estFournisseur,
    fournisseurActif,
    magasinActifId,
    magasinConsulteId,
    setMagasinConsulteId,
    stocks,
    getQuantite,
    seuils,
    modifierSeuil,
    ajouterMagasin,
    modifierMagasin,
    supprimerMagasin,
    ajouterMagasinier,
    modifierMagasinier,
    supprimerMagasinier,
    fournisseurs: fournisseursListe,
    ajouterFournisseur,
    modifierFournisseur,
    supprimerFournisseur,
    modifierProfil,
    mouvements,
    creerMouvement,
    validerMouvement,
    rejeterMouvement,
    bonsCommande,
    confirmerBonCommandeFournisseur,
    confirmerReceptionBonCommande,
    notifications,
    pushNotification,
    journalAudit,
    langue,
    setLangue,
    t,
    page,
    naviguerVers,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp doit être utilisé dans un AppProvider')
  return ctx
}
