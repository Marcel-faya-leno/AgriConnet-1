"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Sprout, Camera, Brain, Plus } from "lucide-react"
import { apiService } from "@/lib/api"

export default function SoilAnalysisPage() {
  const [soilData, setSoilData] = useState([])
  const [loading, setLoading] = useState(true)
  const [showNewAnalysis, setShowNewAnalysis] = useState(false)

  useEffect(() => {
    loadSoilData()
  }, [])

  const loadSoilData = async () => {
    try {
      const response = await apiService.getSoilData()
      setSoilData(response.data || [])
    } catch (error) {
      console.error("Error loading soil data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnalysisSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)

    try {
      await apiService.createSoilAnalysis({
        location: formData.get("location"),
        soilType: formData.get("soilType"),
        ph: formData.get("ph"),
        notes: formData.get("notes"),
      })
      setShowNewAnalysis(false)
      loadSoilData()
    } catch (error) {
      console.error("Error creating analysis:", error)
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
          <h1 className="text-3xl font-bold">Analyse de Sol IA</h1>
          <p className="text-muted-foreground">Analysez votre sol avec l'intelligence artificielle</p>
        </div>
        <Button onClick={() => setShowNewAnalysis(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle Analyse
        </Button>
      </div>

      {showNewAnalysis && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle Analyse de Sol</CardTitle>
            <CardDescription>Ajoutez les informations de votre parcelle</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAnalysisSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Localisation</Label>
                  <Input id="location" name="location" required />
                </div>
                <div>
                  <Label htmlFor="soilType">Type de Sol</Label>
                  <Input id="soilType" name="soilType" />
                </div>
                <div>
                  <Label htmlFor="ph">pH</Label>
                  <Input id="ph" name="ph" type="number" step="0.1" min="0" max="14" />
                </div>
                <div>
                  <Label htmlFor="photos">Photos du Sol</Label>
                  <Input id="photos" name="photos" type="file" accept="image/*" multiple />
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" />
              </div>
              <div className="flex gap-2">
                <Button type="submit">
                  <Brain className="h-4 w-4 mr-2" />
                  Analyser avec IA
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowNewAnalysis(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {soilData.map((analysis: any) => (
          <Card key={analysis._id}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sprout className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">{analysis.location}</CardTitle>
              </div>
              <CardDescription>Analysé le {new Date(analysis.createdAt).toLocaleDateString()}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {analysis.soilType && (
                <div>
                  <p className="text-sm font-medium">Type de sol:</p>
                  <p className="text-sm text-muted-foreground">{analysis.soilType}</p>
                </div>
              )}
              {analysis.ph && (
                <div>
                  <p className="text-sm font-medium">pH:</p>
                  <p className="text-sm text-muted-foreground">{analysis.ph}</p>
                </div>
              )}
              {analysis.iaAnalysis?.iaRecommendations && (
                <div>
                  <p className="text-sm font-medium">Recommandations IA:</p>
                  <p className="text-sm text-muted-foreground">{analysis.iaAnalysis.iaRecommendations}</p>
                </div>
              )}
              {analysis.photos && analysis.photos.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Camera className="h-4 w-4" />
                  {analysis.photos.length} photo(s) attachée(s)
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
