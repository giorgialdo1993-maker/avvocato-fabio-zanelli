import React from 'react'

export default function App() {
  return (
    <div className="font-sans">
      <header className="p-6 bg-blue-900 text-white text-center text-2xl font-bold">
        Studio Legale Avv. Fabio Zanelli
      </header>

      <section className="p-8">
        <h2 className="text-xl font-semibold mb-4">Chi sono</h2>
        <p>Avvocato con specializzazione in diritto penale, con esperienza anche in ambito civile,
        diritto di famiglia, lavoro, amministrativo, tutela degli animali e societario.</p>
      </section>

      <section className="p-8 bg-gray-50">
        <h2 className="text-xl font-semibold mb-4">Aree di competenza</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>Diritto Penale</b> – Difesa tecnica in indagini e processi.</li>
          <li><b>Diritto Civile</b> – Contratti, risarcimenti, responsabilità civile.</li>
          <li><b>Diritto di Famiglia</b> – Separazioni, divorzi, affidamenti, successioni.</li>
          <li><b>Diritto del Lavoro</b> – Licenziamenti, contratti, mobbing.</li>
          <li><b>Diritto Amministrativo</b> – Ricorsi contro provvedimenti della P.A.</li>
          <li><b>Diritto degli Animali</b> – Tutela legale degli animali, responsabilità per maltrattamento.</li>
          <li><b>Diritto Societario</b> – Costituzione e gestione società, contenzioso societario.</li>
        </ul>
      </section>

      <section className="p-8">
        <h2 className="text-xl font-semibold mb-4">Recensioni</h2>
        <blockquote className="border-l-4 pl-4 italic">"Professionista serio e preparato, mi ha seguito con competenza." – Cliente</blockquote>
      </section>

      <section className="p-8 bg-gray-50">
        <h2 className="text-xl font-semibold mb-4">Contatti</h2>
        <p>Email: info@studiolegalefabiozanelli.it</p>
        <p>Telefono: +39 0187 000000</p>
      </section>

      <footer className="p-4 bg-gray-200 text-center text-sm">
        © 2025 Studio Legale Avv. Fabio Zanelli – Tutti i diritti riservati
      </footer>
    </div>
  )
}