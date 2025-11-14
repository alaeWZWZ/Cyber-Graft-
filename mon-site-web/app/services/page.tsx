import Link from 'next/link';

export default function Services() {
  const services = [
    {
      title: 'Développement Web',
      description: 'Création de sites web et applications web sur mesure, performants et évolutifs.',
      features: [
        'Sites vitrine et corporate',
        'Applications web complexes',
        'Progressive Web Apps (PWA)',
        'API et services backend',
      ],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'E-commerce',
      description: 'Solutions e-commerce complètes pour vendre vos produits en ligne efficacement.',
      features: [
        'Boutiques en ligne personnalisées',
        'Intégration de paiement sécurisé',
        'Gestion de catalogue produits',
        'Optimisation des conversions',
      ],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Design UI/UX',
      description: 'Conception d\'interfaces utilisateur intuitives et expériences utilisateur mémorables.',
      features: [
        'Recherche utilisateur',
        'Wireframing et prototypage',
        'Design d\'interface moderne',
        'Tests d\'utilisabilité',
      ],
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Applications Mobile',
      description: 'Développement d\'applications mobiles natives et cross-platform.',
      features: [
        'Applications iOS et Android',
        'React Native / Flutter',
        'Design mobile-first',
        'Intégration API',
      ],
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'SEO & Marketing Digital',
      description: 'Stratégies digitales pour améliorer votre visibilité et attirer plus de clients.',
      features: [
        'Optimisation SEO',
        'Marketing de contenu',
        'Publicité en ligne',
        'Analytics et reporting',
      ],
      gradient: 'from-orange-500 to-red-500',
    },
    {
      title: 'Maintenance & Support',
      description: 'Support technique continu et maintenance pour garantir la performance de votre site.',
      features: [
        'Mises à jour régulières',
        'Monitoring 24/7',
        'Corrections de bugs',
        'Support technique dédié',
      ],
      gradient: 'from-indigo-500 to-purple-500',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Nos Services
            </h1>
            <p className="text-xl text-gray-700">
              Des solutions digitales complètes pour propulser votre entreprise vers le succès
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
              >
                <div className={`h-2 bg-gradient-to-r ${service.gradient}`}></div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="/contact"
                    className={`inline-block px-6 py-3 bg-gradient-to-r ${service.gradient} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform group-hover:scale-105`}
                  >
                    En savoir plus
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Notre Processus</h2>
            <p className="text-xl text-gray-600">Une méthodologie éprouvée pour garantir votre succès</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                { step: '01', title: 'Découverte', desc: 'Nous analysons vos besoins et objectifs pour définir la meilleure stratégie.' },
                { step: '02', title: 'Planification', desc: 'Création d\'un plan détaillé avec timeline et jalons clairs.' },
                { step: '03', title: 'Design', desc: 'Conception de maquettes et prototypes pour validation.' },
                { step: '04', title: 'Développement', desc: 'Développement itératif avec revues régulières.' },
                { step: '05', title: 'Tests', desc: 'Tests rigoureux pour garantir qualité et performance.' },
                { step: '06', title: 'Lancement', desc: 'Déploiement et accompagnement pour un lancement réussi.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-6 group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Prêt à Démarrer Votre Projet ?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discutons de vos besoins et créons ensemble quelque chose d'exceptionnel
          </p>
          <Link 
            href="/contact" 
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Demander un Devis Gratuit
          </Link>
        </div>
      </section>
    </div>
  );
}
