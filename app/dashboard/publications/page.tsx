"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, Send, ImageIcon } from "lucide-react"
import { apiService } from "@/lib/api"
import { useAuth } from "@/hooks/use-auth"

interface Publication {
  _id: string
  content: string
  author: {
    _id: string
    name: string
    avatar?: string
  }
  likes: string[]
  comments: Array<{
    _id: string
    content: string
    author: {
      name: string
      avatar?: string
    }
    createdAt: string
  }>
  createdAt: string
}

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>([])
  const [newPost, setNewPost] = useState("")
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchPublications()
  }, [])

  const fetchPublications = async () => {
    try {
      const response = await apiService.get("/publications")
      setPublications(response.data)
    } catch (error) {
      console.error("Error fetching publications:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePost = async () => {
    if (!newPost.trim()) return

    try {
      const response = await apiService.post("/publications", {
        content: newPost,
      })
      setPublications([response.data, ...publications])
      setNewPost("")
    } catch (error) {
      console.error("Error creating post:", error)
    }
  }

  const handleLike = async (publicationId: string) => {
    try {
      await apiService.post(`/publications/${publicationId}/like`)
      setPublications(
        publications.map((pub) =>
          pub._id === publicationId
            ? {
                ...pub,
                likes: pub.likes.includes(user?._id || "")
                  ? pub.likes.filter((id) => id !== user?._id)
                  : [...pub.likes, user?._id || ""],
              }
            : pub,
        ),
      )
    } catch (error) {
      console.error("Error liking post:", error)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Communauté AgriConnect</h1>
        <p className="text-gray-600">Partagez vos expériences et découvertes avec la communauté</p>
      </div>

      {/* Create Post */}
      <Card className="border-2 border-green-100">
        <CardHeader className="pb-4">
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage src={user?.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-green-100 text-green-600">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder="Partagez vos expériences agricoles, posez vos questions..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-[100px] border-0 resize-none focus:ring-0 text-base"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" className="text-gray-500">
              <ImageIcon className="h-4 w-4 mr-2" />
              Photo
            </Button>
            <Button onClick={handleCreatePost} disabled={!newPost.trim()} className="bg-green-600 hover:bg-green-700">
              <Send className="h-4 w-4 mr-2" />
              Publier
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Publications Feed */}
      <div className="space-y-6">
        {publications.map((publication) => (
          <Card key={publication._id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start space-x-4">
                <Avatar>
                  <AvatarImage src={publication.author.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-orange-100 text-orange-600">
                    {publication.author.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{publication.author.name}</h3>
                    <span className="text-sm text-gray-500">{formatDate(publication.createdAt)}</span>
                  </div>
                  <p className="text-gray-600 mt-2 leading-relaxed">{publication.content}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex items-center justify-between border-t pt-4">
                <div className="flex items-center space-x-6">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(publication._id)}
                    className={`${
                      publication.likes.includes(user?._id || "")
                        ? "text-red-500 hover:text-red-600"
                        : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 mr-2 ${publication.likes.includes(user?._id || "") ? "fill-current" : ""}`}
                    />
                    {publication.likes.length}
                  </Button>

                  <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {publication.comments.length}
                  </Button>
                </div>

                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-green-500">
                  <Share2 className="h-4 w-4 mr-2" />
                  Partager
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {publications.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune publication</h3>
          <p className="text-gray-500">Soyez le premier à partager quelque chose avec la communauté !</p>
        </div>
      )}
    </div>
  )
}
