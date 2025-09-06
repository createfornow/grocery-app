"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Trash2 } from "lucide-react"

interface Banner {
  id: string
  title: string
  subtitle: string | null
  image: string
  isActive: boolean
  createdAt: string
}

interface BannersTableProps {
  banners: Banner[]
}

export function BannersTable({ banners }: BannersTableProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Banner</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {banners.map((banner) => (
              <TableRow key={banner.id}>
                <TableCell>
                  <div className="relative h-12 w-20 rounded-lg overflow-hidden bg-muted">
                    <Image src={banner.image || "/placeholder.svg"} alt={banner.title} fill className="object-cover" />
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{banner.title}</p>
                    <p className="text-sm text-muted-foreground">{banner.subtitle}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={banner.isActive ? "secondary" : "outline"}>
                    {banner.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <p className="text-sm">{new Date(banner.createdAt).toLocaleDateString()}</p>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
