export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Politique de Confidentialité - AgriConnect</h1>

        <div className="prose prose-lg max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Collecte des Données</h2>
            <p>
              Nous collectons les informations que vous nous fournissez lors de l'inscription : nom,
               prénom, email, et
              informations de profil.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Utilisation des Données</h2>
            <p>Vos données sont utilisées pour :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fournir nos services</li>
              <li>Améliorer l'expérience utilisateur</li>
              <li>Communiquer avec vous</li>
              <li>Assurer la sécurité de la plateforme</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Protection des Données</h2>
            <p>
              Nous utilisons des mesures de sécurité appropriées pour protéger vos informations 
              personnelles contre
              l'accès non autorisé.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Partage des Données</h2>
            <p>
              Nous ne vendons pas vos données personnelles. Nous pouvons partager des informations 
              anonymisées à des
              fins statistiques.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Vos Droits</h2>
            <p>
              Vous avez le droit d'accéder, modifier ou supprimer vos données personnelles. 
              Contactez-nous pour exercer
              ces droits.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Contact</h2>
            <p>Pour toute question sur cette politique, contactez-nous à agriconnetleno1@gmail.com</p>
          </section>
        </div>
      </div>
    </div>
  )
}
