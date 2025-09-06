"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface Banner {
  id: string
  title: string
  imageUrl: string
  targetUrl: string | null
}

interface PromoBannersProps {
  banners: Banner[]
}

export function PromoBanners({ banners }: PromoBannersProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (banners.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % banners.length)
      }, 4000)
      return () => clearInterval(timer)
    }
  }, [banners.length])

  if (banners.length === 0) {
    return null
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  return (
    <section className="py-12 md:py-16">
      <div className="container px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-balance mb-2">Special Offers</h2>
          <p className="text-muted-foreground">Don't miss out on our special offers</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="overflow-hidden border-0 shadow-lg">
            <div className="relative aspect-[16/6] md:aspect-[16/5]">
              <Image
                src={banners[currentSlide].imageUrl || "/placeholder.svg"}
                alt={banners[currentSlide].title}
                fill
                className="object-cover"
              />

              {banners.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={prevSlide}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={nextSlide}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}

              {banners[currentSlide].targetUrl && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Button asChild className="bg-white text-black hover:bg-gray-100">
                    <Link href={banners[currentSlide].targetUrl!}>Shop Now</Link>
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {banners.length > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              {banners.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 w-8 rounded-full transition-colors ${
                    index === currentSlide ? "bg-green-600" : "bg-gray-300"
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
