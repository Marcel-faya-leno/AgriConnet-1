"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Package, CreditCard, Truck, CheckCircle, XCircle } from "lucide-react"
import { apiService } from "@/lib/api"

interface Order {
  _id: string
  items: Array<{
    productDetails: {
      name: string
      image: string
      price: number
      unit: string
    }
    quantity: number
    unitPrice: number
  }>
  subtotal: number
  commissionAmount: number
  totalAmount: number
  shippingAddress: {
    fullName: string
    phoneNumber: string
    address: string
  }
  paymentMethod: string
  status: string
  paymentStatus: string
  createdAt: string
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await apiService.getOrders()
      setOrders(response.data || [])
    } catch (error) {
      console.error("Erreur lors du chargement des commandes:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Package className="h-4 w-4" />
      case "paid":
        return <CreditCard className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "paid":
        return "bg-blue-100 text-blue-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const initiatePayment = async (orderId: string) => {
    try {
      // Logique de paiement à implémenter
      console.log("Initiation du paiement pour la commande:", orderId)
    } catch (error) {
      console.error("Erreur lors de l'initiation du paiement:", error)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Chargement des commandes...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Mes Commandes</h1>
        <p className="text-muted-foreground">Suivez l'état de vos commandes et gérez vos achats.</p>
      </div>

      <div className="space-y-6">
        {orders.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune commande</h3>
              <p className="text-muted-foreground">Vous n'avez pas encore passé de commande.</p>
            </CardContent>
          </Card>
        ) : (
          orders.map((order) => (
            <Card key={order._id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Commande #{order._id.slice(-8)}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(order.status)}>
                      {getStatusIcon(order.status)}
                      <span className="ml-1 capitalize">{order.status}</span>
                    </Badge>
                    <Badge variant="outline">
                      {order.paymentMethod === "orange-money" ? "Orange Money" : order.paymentMethod}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Commandé le {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Articles */}
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Package className="h-6 w-6 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.productDetails.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} × {item.unitPrice.toLocaleString()} GNF/{item.productDetails.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{(item.quantity * item.unitPrice).toLocaleString()} GNF</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Adresse de livraison */}
                <div>
                  <h4 className="font-medium mb-2">Adresse de livraison</h4>
                  <div className="text-sm text-muted-foreground">
                    <p>{order.shippingAddress.fullName}</p>
                    <p>{order.shippingAddress.phoneNumber}</p>
                    <p>{order.shippingAddress.address}</p>
                  </div>
                </div>

                <Separator />

                {/* Résumé des coûts */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total</span>
                    <span>{order.subtotal.toLocaleString()} GNF</span>
                  </div>
                  {order.commissionAmount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Commission Orange Money (3%)</span>
                      <span>{order.commissionAmount.toLocaleString()} GNF</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>{order.totalAmount.toLocaleString()} GNF</span>
                  </div>
                </div>

                {/* Actions */}
                {order.paymentStatus === "pending" && (
                  <div className="flex gap-2 pt-4">
                    <Button onClick={() => initiatePayment(order._id)} className="flex-1">
                      Payer maintenant
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
