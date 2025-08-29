"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageUpload } from "@/components/ui/image-upload"
import { User, MapPin, Phone, Mail, Calendar, TrendingUp, CreditCard, ShoppingBag } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Jean Kouassi",
    email: "jean.kouassi@email.com",
    phone: "+225 07 12 34 56 78",
    location: "Yamoussoukro, Côte d'Ivoire",
    bio: "Agriculteur passionné spécialisé dans la culture du cacao et de l'igname. Membre d'AgriConnect depuis 2024.",
    farmSize: "5 hectares",
    crops: ["Cacao", "Igname", "Maïs"],
    joinDate: "Janvier 2024",
  })

  const stats = [
    { label: "Commandes", value: "23", icon: ShoppingBag, color: "text-green-600" },
    { label: "Crédits obtenus", value: "2", icon: CreditCard, color: "text-orange-500" },
    { label: "Revenus générés", value: "1.2M FCFA", icon: TrendingUp, color: "text-green-600" },
    { label: "Note moyenne", value: "4.8/5", icon: User, color: "text-orange-500" },
  ]

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Mon Profil</h1>
        <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "outline" : "default"}>
          {isEditing ? "Annuler" : "Modifier"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/diverse-farmers-harvest.png" />
                  <AvatarFallback className="text-2xl bg-green-100 text-green-600">JK</AvatarFallback>
                </Avatar>
              </div>
              <CardTitle className="text-xl">{profileData.name}</CardTitle>
              <CardDescription className="flex items-center justify-center gap-2">
                <MapPin className="h-4 w-4" />
                {profileData.location}
              </CardDescription>
              <div className="flex justify-center gap-2 mt-4">
                {profileData.crops.map((crop) => (
                  <Badge key={crop} variant="secondary" className="bg-green-100 text-green-700">
                    {crop}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                {profileData.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="h-4 w-4" />
                {profileData.phone}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                Membre depuis {profileData.joinDate}
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            {stats.map((stat) => (
              <Card key={stat.label} className="text-center">
                <CardContent className="p-4">
                  <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="info" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="info">Informations</TabsTrigger>
              <TabsTrigger value="farm">Exploitation</TabsTrigger>
              <TabsTrigger value="security">Sécurité</TabsTrigger>
            </TabsList>

            <TabsContent value="info">
              <Card>
                <CardHeader>
                  <CardTitle>Informations personnelles</CardTitle>
                  <CardDescription>Gérez vos informations de profil et préférences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom complet</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        disabled={!isEditing}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        disabled={!isEditing}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        disabled={!isEditing}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Localisation</Label>
                      <Input
                        id="location"
                        value={profileData.location}
                        disabled={!isEditing}
                        onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Biographie</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      disabled={!isEditing}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      rows={4}
                    />
                  </div>
                  {isEditing && (
                    <div className="flex gap-4">
                      <Button className="bg-green-600 hover:bg-green-700">Sauvegarder</Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Annuler
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="farm">
              <Card>
                <CardHeader>
                  <CardTitle>Informations sur l'exploitation</CardTitle>
                  <CardDescription>Détails sur votre exploitation agricole</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="farmSize">Taille de l'exploitation</Label>
                      <Input
                        id="farmSize"
                        value={profileData.farmSize}
                        disabled={!isEditing}
                        onChange={(e) => setProfileData({ ...profileData, farmSize: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Cultures principales</Label>
                      <div className="flex flex-wrap gap-2">
                        {profileData.crops.map((crop) => (
                          <Badge key={crop} variant="secondary" className="bg-green-100 text-green-700">
                            {crop}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="space-y-4">
                      <Label>Photos de l'exploitation</Label>
                      <ImageUpload
                        onUpload={(files) => console.log("Farm photos:", files)}
                        maxFiles={5}
                        multiple={true}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Sécurité du compte</CardTitle>
                  <CardDescription>Gérez votre mot de passe et paramètres de sécurité</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Mot de passe actuel</Label>
                      <Input id="currentPassword" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Nouveau mot de passe</Label>
                      <Input id="newPassword" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
                      <Input id="confirmPassword" type="password" />
                    </div>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">Mettre à jour le mot de passe</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
