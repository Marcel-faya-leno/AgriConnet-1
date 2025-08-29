"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard, Plus } from "lucide-react"
import { apiService } from "@/lib/api"

export default function MicrocreditPage() {
  const [microcredits, setMicrocredits] = useState([])
  const [applications, setApplications] = useState([])
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [microcreditsRes] = await Promise.all([apiService.getMicrocredits()])
      setMicrocredits(microcreditsRes.data || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)

    try {
      await apiService.applyForMicrocredit({
        fullName: formData.get("fullName"),
        phoneNumber: formData.get("phoneNumber"),
        profession: formData.get("profession"),
        requestedAmount: formData.get("requestedAmount"),
        purpose: formData.get("purpose"),
      })
      setShowApplicationForm(false)
      loadData()
    } catch (error) {
      console.error("Error submitting application:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Microcrédit Agricole</h1>
          <p className="text-muted-foreground">Accédez au financement pour vos projets agricoles</p>
        </div>
        <Button onClick={() => setShowApplicationForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle Demande
        </Button>
      </div>

      {showApplicationForm && (
        <Card>
          <CardHeader>
            <CardTitle>Demande de Microcrédit</CardTitle>
            <CardDescription>Remplissez ce formulaire pour soumettre votre demande</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleApplicationSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Nom Complet</Label>
                  <Input id="fullName" name="fullName" required />
                </div>
                <div>
                  <Label htmlFor="phoneNumber">Numéro de Téléphone</Label>
                  <Input id="phoneNumber" name="phoneNumber" required />
                </div>
                <div>
                  <Label htmlFor="profession">Profession</Label>
                  <Input id="profession" name="profession" required />
                </div>
                <div>
                  <Label htmlFor="requestedAmount">Montant Demandé (GNF)</Label>
                  <Input id="requestedAmount" name="requestedAmount" type="number" required />
                </div>
              </div>
              <div>
                <Label htmlFor="purpose">Objectif du Crédit</Label>
                <Textarea id="purpose" name="purpose" required />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Soumettre la Demande</Button>
                <Button type="button" variant="outline" onClick={() => setShowApplicationForm(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {microcredits.map((credit: any) => (
          <Card key={credit._id}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">{credit.institution}</CardTitle>
              </div>
              {credit.type && <CardDescription>{credit.type}</CardDescription>}
            </CardHeader>
            <CardContent className="space-y-3">
              {credit.amountRange && (
                <div>
                  <p className="text-sm font-medium">Montant:</p>
                  <p className="text-sm text-muted-foreground">{credit.amountRange}</p>
                </div>
              )}
              {credit.interestRate && (
                <div>
                  <p className="text-sm font-medium">Taux d'intérêt:</p>
                  <p className="text-sm text-muted-foreground">{credit.interestRate}</p>
                </div>
              )}
              {credit.repaymentTerms && (
                <div>
                  <p className="text-sm font-medium">Conditions:</p>
                  <p className="text-sm text-muted-foreground">{credit.repaymentTerms}</p>
                </div>
              )}
              {credit.contact && (
                <div>
                  <p className="text-sm font-medium">Contact:</p>
                  <p className="text-sm text-muted-foreground">{credit.contact}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
