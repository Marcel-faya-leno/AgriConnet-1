"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Sprout,
  TrendingUp,
  BookOpen,
  ShoppingCart,
  CreditCard,
  Bot,
  Zap,
  Users,
  Award,
  Star,
  Crown,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const carouselSlides = [
    {
      title: "IA AgriBot Avancée",
      description: "Conseils personnalisés 24h/24 avec intelligence artificielle",
      image: "/ai-chatbot-helping-farmer-with-crops.png",
      color: "from-green-500 to-green-600",
    },
    {
      title: "Analyse Sol Instantanée",
      description: "Photographiez votre sol et obtenez une analyse complète en temps réel",
      image: "/farmer-analyzing-soil-with-smartphone-ai-technolog.png",
      color: "from-orange-500 to-orange-600",
    },
    {
      title: "Marketplace Intelligente",
      description: "Vendez directement aux consommateurs avec des prix optimisés par IA",
      image: "/digital-marketplace-for-agricultural-products.png",
      color: "from-green-600 to-orange-500",
    },
    {
      title: "Microcrédit Rapide",
      description: "Financement approuvé en 24h grâce à notre système d'évaluation IA",
      image: "/farmer-receiving-mobile-money-payment.png",
      color: "from-orange-600 to-red-500",
    },
    {
      // title: "Microcrédit Rapide",
      // description: "Financement approuvé en 24h grâce à notre système d'évaluation IA",
      image: "/farmer-receiving-mobile-money-payment.png",
      color: "from-orange-600 to-red-500",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [carouselSlides.length])

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-orange-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* Navigation Bar */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-green-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Image src="/logo.png" alt="AgriConnect" width={40} height={40} className="drop-shadow-sm" />
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-orange-500 bg-clip-text text-transparent">
                AgriConnect
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Fonctionnalités
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Tarifs
              </a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Contact
              </a>
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white bg-transparent"
                  onClick={() => router.push("/login")}
                >
                  Connexion
                </Button>
                <Button
                  className="bg-gradient-to-r from-green-600 to-orange-500 hover:from-green-700 hover:to-orange-600 text-white"
                  onClick={() => router.push("/register")}
                >
                  S'inscrire
                </Button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-green-100">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors font-medium px-2">
                  Fonctionnalités
                </a>
                <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors font-medium px-2">
                  Tarifs
                </a>
                <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium px-2">
                  Contact
                </a>
                <div className="flex flex-col space-y-2 px-2 pt-2">
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white w-full bg-transparent"
                    onClick={() => router.push("/login")}
                  >
                    Connexion
                  </Button>
                  <Button
                    className="bg-gradient-to-r from-green-600 to-orange-500 hover:from-green-700 hover:to-orange-600 text-white w-full"
                    onClick={() => router.push("/register")}
                  >
                    S'inscrire
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8 mb-20">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-600 to-orange-500 bg-clip-text text-transparent">
            AgriConnect
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            La plateforme révolutionnaire qui transforme l'agriculture africaine avec l'IA, 
            le microcrédit et une
            marketplace intelligente.
          </p>

          <div className="relative max-w-6xl mx-auto mt-12">
            <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              {carouselSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    index === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
                  }`}
                >
                  <div
                    className={`h-full bg-gradient-to-r ${slide.color} flex items-center justify-between p-8 md:p-12`}
                  >
                    <div className="flex-1 text-left text-white space-y-6">
                      <h3 className="text-3xl md:text-5xl font-bold leading-tight">{slide.title}</h3>
                      <p className="text-lg md:text-xl text-white/90 max-w-lg leading-relaxed">{slide.description}</p>
                      <Button
                        size="lg"
                        className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white hover:text-gray-800 transition-all duration-300"
                        onClick={() => router.push("/register")}
                      >
                        Découvrir maintenant
                      </Button>
                    </div>
                    <div className="hidden md:block flex-1">
                      <Image
                        src={slide.image || "/placeholder.svg"}
                        alt={slide.title}
                        width={600}
                        height={400}
                        className="rounded-2xl shadow-xl"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Carousel Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
              {carouselSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => router.push("/login")}
            >
              <Zap className="mr-2 h-5 w-5" />
              Commencer maintenant
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-8 py-4 text-lg rounded-xl transition-all duration-300 bg-transparent"
              onClick={() => router.push("/register")}
            >
              <Users className="mr-2 h-5 w-5" />
              Rejoindre la communauté
            </Button>
          </div>
        </div>

        {/* Premium Pricing Section */}
        <div
          id="pricing"
          className="mb-20 p-8 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl shadow-2xl"
        >
          <div className="text-center text-white mb-8">
            <Crown className="h-16 w-16 mx-auto mb-4 text-yellow-200" />
            <h2 className="text-4xl font-bold mb-4">AgriConnect Premium</h2>
            <p className="text-xl text-yellow-100 mb-6">Débloquez tout le potentiel de votre agriculture</p>
            <div className="text-6xl font-bold mb-2">10,000 FG</div>
            <div className="text-xl text-yellow-100">par mois</div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Star className="h-6 w-6 mr-2 text-yellow-200" />
                Fonctionnalités Premium
              </h3>
              <ul className="space-y-3 text-white">
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-yellow-200 mr-3" />
                  IA AgriBot avancée illimitée
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-yellow-200 mr-3" />
                  Analyse de sol IA premium
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-yellow-200 mr-3" />
                  Accès complet au marché
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-yellow-200 mr-3" />
                  Publications produits illimitées
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-yellow-200 mr-3" />
                  Prédictions marché IA
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-yellow-200 mr-3" />
                  Support prioritaire 24/7
                </li>
              </ul>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-4">Gratuit vs Premium</h3>
              <div className="space-y-4 text-white">
                <div className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>Publications produits</span>
                  <div className="text-right">
                    <div className="text-sm text-yellow-200">Gratuit: 2 max</div>
                    <div className="font-bold">Premium: Illimité</div>
                  </div>
                </div>
                <div className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>IA AgriBot</span>
                  <div className="text-right">
                    <div className="text-sm text-yellow-200">Gratuit: Limité</div>
                    <div className="font-bold">Premium: Illimité</div>
                  </div>
                </div>
                <div className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>Accès marché</span>
                  <div className="text-right">
                    <div className="text-sm text-yellow-200">Gratuit: Consultation</div>
                    <div className="font-bold">Premium: Complet</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Commission ventes</span>
                  <div className="text-right">
                    <div className="text-sm text-yellow-200">Gratuit: 5%</div>
                    <div className="font-bold">Premium: 3%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg">
            <div className="text-4xl font-bold text-green-600 mb-2">10,000+</div>
            <div className="text-gray-600">Agriculteurs connectés</div>
          </div>
          <div className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg">
            <div className="text-4xl font-bold text-orange-500 mb-2">50M+</div>
            <div className="text-gray-600">FG de crédits accordés</div>
          </div>
          <div className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg">
            <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-gray-600">Taux de satisfaction</div>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl text-gray-800">Microcrédit Intelligent</CardTitle>
              <CardDescription className="text-gray-600">
                Financement rapide avec IA d'évaluation des risques
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Approbation en 24h
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Taux préférentiels dès 5%
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Remboursement flexible
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl text-gray-800">Marketplace Premium</CardTitle>
              <CardDescription className="text-gray-600">
                Vendez directement aux consommateurs et grossistes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Commission réduite Premium
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Paiement Orange Money
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Livraison organisée
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl text-gray-800">AgriBot IA</CardTitle>
              <CardDescription className="text-gray-600">
                Assistant IA pour conseils agricoles personnalisés
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Conseils 24h/24
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Diagnostic maladies
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Optimisation des rendements
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl text-gray-800">Analyse Sol IA</CardTitle>
              <CardDescription className="text-gray-600">
                Analysez votre sol en photographiant simplement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Résultats instantanés
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Recommandations précises
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Historique complet
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl text-gray-800">Données Marché Live</CardTitle>
              <CardDescription className="text-gray-600">Prix en temps réel et prédictions IA</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Mise à jour temps réel
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Prédictions IA
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-2" />
                  Alertes personnalisées
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl text-gray-800">Formation Premium</CardTitle>
              <CardDescription className="text-gray-600">Guides d'experts et formations certifiantes</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Contenu expert
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Certificats reconnus
                </li>
                <li className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  Suivi personnalisé
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20 p-12 bg-gradient-to-r from-green-600 to-orange-500 rounded-3xl shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Prêt à révolutionner 
            votre agriculture ?</h2>
          <p className="text-xl text-green-50 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers d'agriculteurs qui ont déjà transformé leur activité avec AgriConnect
          </p>
          <Button
            size="lg"
            className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => router.push("/register")}
          >
            <Zap className="mr-2 h-5 w-5" />
            Commencer gratuitement
          </Button>
        </div>
      </div>

      {/* Contact Section */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Image src="/logo.png" alt="AgriConnect" width={40} height={40} />
                <span className="text-2xl font-bold text-white">AgriConnect</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Révolutionnons ensemble l'agriculture africaine avec l'intelligence artificielle et l'innovation
                technologique.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Twitter className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Contactez-nous</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">+224 611 331 467/627 753 890 </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">agriconnetleno1@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">Conakry, Guinée</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Liens rapides</h3>
              <div className="space-y-2">
                <a href="#features" className="block text-gray-300 hover:
                text-green-400 transition-colors">
                  Fonctionnalités
                </a>
                <a href="#pricing" className="block text-gray-300 hover:text-green-400 transition-colors">
                  Tarifs
                </a>
                <a href="/login" className="block text-gray-300 hover:text-green-400 transition-colors">
                  Connexion
                </a>
                <a href="/register" className="block text-gray-300 hover:text-green-400 transition-colors">
                  S'inscrire
                </a>
              </div>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Support</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">
                  Centre d'aide
                </a>
                <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">
                  FAQ
                </a>
                <a href="terms" className="block text-gray-300 hover:text-green-400 transition-colors">
                  Conditions d'utilisation
                </a>
                <a href="terms" className="block text-gray-300 hover:text-green-400 transition-colors">
                  Politique de confidentialité
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 AgriConnect. Tous droits réservés. Développé avec ❤️ pour l'agriculture africaine.
            </p>
          </div>
        </div>
      </footer>

      {/* Essential Scripts */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // WebSocket connection for real-time features
            if (typeof window !== 'undefined') {
              window.initializeAgriConnect = function() {
                // Initialize Socket.IO for real-time market data
                if (window.io) {
                  const socket = window.io();
                  socket.on('marketUpdate', (data) => {
                    console.log('[AgriConnect] Market data updated:', data);
                  });
                  socket.on('notification', (data) => {
                    console.log('[AgriConnect] New notification:', data);
                  });
                }
                
                // Initialize service worker for PWA
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.register('/sw.js')
                    .then(registration => console.log('[AgriConnect] SW registered'))
                    .catch(error => console.log('[AgriConnect] SW registration failed'));
                }
                
                // Initialize geolocation for location-based features
                if (navigator.geolocation) {
                  navigator.geolocation.getCurrentPosition(
                    position => {
                      localStorage.setItem('userLocation', JSON.stringify({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                      }));
                    },
                    error => console.log('[AgriConnect] Geolocation error:', error)
                  );
                }
              };
              
              // Auto-initialize when DOM is ready
              if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', window.initializeAgriConnect);
              } else {
                window.initializeAgriConnect();
              }
            }
          `,
        }}
      />
    </div>
  )
}
