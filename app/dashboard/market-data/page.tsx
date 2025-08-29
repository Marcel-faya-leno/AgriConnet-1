"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Chart } from "@/components/ui/chart"
import { TrendingUp, TrendingDown, AlertCircle, RefreshCw } from "lucide-react"

interface MarketPrice {
  id: string
  product: string
  currentPrice: number
  previousPrice: number
  change: number
  changePercent: number
  unit: string
  market: string
  lastUpdated: Date
}

export default function MarketDataPage() {
  const [prices, setPrices] = useState<MarketPrice[]>([
    {
      id: "1",
      product: "Cacao",
      currentPrice: 2500,
      previousPrice: 2300,
      change: 200,
      changePercent: 8.7,
      unit: "FCFA/kg",
      market: "Abidjan",
      lastUpdated: new Date(),
    },
    {
      id: "2",
      product: "Igname",
      currentPrice: 1200,
      previousPrice: 1150,
      change: 50,
      changePercent: 4.3,
      unit: "FCFA/kg",
      market: "Yamoussoukro",
      lastUpdated: new Date(),
    },
    {
      id: "3",
      product: "Maïs",
      currentPrice: 800,
      previousPrice: 850,
      change: -50,
      changePercent: -5.9,
      unit: "FCFA/kg",
      market: "Bouaké",
      lastUpdated: new Date(),
    },
    {
      id: "4",
      product: "Café",
      currentPrice: 3200,
      previousPrice: 3100,
      change: 100,
      changePercent: 3.2,
      unit: "FCFA/kg",
      market: "Man",
      lastUpdated: new Date(),
    },
  ])

  const [isLoading, setIsLoading] = useState(false)

  // Sample chart data
  const chartData = [
    { name: "Jan", cacao: 2200, igname: 1100, mais: 750, cafe: 3000 },
    { name: "Fév", cacao: 2300, igname: 1120, mais: 780, cafe: 3050 },
    { name: "Mar", cacao: 2250, igname: 1080, mais: 820, cafe: 3100 },
    { name: "Avr", cacao: 2400, igname: 1150, mais: 850, cafe: 3100 },
    { name: "Mai", cacao: 2500, igname: 1200, mais: 800, cafe: 3200 },
  ]

  const refreshPrices = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setPrices((prev) =>
        prev.map((price) => ({
          ...price,
          lastUpdated: new Date(),
        })),
      )
      setIsLoading(false)
    }, 1500)
  }

  const getPriceChangeColor = (change: number) => {
    return change >= 0 ? "text-green-600" : "text-red-600"
  }

  const getPriceChangeBg = (change: number) => {
    return change >= 0 ? "bg-green-100" : "bg-red-100"
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Données de Marché</h1>
          <p className="text-gray-600 mt-2">Prix en temps réel et tendances du marché agricole</p>
        </div>
        <Button onClick={refreshPrices} disabled={isLoading} className="bg-green-600 hover:bg-green-700">
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
          Actualiser
        </Button>
      </div>

      {/* Price Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {prices.map((price) => (
          <Card key={price.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{price.product}</CardTitle>
                <Badge variant="outline" className="text-xs">
                  {price.market}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {price.currentPrice.toLocaleString()} {price.unit}
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${getPriceChangeColor(price.change)}`}>
                    {price.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {Math.abs(price.change).toLocaleString()} FCFA ({Math.abs(price.changePercent).toFixed(1)}%)
                  </div>
                </div>
                <div className={`p-2 rounded-lg ${getPriceChangeBg(price.change)}`}>
                  <div className="text-xs text-gray-600">
                    Dernière mise à jour: {price.lastUpdated.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="trends">Tendances</TabsTrigger>
          <TabsTrigger value="comparison">Comparaison</TabsTrigger>
          <TabsTrigger value="predictions">Prédictions IA</TabsTrigger>
        </TabsList>

        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle>Évolution des Prix (5 derniers mois)</CardTitle>
              <CardDescription>Tendances des prix pour les principales cultures</CardDescription>
            </CardHeader>
            <CardContent>
              <Chart data={chartData} type="line" dataKey="cacao" xAxisKey="name" height={400} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison">
          <Card>
            <CardHeader>
              <CardTitle>Comparaison des Prix Actuels</CardTitle>
              <CardDescription>Comparaison des prix entre différentes cultures</CardDescription>
            </CardHeader>
            <CardContent>
              <Chart
                data={prices.map((p) => ({ name: p.product, value: p.currentPrice }))}
                type="bar"
                dataKey="value"
                xAxisKey="name"
                height={400}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions">
          <Card>
            <CardHeader>
              <CardTitle>Prédictions IA</CardTitle>
              <CardDescription>Prévisions basées sur l'intelligence artificielle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-green-800">Opportunités</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-green-700">
                    <li>• Cacao: Hausse prévue de 12% dans les 2 prochaines semaines</li>
                    <li>• Café: Demande internationale en augmentation</li>
                    <li>• Igname: Saison favorable, prix stables</li>
                  </ul>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-5 w-5 text-orange-600" />
                    <h3 className="font-semibold text-orange-800">Alertes</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-orange-700">
                    <li>• Maïs: Baisse possible due à la surproduction</li>
                    <li>• Transport: Coûts en hausse, impact sur marges</li>
                    <li>• Météo: Surveiller les prévisions pluviométriques</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
