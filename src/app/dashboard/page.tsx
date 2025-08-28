import { EventCard } from '@/components/event-card';
import { Header } from '@/components/layout/header';
import { events } from '@/data/events';
import { Recommendations } from './recommendations';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  const registeredEvents = events.filter((event) => event.registered);

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="My Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">
              For You
            </h2>
            <Recommendations />
          </div>

          <Separator />
          
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">
              My Upcoming Events
            </h2>
            {registeredEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {registeredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 px-6 bg-card rounded-lg border border-dashed">
                <h3 className="text-lg font-semibold">No upcoming events</h3>
                <p className="text-muted-foreground mt-2">
                  You haven't registered for any events yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
