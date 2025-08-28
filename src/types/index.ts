export type Event = {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  category: 'Tech' | 'Sports' | 'Cultural';
  image: string;
  registered?: boolean;
  participants?: number;
  rating?: number;
  reviews?: { user: string; rating: number; comment: string }[];
};
