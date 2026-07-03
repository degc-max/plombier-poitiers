import { config } from "../config";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">

      {/* HERO */}
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">
          Fuite d’eau ou canalisation bouchée à Poitiers ?
          Intervention en moins de 30 minutes 24h/24
        </h1>

        <p className="text-lg">
          Un plombier local intervient immédiatement chez vous pour stopper la fuite,
          déboucher vos canalisations et éviter les dégâts.
        </p>

        <ul className="text-sm">
          <li>✔️ Disponible 24h/24 – 7j/7</li>
          <li>✔️ Intervention rapide à Poitiers et alentours</li>
          <li>✔️ Devis gratuit avant intervention</li>
        </ul>

        <a className="bg-gray-400 text-white px-6 py-4 rounded-xl text-lg font-semibold cursor-not-allowed">
          Numéro bientôt disponible
        </a>
      </section>


      {/* BARRE DE CONFIANCE */}
      <section className="bg-white py-6 border-b text-center text-sm md:text-base">
        <p className="font-medium">
          ⭐ Noté 4.9/5 sur Google • +200 interventions • Disponible 24h/24
        </p>
      </section>

      {/* AVIS CLIENTS */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">Ils nous font confiance</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 border rounded-xl">
            ⭐⭐⭐⭐⭐
            <p className="mt-4">
              Intervention ultra rapide, fuite réparée en 20 minutes. Je recommande !
            </p>
            <p className="mt-2 font-semibold">– Marie L.</p>
          </div>

          <div className="p-6 border rounded-xl">
            ⭐⭐⭐⭐⭐
            <p className="mt-4">
              Disponible même le dimanche, très pro et prix correct.
            </p>
            <p className="mt-2 font-semibold">– Julien R.</p>
          </div>

          <div className="p-6 border rounded-xl">
            ⭐⭐⭐⭐⭐
            <p className="mt-4">
              Chauffe-eau réparé rapidement, service impeccable.
            </p>
            <p className="mt-2 font-semibold">– Sophie D.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 px-4 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Nos services</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-xl shadow">
            🚰 Dépannage fuite d’eau
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            🚽 Débouchage canalisation
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            🔥 Réparation chauffe-eau
          </div>
        </div>
      </section>

      <div className="mt-10 text-center text-sm text-gray-600">
        ✔ Artisan local
        ✔ Intervention rapide
        ✔ Devis gratuit
        ✔ Garantie satisfaction
      </div>

      {/* URGENCE */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Intervention en moins de 30 minutes
        </h2>

        <p className="max-w-2xl mx-auto mb-8">
          Nos plombiers sont disponibles immédiatement sur Poitiers et ses alentours.
          Nous garantissons une intervention rapide, même en soirée et week-end.
        </p>

        <a
          className="bg-gray-400 text-white px-6 py-4 rounded-xl text-lg font-semibold cursor-not-allowed"
        >
          Numéro bientôt disponible
        </a>
        
        <h2>Besoin d’un plombier en urgence ?</h2>

        <p>Nous intervenons immédiatement à Poitiers et ses alentours.</p>

        <a className="bg-blue-600 text-white px-6 py-4 rounded-xl text-lg font-semibold">
            Demander un devis gratuit
        </a>
        
      </section>



      {/* SEO LOCAL */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">
          Plombier à Poitiers et alentours
        </h2>

        <p className="mb-4">
          Notre entreprise de plomberie intervient à Poitiers, mais aussi à
          Chasseneuil-du-Poitou, Buxerolles, Migné-Auxances et Biard.
        </p>

        <p className="mb-4">
          Que ce soit pour une urgence plomberie, un débouchage ou une réparation
          de chauffe-eau, nous garantissons une intervention rapide et efficace.
        </p>

        <p>
          Faites appel à un plombier professionnel à Poitiers disponible 24h/24
          et 7j/7 pour tous vos besoins.
        </p>
      </section>


      {/* GOOGLE MAP */}
      <section className="py-16 px-4 text-center bg-gray-100">
        <h2 className="text-3xl font-bold mb-6">
          Zone d’intervention
        </h2>

        <p className="mb-8">
          Nous intervenons rapidement à Poitiers et dans toute son agglomération.
        </p>

        <div className="max-w-4xl mx-auto">
          <iframe
            src="https://www.google.com/maps?q=Poitiers&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </main>
  );
}