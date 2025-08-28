import type { Event } from '@/types';

export const events: Event[] = [
  {
    id: '1',
    name: 'InnovateTech Conference 2024',
    date: '2024-10-15',
    time: '09:00 AM',
    venue: 'Main Auditorium',
    description:
      'Join us for the annual InnovateTech Conference, where industry leaders and students come together to discuss the future of technology. This full-day event includes keynote speeches, panel discussions, and networking opportunities. Lunch will be provided. Don\'t miss out on the chance to connect with pioneers in fields like AI, blockchain, and quantum computing.',
    category: 'Tech',
    image: 'https://picsum.photos/600/400?random=1',
  },
  {
    id: '2',
    name: 'Campus Champions League Final',
    date: '2024-11-02',
    time: '04:00 PM',
    venue: 'University Stadium',
    description:
      'The most anticipated match of the year! Watch the two best teams on campus battle it out for the Champions League trophy. Expect an electric atmosphere, halftime shows, and food trucks. Wear your team colors and cheer them on to victory!',
    category: 'Sports',
    image: 'https://picsum.photos/600/400?random=2',
    registered: true,
  },
  {
    id: '3',
    name: 'Starlight Art & Music Festival',
    date: '2024-10-25',
    time: '06:00 PM',
    venue: 'Central Quad',
    description:
      'Experience a magical evening under the stars at our annual Art & Music Festival. Featuring live bands, student art exhibitions, and interactive installations. A perfect way to unwind and appreciate the creative talent on our campus.',
    category: 'Cultural',
    image: 'https://picsum.photos/600/400?random=3',
  },
  {
    id: '4',
    name: 'AI in Practice: Workshop',
    date: '2024-11-10',
    time: '10:00 AM',
    venue: 'Tech Building, Room 301',
    description:
      'A hands-on workshop on applying artificial intelligence models to real-world problems. This session is for intermediate-level students and will cover popular frameworks like TensorFlow and PyTorch. Laptops required. Limited seats available, so register early!',
    category: 'Tech',
    image: 'https://picsum.photos/600/400?random=4',
    registered: true,
  },
  {
    id: '5',
    name: 'Inter-Departmental Marathon',
    date: '2024-11-20',
    time: '07:00 AM',
    venue: 'Campus Green',
    description:
      'Run for your department! The annual 5K marathon is here. Whether you are a seasoned runner or a beginner, come and participate for fitness and fun. All participants will receive a certificate and a t-shirt.',
    category: 'Sports',
    image: 'https://picsum.photos/600/400?random=5',
  },
  {
    id: '6',
    name: 'International Food Fair',
    date: '2024-11-05',
    time: '12:00 PM',
    venue: 'Student Union Plaza',
    description:
      'Taste the world without leaving campus! The International Food Fair features stalls from various student cultural societies, offering authentic cuisine from their home countries. A feast for your taste buds!',
    category: 'Cultural',
    image: 'https://picsum.photos/600/400?random=6',
  },
  {
    id: '7',
    name: 'Startup Pitch Night',
    date: '2024-12-01',
    time: '07:00 PM',
    venue: 'Entrepreneurship Hub',
    description:
      'Got a million-dollar idea? Pitch it to a panel of venture capitalists and angel investors. The best pitch wins seed funding and mentorship. This is a great opportunity for aspiring entrepreneurs to get noticed.',
    category: 'Tech',
    image: 'https://picsum.photos/600/400?random=7',
  },
  {
    id: '8',
    name: 'Poetry Slam Championship',
    date: '2024-11-18',
    time: '08:00 PM',
    venue: 'Black Box Theatre',
    description:
      'Witness the power of words at the Poetry Slam Championship. Top student poets will perform their original work, competing for the title of Campus Slam Champion. A night of emotion, rhythm, and raw talent.',
    category: 'Cultural',
    image: 'https://picsum.photos/600/400?random=8',
  },
];
