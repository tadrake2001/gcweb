"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    title: "ARTEMIS99",
    subtitle: "Gaming MousePad",
    image: "/artemis.jpg",
    imageMobile: "/artemis-mobile.jpg",
    link: "/products/artemis99",
  },
  {
    id: 2,
    title: "CHAOS",
    subtitle: "Gaming MousePad",
    image: "/chaos.jpg",
    imageMobile: "/chaos-mobile.jpg",
    link: "/products/chaos",
  },
  {
    id: 3,
    title: "ARES",
    subtitle: "Gaming MousePad",
    image: "/ares.jpg",
    imageMobile: "/ares-mobile.jpg",
    link: "/products/ares",
  },
  {
    id: 4,
    title: "APOLLO",
    subtitle: "Gaming MousePad",
    image: "/apollo.jpg",
    imageMobile: "/apollo-mobile.jpg",
    link: "/products/apollo",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right')

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideDirection('right')
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
        setIsTransitioning(false)
      }, 150)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    if (index === currentSlide || isTransitioning) return
    
    setSlideDirection(index > currentSlide ? 'right' : 'left')
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide(index)
      setIsTransitioning(false)
    }, 150)
  }

  const goToPrevious = () => {
    if (isTransitioning) return
    
    setSlideDirection('left')
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setIsTransitioning(false)
    }, 150)
  }

  const goToNext = () => {
    if (isTransitioning) return
    
    setSlideDirection('right')
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setIsTransitioning(false)
    }, 150)
  }

  return (
    <section className="relative w-full bg-black">
      <div className="relative h-[100dvh] sm:h-[100dvh] md:h-[100dvh] lg:h-[100dvh] xl:h-[100dvh] overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide
          const isPrev = index === (currentSlide - 1 + slides.length) % slides.length
          const isNext = index === (currentSlide + 1) % slides.length
          
          let slideClass = "absolute inset-0 transition-all duration-1000 ease-out"
          
          if (isActive) {
            slideClass += " opacity-100 transform scale-100"
          } else if (isPrev) {
            slideClass += slideDirection === 'right' 
              ? " opacity-0 transform -translate-x-full scale-95" 
              : " opacity-0 transform translate-x-full scale-95"
          } else if (isNext) {
            slideClass += slideDirection === 'right' 
              ? " opacity-0 transform translate-x-full scale-95" 
              : " opacity-0 transform -translate-x-full scale-95"
          } else {
            slideClass += " opacity-0 transform scale-95"
          }

          return (
            <div
              key={slide.id}
              className={slideClass}
              style={{ 
                pointerEvents: isActive ? 'auto' : 'none',
                zIndex: isActive ? 10 : 0
              }}
            >
            {/* Mobile Image - Default */}
            <div className="block sm:hidden relative w-full h-full overflow-hidden" style={{ backgroundColor: '#0d0d0d' }}>
              <Image
                src={slide.imageMobile || slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className={`object-contain transition-all duration-1000 ease-out ${
                  isActive ? 'scale-100' : 'scale-110'
                }`}
                priority={index === 0}
                sizes="100vw"
                style={{
                  objectFit: 'contain',
                  width: '100%',
                  height: '100%'
                }}
              />
            </div>
            {/* Tablet Image */}
            <div className="hidden sm:block lg:hidden relative w-full h-full overflow-hidden" style={{ backgroundColor: '#0d0d0d' }}>
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className={`object-contain transition-all duration-1000 ease-out ${
                  isActive ? 'scale-100' : 'scale-110'
                }`}
                priority={index === 0}
                sizes="100vw"
                style={{
                  objectFit: 'contain',
                  width: '100%',
                  height: '100%'
                }}
              />
            </div>
            {/* Desktop Image */}
            <div className="hidden lg:block relative w-full h-full overflow-hidden" style={{ backgroundColor: '#0d0d0d' }}>
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className={`object-contain transition-all duration-1000 ease-out ${
                  isActive ? 'scale-100' : 'scale-110'
                }`}
                priority={index === 0}
                sizes="100vw"
                style={{
                  objectFit: 'contain',
                  width: '100%',
                  height: '100%'
                }}
              />
            </div>

            {/* Overlay Content */}
            <div className={`absolute inset-0 bg-black/20 flex flex-col justify-end transition-all duration-1000 ease-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}>
              {/* Xem ngay Button - Bottom */}
              <div className={`flex justify-center pb-6 sm:pb-8 md:pb-10 lg:pb-15 transition-all duration-1000 delay-200 ease-out ${
                isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                <Button
                  asChild
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-12 lg:py-6 text-sm sm:text-base md:text-lg lg:text-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-500/25"
                  onClick={() => console.log('Current slide:', currentSlide, 'Slide title:', slide.title, 'Link:', slide.link)}
                >
                  <Link href={slide.link}>Xem ngay</Link>
                </Button>
              </div>
            </div>
          </div>
          )
        })}

        {/* Navigation Arrows */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute left-1 sm:left-2 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 transition-all duration-300 hover:scale-110 hover:bg-white/30 group ${
            isTransitioning ? 'opacity-50 pointer-events-none' : 'opacity-100'
          }`}
          onClick={goToPrevious}
          disabled={isTransitioning}
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 transition-transform duration-300 group-hover:-translate-x-1" />
          <span className="sr-only">Previous slide</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={`absolute right-1 sm:right-2 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 transition-all duration-300 hover:scale-110 hover:bg-white/30 group ${
            isTransitioning ? 'opacity-50 pointer-events-none' : 'opacity-100'
          }`}
          onClick={goToNext}
          disabled={isTransitioning}
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 transition-transform duration-300 group-hover:translate-x-1" />
          <span className="sr-only">Next slide</span>
        </Button>

        {/* Dots Navigation */}
        <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 md:gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isTransitioning}
              className={`h-1.5 sm:h-2 md:h-3 rounded-full transition-all duration-500 ease-out ${
                index === currentSlide 
                  ? "bg-white w-6 sm:w-8 md:w-12 lg:w-16 shadow-lg shadow-white/50" 
                  : "bg-white/50 w-1.5 sm:w-2 md:w-3 hover:bg-white/75 hover:scale-125 hover:w-2 sm:hover:w-3 md:hover:w-4"
              } ${
                isTransitioning ? 'opacity-50' : 'opacity-100'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}