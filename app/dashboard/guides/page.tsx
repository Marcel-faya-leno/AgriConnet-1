"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { BookOpen, Search, Star, Clock, Users, Crown, Play } from "lucide-react"
import { apiService } from "@/lib/api"

interface Guide {
  _id: string
  title: string
  description: string
  content: string
  category: string
  isPremium: boolean
  author: string
  rating: number
  duration: string
  studentsCount: number
  createdAt: string
}

export default function GuidesPage() {
  const [guides, setGuides] = useState<Guide[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { value: "all", label: "Tous les guides" },
    { value: "cultivation", label: "Cultivation" },
    { value: "livestock", label: "Élevage" },
    { value: "irrigation", label: "Irrigation" },
    { value: "pest-control", label: "Lutte antiparasitaire" },
    { value: "soil-management", label: "Gestion du sol" },
  ]

  useEffect(() => {
    fetchGuides()
  }, [])

  const fetchGuides = async () => {
    try {
      const response = await apiService.get("/guides")
      setGuides(response.data)
    } catch (error) {
      console.error("Error fetching guides:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch =
      guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || guide.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Guides & Formations</h1>
          <p className="text-gray-600 mt-2">Apprenez les meilleures techniques agricoles avec nos experts</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Rechercher un guide..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={selectedCategory === category.value ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.value)}
            className={selectedCategory === category.value ? "bg-green-600 hover:bg-green-700" : ""}
          >
            {category.label}
          </Button>
        ))}
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => (
          <Card key={guide._id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="h-5 w-5 text-green-600" />
                    {guide.isPremium && <Crown className="h-4 w-4 text-orange-500" />}
                  </div>
                  <CardTitle className="text-lg group-hover:text-green-600 transition-colors">{guide.title}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-2">{guide.description}</CardDescription>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <Badge
                  variant={guide.isPremium ? "default" : "secondary"}
                  className={guide.isPremium ? "bg-orange-500 hover:bg-orange-600" : ""}
                >
                  {guide.isPremium ? "Premium" : "Gratuit"}
                </Badge>
                <div className="flex items-center text-sm text-gray-500">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  {guide.rating}
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {guide.duration}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {guide.studentsCount} étudiants
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700" size="sm">
                <Play className="h-4 w-4 mr-2" />
                {guide.isPremium ? "Débloquer" : "Commencer"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun guide trouvé</h3>
          <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  )
}
