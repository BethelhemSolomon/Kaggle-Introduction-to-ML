'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import ImageWithFallback  from './ImageWithFallback';
import { ConferenceCountdown } from './ConferenceCountdown';
import { useApp } from '../contexts/AppContext';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaAction: string;
  badge?: string;
  gradient: string;
}

export function DynamicHero() {
  const { conferenceData } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const heroSlides: HeroSlide[] = [
    {
      id: 'main',
      title: 'First Africa Water Security Conference',
      subtitle: 'Towards a Water-Secure and Resilient Africa',
      description: 'Join researchers, policymakers, practitioners, and stakeholders in shaping the future of water security in Africa',
      image: 'https://images.unsplash.com/photo-1551357212-14acad20e060?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2ElMjB3YXRlciUyMGxha2V8ZW58MXx8fHx8MTc2MTIyODE4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'Register Now',
      ctaAction: '/registration',
      badge: 'September 21-23, 2026 | Addis Ababa, Ethiopia',
      gradient: 'from-primary/90 via-secondary/80 to-accent/90'
    },
    {
      id: 'speakers',
      title: 'Water Security Experts',
      subtitle: 'Learn from Leading Experts',
      description: 'Renowned experts in water security and sustainability from across Africa and beyond',
      image: 'https://images.unsplash.com/photo-1665491961263-2c9f8deebf63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwaGFsbCUyMHNwZWFrZXJzfGVufDF8fHx8MTc2MTIyODE4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'View Speakers',
      ctaAction: '/speakers',
      badge: 'Speaker Spotlight',
      gradient: 'from-primary/20 via-blue-200/10 to-blue-50/5'
    },
    {
      id: 'research',
      title: 'Submit Your Research',
      subtitle: 'Cutting-Edge Water Studies',
      description: 'Share your research and contribute to advancing water security knowledge across Africa',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNlYXJjaCUyMGFuZCUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc2MTIyODE4NHww&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'Submit Abstract',
      ctaAction: '/abstract',
      badge: 'Research Track',
      gradient: 'from-accent/20 via-teal-100/10 to-teal-50/5'
    },
    {
      id: 'networking',
      title: 'Connect with Innovators',
      subtitle: 'Collaborate Across Africa',
      description: 'Build lasting partnerships and collaborations with leaders and innovators in water management',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JraW5nJTIwYW5kJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NjEyMjgxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'Learn More',
      ctaAction: '/about',
      badge: 'Networking Session',
      gradient: 'from-secondary/20 via-primary/10 to-blue-50/5'
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    if (isPlaying && !isHovered) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPlaying, isHovered, heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);
  const togglePlayPause = () => setIsPlaying(!isPlaying);

  const currentSlideData = heroSlides[currentSlide];

  return (
    <div className="relative h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src={currentSlideData.image}
              alt={currentSlideData.title}
              className="w-full h-full object-cover"
            />
            {currentSlideData.gradient && (
              <div className={`absolute inset-0 bg-gradient-to-r ${currentSlideData.gradient}`}></div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-6xl mx-auto"
          >
            {currentSlideData.badge && (
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                {currentSlideData.badge}
              </Badge>
            )}

            <h1 className="page-title-hero">
              {currentSlideData.title}
            </h1>

            <h2 className="mb-6 text-xl md:text-2xl text-white/95">
              {currentSlideData.subtitle}
            </h2>

            {/* Conference Countdown - only on main slide */}
            {currentSlide === 0 && (
              <div className="mb-8 flex justify-center">
                <div className="max-w-md w-full">
                  <ConferenceCountdown variant="compact" />
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 relative z-30" style={{ pointerEvents: 'auto' }}>
              <Button
                size="lg"
                asChild
                className="bg-[#0aa7d2] text-white hover:bg-black/90 shadow-lg relative z-40"
              >
                <Link href={currentSlideData.ctaAction} style={{ pointerEvents: 'auto' }}>{currentSlideData.ctaText}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent text-white border-white hover:bg-gradient-to-r hover:from-primary/30 hover:to-blue-50 shadow-lg relative z-40"
              >
                <Link href="/about" style={{ pointerEvents: 'auto' }}>Learn More</Link>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">


          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="p-2 rounded-full hover:bg-white/20 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full hover:bg-white/20 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4 text-white" />
          </button>
        </div>
      </div>

      {/* Hover Overlay */}
      <div
        className="absolute inset-0 z-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ pointerEvents: 'auto' }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('a, button')) return;
        }}
      />
    </div>
  );
}
