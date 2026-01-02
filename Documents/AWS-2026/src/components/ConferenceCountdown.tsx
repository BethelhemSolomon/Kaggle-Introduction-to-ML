"use client";

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../contexts/AppContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface ConferenceCountdownProps {
  variant?: 'default' | 'compact';
}

interface FlipNumberProps {
  value: number;
  label: string;
  isCompact: boolean;
}

function FlipNumber({ value, label, isCompact }: FlipNumberProps) {

  return (
    <div className="text-center">
      <div className={`bg-gradient-to-br ${isCompact ? 'from-white/20 to-white/10 border-2 border-white/30' : 'from-background to-muted/30 border-2 border-primary/20'} rounded-xl ${isCompact ? 'p-3 md:p-4' : 'p-6 md:p-8'} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden`}>
        <div 
          className="relative h-[3em] md:h-[4em] flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={value}
              initial={{ rotateX: -90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ rotateX: 90, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className={`${isCompact ? 'text-2xl md:text-3xl' : 'text-4xl md:text-5xl lg:text-6xl'} font-bold ${isCompact ? 'text-white' : 'text-primary'} absolute`}
              style={{ 
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                transformOrigin: 'center center'
              }}
            >
              {value.toString().padStart(2, '0')}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className={`text-xs md:text-sm font-medium ${isCompact ? 'text-white/90' : 'text-muted-foreground'} uppercase tracking-wider mt-2`}>{label}</div>
      </div>
    </div>
  );
}

export function ConferenceCountdown({ variant = 'default' }: ConferenceCountdownProps) {
  const { conferenceData } = useApp();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [prevTimeLeft, setPrevTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isConferenceStarted, setIsConferenceStarted] = useState(false);
  const [isConferenceEnded, setIsConferenceEnded] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const conferenceStart = new Date(conferenceData.startDate).getTime();
      const conferenceEnd = new Date(conferenceData.endDate).getTime();

      if (now < conferenceStart) {
        // Conference hasn't started yet
        const difference = conferenceStart - now;
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setPrevTimeLeft(timeLeft);
        setTimeLeft({ days, hours, minutes, seconds });
        setIsConferenceStarted(false);
        setIsConferenceEnded(false);
      } else if (now >= conferenceStart && now <= conferenceEnd) {
        // Conference is ongoing
        setIsConferenceStarted(true);
        setIsConferenceEnded(false);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        // Conference has ended
        setIsConferenceStarted(false);
        setIsConferenceEnded(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [conferenceData]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  };

  if (isConferenceEnded) {
    return (
      <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
        <CardContent className="pt-8">
          <div className="text-center">
            <div className="mb-4">
              <Calendar className="h-12 w-12 text-primary mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-primary">Conference Concluded</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Thank you for participating in AWS-2026. The conference has successfully concluded.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>Conference Period: {formatDate(conferenceData.startDate)} - {formatDate(conferenceData.endDate)}</p>
              <p>Venue: {conferenceData.venue}, {conferenceData.city}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isConferenceStarted) {
    return (
      <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
        <CardContent className="pt-8">
          <div className="text-center">
            <div className="mb-4">
              <Clock className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-green-600">Conference Live!</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              AWS-2026 is currently underway. Join us for exciting sessions and networking opportunities.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{conferenceData.venue}, {conferenceData.city}</span>
            </div>
            <Badge className="mt-4 bg-green-100 text-green-700 border-green-200">
              Live Now
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  }

  const isCompact = variant === 'compact';

  return (
    <Card className={`bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 ${isCompact ? 'bg-white/10 backdrop-blur-sm border-white/20' : ''}`}>
      <CardContent className={isCompact ? 'pt-4 pb-4' : 'pt-8'}>
        <div className="text-center">
          {!isCompact && (
            <div className="mb-6">
              <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Conference Countdown</h3>
              <p className="text-muted-foreground">
                AWS-2026 starts on {formatDate(conferenceData.startDate)}
              </p>
            </div>
          )}

          {/* Countdown Timer */}
          <div className={`grid grid-cols-2 md:grid-cols-4 ${isCompact ? 'gap-2 mb-4' : 'gap-3 md:gap-6 mb-8'}`}>
            <FlipNumber 
              value={timeLeft.days} 
              label="Days"
              isCompact={isCompact}
            />
            <FlipNumber 
              value={timeLeft.hours} 
              label="Hours"
              isCompact={isCompact}
            />
            <FlipNumber 
              value={timeLeft.minutes} 
              label="Minutes"
              isCompact={isCompact}
            />
            <FlipNumber 
              value={timeLeft.seconds} 
              label="Seconds"
              isCompact={isCompact}
            />
          </div>

          {/* Conference Details */}
          {!isCompact && (
            <>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDate(conferenceData.startDate)} - {formatDate(conferenceData.endDate)}
                  </span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{conferenceData.venue}, {conferenceData.city}</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>
                    Starts at {formatTime(conferenceData.startDate)}
                  </span>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-6">
                <Badge className="bg-primary text-primary-foreground">
                  Registration Open
                </Badge>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

