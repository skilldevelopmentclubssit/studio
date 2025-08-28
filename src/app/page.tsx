import { EventCard } from '@/components/event-card';
import { Header } from '@/components/layout/header';
import { events } from '@/data/events';
import type { Event } from '@/types';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Upcoming Events" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {events.map((event: Event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </main>
    </div>
  );
}
