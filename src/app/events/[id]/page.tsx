import { events } from '@/data/events';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Calendar,
  Clock,
  MapPin,
  Cpu,
  Trophy,
  Palette,
  ArrowLeft,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type Props = {
  params: { id: string };
};

const categoryIcons = {
  Tech: <Cpu className="w-4 h-4" />,
  Sports: <Trophy className="w-4 h-4" />,
  Cultural: <Palette className="w-4 h-4" />,
};

export default function EventDetailPage({ params }: Props) {
  const event = events.find((e) => e.id === params.id);

  if (!event) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 flex items-center h-16 px-4 bg-background/80 backdrop-blur-sm border-b md:px-6">
        <Button asChild variant="ghost" size="icon" className="md:hidden">
          <Link href="/">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
          Event Details
        </h1>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <Button asChild variant="outline" className="mb-6 hidden md:inline-flex">
            <Link href="/">
              <ArrowLeft className="mr-2" />
              Back to Events
            </Link>
          </Button>

          <Card className="overflow-hidden">
            <CardHeader className="p-0">
              <Image
                src={event.image}
                alt={event.name}
                width={1200}
                height={600}
                className="w-full h-64 md:h-80 object-cover"
                data-ai-hint={`${event.category.toLowerCase()} event`}
              />
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <CardTitle className="text-3xl font-bold">
                  {event.name}
                </CardTitle>
                <Badge
                  variant="secondary"
                  className="flex items-center gap-2 py-2 px-4 w-fit"
                >
                  {categoryIcons[event.category]}
                  <span className="font-semibold">{event.category}</span>
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 text-sm">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <Calendar className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Date</p>
                    <p className="text-muted-foreground">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <Clock className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Time</p>
                    <p className="text-muted-foreground">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Venue</p>
                    <p className="text-muted-foreground">{event.venue}</p>
                  </div>
                </div>
              </div>

              <div className="prose prose-sm md:prose-base max-w-none text-foreground prose-headings:text-foreground">
                <h2 className="text-2xl font-semibold mb-2">About this event</h2>
                <p>{event.description}</p>
              </div>

              <div className="mt-8 text-center">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href={`/events/${event.id}/register`}>
                    Register Now
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
