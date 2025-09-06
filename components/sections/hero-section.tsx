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

interface HeroSectionProps {
  banners: Banner[]
}

export function HeroSection({ banners }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Default hero content if no banners
  const defaultHero = {
    title: "Fresh Groceries Delivered to Your Doorstep",
    subtitle: "Discover our handpicked selection of fresh and organic groceries",
    imageUrl: "/fresh-groceries-delivery-banner.jpg",
    targetUrl: "/categories",
  }

  const heroContent = banners.length > 0 ? banners[0] : defaultHero

  useEffect(() => {
    if (banners.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % banners.length)
      }, 5000)
      return () => clearInterval(timer)
    }
  }, [banners.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
      <div className="container px-4 py-12 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
                Fresh Groceries
                <span className="text-green-600"> Delivered</span> to Your Doorstep
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-md">
                Discover our handpicked selection of fresh and organic groceries. Quality products at unbeatable prices.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/categories">Shop Now</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/deals">View Deals</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">50%</div>
                <div className="text-sm text-muted-foreground">Up to Off</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">30min</div>
                <div className="text-sm text-muted-foreground">Fast Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">100%</div>
                <div className="text-sm text-muted-foreground">Fresh Quality</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={heroContent.imageUrl || "/placeholder.svg"}
                  alt={heroContent.title}
                  fill
                  className="object-cover"
                  priority
                />
                {banners.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                      onClick={prevSlide}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                      onClick={nextSlide}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            </Card>

            {/* Slide indicators */}
            {banners.length > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                {banners.map((_, index) => (
                  <button
                    key={index}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      index === currentSlide ? "bg-green-600" : "bg-gray-300"
                    }`}
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
