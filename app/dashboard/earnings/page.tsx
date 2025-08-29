"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, DollarSign, Calendar, ShoppingCart } from "lucide-react"
import { apiService } from "@/lib/api"

export default function EarningsPage() {
  const [earnings, setEarnings] = useState<any>(null)
  const [commissionHistory, setCommissionHistory] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEarningsData()
  }, [])

  const fetchEarningsData = async () => {
    try {
      const [earningsResponse, historyResponse] = await Promise.all([
        apiService.getEarnings(),
        apiService.getCommissionHistory(),
      ])

      setEarnings(earningsResponse.data)
      setCommissionHistory(historyResponse.data || [])
    } catch (error) {
      console.error("Erreur lors de la récupération des gains:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-orange-500 bg-clip-text text-transparent">
          Mes Gains & Commissions
        </h1>
        <p className="text-xl text-gray-600">Suivez vos revenus de commissions en temps réel</p>
      </div>

      {/* Earnings Overview */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gains</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{earnings?.totalEarnings?.toLocaleString() || 0} FG</div>
            <p className="text-xs text-muted-foreground">+{earnings?.monthlyGrowth || 0}% ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ce Mois</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {earnings?.monthlyEarnings?.toLocaleString() || 0} FG
            </div>
            <p className="text-xs text-muted-foreground">{earnings?.monthlyTransactions || 0} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taux Commission</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">5%</div>
            <p className="text-xs text-muted-foreground">Sur chaque transaction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{earnings?.totalTransactions || 0}</div>
            <p className="text-xs text-muted-foreground">Total à ce jour</p>
          </CardContent>
        </Card>
      </div>

      {/* Commission History */}
      <Card>
        <CardHeader>
          <CardTitle>Historique des Commissions</CardTitle>
          <CardDescription>Détail de toutes vos commissions reçues automatiquement</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {commissionHistory.length > 0 ? (
              commissionHistory.map((commission, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="font-medium">Commande #{commission.orderId}</p>
                      <p className="text-sm text-gray-600">{new Date(commission.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">+{commission.amount.toLocaleString()} FG</p>
                    <Badge variant="secondary" className="text-xs">
                      {commission.rate}% commission
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Aucune commission reçue pour le moment</p>
                <p className="text-sm">Vos commissions apparaîtront ici automatiquement</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
