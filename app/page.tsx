import { config } from "../config";
import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">


      {/* HEADER */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

          <div className="font-bold text-lg">
            Plombier Poitiers
          </div>

          <div className="space-x-6 text-sm">

            <a href="#services" className="hover:text-blue-600">
              Services
            </a>

            <a href="#contact" className="hover:text-blue-600">
              Contact
            </a>

            <a href="/contact">Contact</a>

          </div>

        </div>
      </header>


      {/* HERO */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-600 text-white py-20 px-6">

        <div className="max-w-5xl mx-auto space-y-6">

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Fuite d’eau ou canalisation bouchée à Poitiers ?
            <br />
            <span className="text-yellow-300">
              Intervention en moins de 30 minutes
            </span>
          </h1>

          <p className="text-lg md:text-xl text-blue-100">
            Un plombier local intervient immédiatement pour éviter les dégâts et sécuriser votre logement.
          </p>

          <ul className="space-y-1 text-sm md:text-base">
            <li>✔️ Disponible 24h/24 – 7j/7</li>
            <li>✔️ Intervention rapide à Poitiers</li>
            <li>✔️ Devis gratuit</li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 pt-4" >

            <a className="bg-gray-400 text-white px-6 py-4 rounded-xl text-lg font-semibold cursor-not-allowed" >
              Numéro bientôt disponible
            </a>

            <a className="bg-white text-blue-700 px-6 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition">
              Demander un devis
            </a>

            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

              <div>
                {/* ton texte */}
              </div>

              <Image
                src="/images/plombier.jpg"
                alt="Plombier"
                width={500}
                height={400}
                className="rounded-xl shadow-lg hover:scale-105 transition duration-300"
              />

            </div>

          </div>
        </div>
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
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            ⭐⭐⭐⭐⭐
            <p className="mt-4">
              Intervention ultra rapide, fuite réparée en 20 minutes. Je recommande !
            </p>
            <p className="mt-2 font-semibold">– Marie L.</p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            ⭐⭐⭐⭐⭐
            <p className="mt-4">
              Disponible même le dimanche, très pro et prix correct.
            </p>
            <p className="mt-2 font-semibold">– Julien R.</p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            ⭐⭐⭐⭐⭐
            <p className="mt-4">
              Chauffe-eau réparé rapidement, service impeccable.
            </p>
            <p className="mt-2 font-semibold">– Sophie D.</p>
          </div>
          <section className="py-5 px-6"></section>
          <div className="max-w-5xl mx-auto"></div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 px-4 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Nos services</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            🚰 Dépannage fuite d’eau
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            🚽 Débouchage canalisation
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            🔥 Réparation chauffe-eau
          </div>
        </div>
      </section>

      <div className="mt-10 text-center text-sm text-gray-600">
        ✔ Artisan local
        ✔ Intervention rapide
        ✔ Devis gratuit
        ✔ Garantie satisfaction
        <section className="py-5 px-6"></section>
        <div className="max-w-5xl mx-auto"></div>
      </div>

      {/* URGENCE */}
      <section className="py-20 px-6 text-center bg-blue-50">

        <div className="max-w-3xl mx-auto space-y-6">

          <h2 className="text-3xl font-bold">
            Intervention en moins de 30 minutes
          </h2>

          <p className="text-lg">
            Nos plombiers interviennent immédiatement à Poitiers et alentours,
            même le soir et le week-end.
          </p>

          {/* BOUTONS */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">

            <a
              className="bg-gray-400 text-white px-6 py-4 rounded-xl text-lg font-semibold cursor-not-allowed"
            >
              Numéro bientôt disponible
            </a>

            <a
              className="bg-blue-600 text-white px-6 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 hover:scale-105 transition duration-300"
            >
              Demander un devis gratuit
            </a>

          </div>

        </div>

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
      <section className="py-16 px-4 text-center bg-gray-100" >
        <h2 className="text-3xl font-bold mb-6" >
          Zone d’intervention
        </h2>

        <p className="mb-8" >
          Nous intervenons rapidement à Poitiers et dans toute son agglomération.
        </p>

        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300">
          <iframe
            src="https://www.google.com/maps?q=Poitiers&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-gray-500 border-t mt-10">
        <div className="space-x-6">
          <a href="/mentions-legales" className="hover:underline">
            Mentions légales
          </a>

          <a href="/contact" className="hover:underline">
            Contact
          </a>
        </div>
      </footer>



      <a
        href="tel:test"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-4 rounded-full shadow-lg hover:scale-110 transition"
      >
        📞
      </a>

    </main>



  );
}