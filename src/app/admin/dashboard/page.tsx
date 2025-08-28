import { Header } from '@/components/layout/header';
import { events } from '@/data/events';
import type { Event } from '@/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Star, Users } from 'lucide-react';

export default function AdminDashboardPage() {
  const totalParticipants = events.reduce(
    (acc, event) => acc + (event.participants || 0),
    0
  );
  const averageRating = (
    events.reduce((acc, event) => acc + (event.rating || 0), 0) /
    events.filter(event => event.rating).length
  ).toFixed(1);

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Admin Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Total Participants
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totalParticipants.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Across all events
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Average Rating
              </CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageRating}</div>
              <p className="text-xs text-muted-foreground">
                Across all rated events
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Event Overview</CardTitle>
            <CardDescription>
              A list of all events and their key statistics.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead className="text-center">Category</TableHead>
                  <TableHead className="text-center">Participants</TableHead>
                  <TableHead className="text-right">Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {events.map((event: Event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium">{event.name}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{event.category}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {event.participants?.toLocaleString() ?? 'N/A'}
                    </TableCell>
                    <TableCell className="text-right">
                      {event.rating ? (
                        <div className="flex items-center justify-end gap-1">
                          <Star className="w-4 h-4 text-yellow-400" />
                          <span>{event.rating.toFixed(1)}</span>
                        </div>
                      ) : (
                        'N/A'
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
