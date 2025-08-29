"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, XCircle, Clock } from "lucide-react"

export function ModeratorDashboard() {
  // Mock data - replace with real API calls
  const stats = {
    pendingReports: 15,
    resolvedToday: 8,
    totalResolved: 142,
  }

  const reports = [
    {
      id: 1,
      type: "Contenu inapproprié",
      reporter: "user1@example.com",
      reported: "user2@example.com",
      status: "pending",
      time: "10 min",
      priority: "high",
    },
    {
      id: 2,
      type: "Spam",
      reporter: "user3@example.com",
      reported: "user4@example.com",
      status: "pending",
      time: "25 min",
      priority: "medium",
    },
    {
      id: 3,
      type: "Harcèlement",
      reporter: "user5@example.com",
      reported: "user6@example.com",
      status: "resolved",
      time: "1h",
      priority: "high",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "resolved":
        return <CheckCircle className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Modérateur</h1>
        <p className="text-muted-foreground">Gérez les rapports et maintenez la qualité de la communauté</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rapports en Attente</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingReports}</div>
            <p className="text-xs text-muted-foreground">Nécessitent votre attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Résolus Aujourd'hui</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.resolvedToday}</div>
            <p className="text-xs text-muted-foreground">Excellent travail !</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Résolus</CardTitle>
            <Badge className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalResolved}</div>
            <p className="text-xs text-muted-foreground">Depuis le début</p>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Rapports à Traiter</CardTitle>
          <CardDescription>Liste des rapports nécessitant une modération</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(report.status)}
                  <div>
                    <p className="text-sm font-medium">{report.type}</p>
                    <p className="text-xs text-muted-foreground">
                      Rapporté par {report.reporter} • Concernant {report.reported}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant={getPriorityColor(report.priority)}>{report.priority}</Badge>
                  <span className="text-xs text-muted-foreground">{report.time}</span>
                  {report.status === "pending" && (
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        Examiner
                      </Button>
                      <Button size="sm">Résoudre</Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
