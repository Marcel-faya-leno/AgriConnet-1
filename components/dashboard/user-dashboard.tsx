"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Settings, Bell, Activity } from "lucide-react"

export function UserDashboard() {
  // Mock data - replace with real API calls
  const userStats = {
    accountAge: "6 mois",
    lastLogin: "Aujourd'hui",
    notifications: 3,
  }

  const recentActivity = [
    { id: 1, action: "Profil mis à jour", time: "2 jours" },
    { id: 2, action: "Mot de passe modifié", time: "1 semaine" },
    { id: 3, action: "Compte créé", time: "6 mois" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mon Dashboard</h1>
        <p className="text-muted-foreground">Bienvenue ! Gérez votre compte et vos préférences</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Âge du Compte</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.accountAge}</div>
            <p className="text-xs text-muted-foreground">Membre depuis</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dernière Connexion</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.lastLogin}</div>
            <p className="text-xs text-muted-foreground">Activité récente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.notifications}</div>
            <p className="text-xs text-muted-foreground">Messages non lus</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions Rapides</CardTitle>
          <CardDescription>Accès rapide aux fonctionnalités principales</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <Settings className="mr-3 h-5 w-5" />
              <div className="text-left">
                <p className="font-medium">Paramètres du Compte</p>
                <p className="text-sm text-muted-foreground">Gérer vos informations personnelles</p>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <Bell className="mr-3 h-5 w-5" />
              <div className="text-left">
                <p className="font-medium">Notifications</p>
                <p className="text-sm text-muted-foreground">Configurer vos préférences</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Activité Récente</CardTitle>
          <CardDescription>Vos dernières actions sur la plateforme</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <p className="text-sm font-medium">{activity.action}</p>
                </div>
                <Badge variant="secondary">{activity.time}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
