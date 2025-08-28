'use client';

import { useState, useEffect } from 'react';
import { recommendEvents } from '@/ai/flows/recommend-events';
import { EventCard } from '@/components/event-card';
import { events } from '@/data/events';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';

export function Recommendations() {
  const [recommended, setRecommended] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getRecommendations() {
      setIsLoading(true);
      try {
        const userInterests = 'tech,cultural';
        const pastRegistrations = 'InnovateTech Conference 2024,AI in Practice: Workshop';
        
        const result = await recommendEvents({
          userInterests,
          pastRegistrations,
        });

        const recommendedNames = result.recommendedEvents.split(',').map(name => name.trim());
        setRecommended(recommendedNames);
      } catch (error) {
        console.error('Failed to get recommendations:', error);
      } finally {
        setIsLoading(false);
      }
    }
    getRecommendations();
  }, []);

  const recommendedEvents = events.filter(event => recommended.includes(event.name));

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (recommendedEvents.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-card rounded-lg border border-dashed">
        <h3 className="text-lg font-semibold">No recommendations right now</h3>
        <p className="text-muted-foreground mt-2">
          Explore more events to help us tailor your recommendations.
        </p>
      </div>
    );
  }

  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full"
    >
      <CarouselContent>
        {recommendedEvents.map((event) => (
          <CarouselItem key={event.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <div className="p-1">
              <EventCard event={event} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="ml-12" />
      <CarouselNext className="mr-12" />
    </Carousel>
  );
}
