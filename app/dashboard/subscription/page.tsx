"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown, Star, TrendingUp, Bot, Sprout } from "lucide-react"
import { apiService } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function SubscriptionPage() {
  const [subscriptionStatus, setSubscriptionStatus] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [subscribing, setSubscribing] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchSubscriptionStatus()
  }, [])

  const fetchSubscriptionStatus = async () => {
    try {
      const response = await apiService.getSubscriptionStatus()
      setSubscriptionStatus(response.data)
    } catch (error) {
      console.error("Erreur lors de la récupération du statut d'abonnement:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubscribeToPremium = async () => {
    setSubscribing(true)
    try {
      const subscriptionData = {
        plan: "premium",
        amount: 10000,
        currency: "GNF",
        paymentMethod: "orange_money",
      }

      const response = await apiService.subscribeToPremium(subscriptionData)

      if (response.success) {
        toast({
          title: "Abonnement Premium activé !",
          description: "Vous avez maintenant accès à toutes les fonctionnalités premium.",
        })
        fetchSubscriptionStatus()
      }
    } catch (error: any) {
      toast({
        title: "Erreur d'abonnement",
        description: error.message || "Une erreur est survenue lors de l'abonnement.",
        variant: "destructive",
      })
    } finally {
      setSubscribing(false)
    }
  }

  const handleCancelSubscription = async () => {
    try {
      const response = await apiService.cancelPremiumSubscription()
      if (response.success) {
        toast({
          title: "Abonnement annulé",
          description: "Votre abonnement Premium a été annulé.",
        })
        fetchSubscriptionStatus()
      }
    } catch (error: any) {
      toast({
        title: "Erreur d'annulation",
        description: error.message || "Une erreur est survenue lors de l'annulation.",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  const isPremium = subscriptionStatus?.isPremium || false

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-orange-500 bg-clip-text text-transparent">
          AgriConnect Premium
        </h1>
        <p className="text-xl text-gray-600">Débloquez tout le potentiel de votre agriculture</p>
      </div>

      {/* Current Status */}
      <Card className="border-2 border-dashed border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isPremium ? (
              <>
                <Crown className="h-6 w-6 text-yellow-500" />
                Statut Premium Actif
              </>
            ) : (
              <>
                <Star className="h-6 w-6 text-gray-400" />
                Compte Gratuit
              </>
            )}
          </CardTitle>
          <CardDescription>
            {isPremium
              ? `Votre abonnement Premium expire le ${new Date(subscriptionStatus.expiresAt).toLocaleDateString()}`
              : "Passez au Premium pour débloquer toutes les fonctionnalités"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Badge variant={isPremium ? "default" : "secondary"} className="text-lg px-4 py-2">
              {isPremium ? "Premium" : "Gratuit"}
            </Badge>
            {isPremium ? (
              <Button variant="outline" onClick={handleCancelSubscription}>
                Annuler l'abonnement
              </Button>
            ) : (
              <Button
                onClick={handleSubscribeToPremium}
                disabled={subscribing}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
              >
                {subscribing ? "Activation..." : "Passer au Premium"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Pricing Card */}
      {!isPremium && (
        <Card className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white border-0">
          <CardHeader className="text-center">
            <Crown className="h-16 w-16 mx-auto mb-4 text-yellow-200" />
            <CardTitle className="text-3xl font-bold">Premium</CardTitle>
            <div className="text-5xl font-bold my-4">10,000 FG</div>
            <CardDescription className="text-yellow-100 text-lg">par mois</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleSubscribeToPremium}
              disabled={subscribing}
              className="w-full bg-white text-orange-600 hover:bg-gray-100 font-bold py-3 text-lg"
            >
              {subscribing ? "Activation en cours..." : "S'abonner maintenant"}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Features Comparison */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-6 w-6 text-gray-400" />
              Compte Gratuit
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Publications produits</span>
              <Badge variant="secondary">2 maximum</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>IA AgriBot</span>
              <Badge variant="secondary">Limité</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Accès marché</span>
              <Badge variant="secondary">Consultation</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Commission ventes</span>
              <Badge variant="secondary">5%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Analyse sol IA</span>
              <Badge variant="secondary">Basique</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-6 w-6 text-yellow-500" />
              Premium
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Publications produits</span>
              <Badge className="bg-green-500">Illimité</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>IA AgriBot</span>
              <Badge className="bg-green-500">Illimité</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Accès marché</span>
              <Badge className="bg-green-500">Complet</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Commission ventes</span>
              <Badge className="bg-green-500">3%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Analyse sol IA</span>
              <Badge className="bg-green-500">Premium</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Premium Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="text-center">
          <CardHeader>
            <Bot className="h-12 w-12 mx-auto text-green-600" />
            <CardTitle>IA Avancée</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Accès illimité à AgriBot avec conseils personnalisés et diagnostic avancé</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <TrendingUp className="h-12 w-12 mx-auto text-orange-600" />
            <CardTitle>Prédictions Marché</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Prédictions IA des prix et tendances du marché pour optimiser vos ventes</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Sprout className="h-12 w-12 mx-auto text-green-600" />
            <CardTitle>Analyse Sol Premium</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Analyse détaillée avec recommandations personnalisées et suivi historique</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
