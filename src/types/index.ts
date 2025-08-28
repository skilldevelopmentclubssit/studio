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
};
