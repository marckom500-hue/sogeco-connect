export default function BonCommandePDF({ bc, magasin }) {
  if (!bc) return null
  return (
    <div id="zone-impression-bc" className="print-area p-10 text-black" style={{ width: '210mm' }}>
      <div className="mb-8 flex items-center justify-between border-b-2 border-black pb-4">
        <div>
          <div className="text-2xl font-bold">SOGECO Connect</div>
          <div className="text-sm">Société Générale de Commercialisation — Bafoussam</div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold">BON DE COMMANDE</div>
          <div className="font-mono text-sm">{bc?.id}</div>
        </div>
      </div>

      <table className="w-full border-collapse text-sm">
        <tbody>
          <tr><td className="w-48 border border-black/30 bg-black/5 p-2 font-semibold">Produit</td><td className="border border-black/30 p-2">{bc?.produitNom}</td></tr>
          <tr><td className="border border-black/30 bg-black/5 p-2 font-semibold">Magasin destinataire</td><td className="border border-black/30 p-2">{magasin?.nom} ({magasin?.quartier})</td></tr>
          <tr><td className="border border-black/30 bg-black/5 p-2 font-semibold">Fournisseur</td><td className="border border-black/30 p-2">{bc?.fournisseurNom}</td></tr>
          <tr><td className="border border-black/30 bg-black/5 p-2 font-semibold">Quantité suggérée</td><td className="border border-black/30 p-2">{bc?.quantiteSuggeree} unité(s)</td></tr>
          <tr><td className="border border-black/30 bg-black/5 p-2 font-semibold">Origine</td><td className="border border-black/30 p-2">{bc?.origine}</td></tr>
          <tr><td className="border border-black/30 bg-black/5 p-2 font-semibold">Date d'émission</td><td className="border border-black/30 p-2">{bc?.dateEmission}</td></tr>
          <tr><td className="border border-black/30 bg-black/5 p-2 font-semibold">Statut</td><td className="border border-black/30 p-2">{bc?.statut}</td></tr>
        </tbody>
      </table>

      <p className="mt-10 text-xs text-black/60">Document généré automatiquement par SOGECO Connect — prototype de démonstration.</p>
    </div>
  )
}
