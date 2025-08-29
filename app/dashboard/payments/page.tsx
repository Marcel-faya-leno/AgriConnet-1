"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Smartphone, History, CheckCircle, Clock, XCircle } from "lucide-react"
import { apiService } from "@/lib/api"

interface Payment {
  _id: string
  amount: number
  method: "orange_money" | "card"
  status: "pending" | "completed" | "failed"
  description: string
  createdAt: string
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const response = await apiService.get("/payments/history")
      setPayments(response.data)
    } catch (error) {
      console.error("Error fetching payments:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOrangeMoneyPayment = async () => {
    if (!amount || !phoneNumber) return

    setProcessing(true)
    try {
      const response = await apiService.post("/payments/orange-money", {
        amount: Number.parseFloat(amount),
        phoneNumber,
        description: "Paiement AgriConnect",
      })

      // Refresh payments list
      fetchPayments()
      setAmount("")
      setPhoneNumber("")
    } catch (error) {
      console.error("Error processing payment:", error)
    } finally {
      setProcessing(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Paiements</h1>
        <p className="text-gray-600 mt-2">Gérez vos paiements et consultez votre historique</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Orange Money Payment */}
        <Card className="border-2 border-orange-100">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Smartphone className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <CardTitle className="text-xl">Orange Money</CardTitle>
                <CardDescription>Paiement mobile sécurisé</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="amount">Montant (FCFA)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="10000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="phone">Numéro de téléphone</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+225 XX XX XX XX XX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button
              onClick={handleOrangeMoneyPayment}
              disabled={!amount || !phoneNumber || processing}
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              {processing ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <Smartphone className="h-4 w-4 mr-2" />
              )}
              {processing ? "Traitement..." : "Payer avec Orange Money"}
            </Button>
          </CardContent>
        </Card>

        {/* Card Payment */}
        <Card className="border-2 border-green-100">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-xl">Carte Bancaire</CardTitle>
                <CardDescription>Paiement par carte sécurisé</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent" disabled>
              <CreditCard className="h-4 w-4 mr-2" />
              Bientôt disponible
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <History className="h-6 w-6 text-gray-600" />
            <div>
              <CardTitle>Historique des paiements</CardTitle>
              <CardDescription>Consultez tous vos paiements récents</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : payments.length === 0 ? (
            <div className="text-center py-8">
              <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun paiement</h3>
              <p className="text-gray-500">Vos paiements apparaîtront ici</p>
            </div>
          ) : (
            <div className="space-y-4">
              {payments.map((payment) => (
                <div
                  key={payment._id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(payment.status)}
                      <div>
                        <p className="font-medium text-gray-900">{payment.description}</p>
                        <p className="text-sm text-gray-500">{formatDate(payment.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{payment.amount.toLocaleString()} FCFA</p>
                      <p className="text-sm text-gray-500 capitalize">{payment.method.replace("_", " ")}</p>
                    </div>
                    <Badge className={getStatusColor(payment.status)}>
                      {payment.status === "completed"
                        ? "Terminé"
                        : payment.status === "pending"
                          ? "En cours"
                          : "Échoué"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
