export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Conditions d'Utilisation - AgriConnect</h1>

        <div className="prose prose-lg max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptation des Conditions</h2>
            <p>
              En utilisant AgriConnect, vous acceptez ces conditions d'utilisation. 
              Si vous n'acceptez pas ces
              conditions, veuillez ne pas utiliser notre plateforme.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Description du Service</h2>
            <p>
              AgriConnect est une plateforme agricole qui offre des services de microcrédit, 
              marketplace, analyse de sol
              IA, guides agricoles et conseils via AgriBot.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Abonnement Premium</h2>
            <p>
              L'abonnement Premium coûte 10,000 FG par mois et donne accès aux 
              fonctionnalités avancées d'IA,
              publication illimitée de produits et accès complet au marché.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Commissions</h2>
            <p>
              AgriConnect prélève une commission de 5% sur chaque transaction pour les utilisateurs 
              gratuits et 3% pour
              les utilisateurs Premium.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Responsabilités de l'Utilisateur</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fournir des informations exactes et à jour</li>
              <li>Respecter les autres utilisateurs</li>
              <li>Ne pas publier de contenu inapproprié</li>
              <li>Respecter les lois locales</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Contact</h2>
            <p>Pour toute question concernant ces conditions, contactez-nous à support@agriconnect.com</p>
          </section>
        </div>
      </div>
    </div>
  )
}
