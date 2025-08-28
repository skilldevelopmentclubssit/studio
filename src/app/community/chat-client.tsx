'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

// Mock data for chat messages
const initialMessages = [
  {
    id: '1',
    author: {
      name: 'Alice',
      avatar: 'https://picsum.photos/seed/alice/40/40',
    },
    text: "Hey everyone! Super excited for the InnovateTech Conference. Who's going?",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    isOwn: false,
  },
  {
    id: '2',
    author: {
      name: 'Bob',
      avatar: 'https://picsum.photos/seed/bob/40/40',
    },
    text: "I'll be there! Can't wait for the AI workshop.",
    timestamp: new Date(Date.now() - 1000 * 60 * 4),
    isOwn: false,
  },
  {
    id: '3',
    author: {
      name: 'User Name',
      avatar: 'https://picsum.photos/100',
    },
    text: "Me too! I'm hoping to learn a lot. Does anyone know if we need to bring our own laptops for the workshop?",
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    isOwn: true,
  },
    {
    id: '4',
    author: {
      name: 'Charlie',
      avatar: 'https://picsum.photos/seed/charlie/40/40',
    },
    text: 'The event page says laptops are required for the hands-on sessions.',
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    isOwn: false,
  },
];

type Message = typeof initialMessages[0];

export function ChatClient() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    // Requires a delay to allow the new message to render
    setTimeout(() => {
        const scrollableViewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
        if (scrollableViewport) {
            scrollableViewport.scrollTo({ top: scrollableViewport.scrollHeight, behavior: 'smooth' });
        }
    }, 100);
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message: Message = {
      id: (messages.length + 1).toString(),
      author: {
        name: 'User Name',
        avatar: 'https://picsum.photos/100',
      },
      text: newMessage,
      timestamp: new Date(),
      isOwn: true,
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  return (
    <Card className="flex flex-col h-full flex-1">
      <CardHeader>
        <h2 className="text-xl font-bold">General Event Discussion</h2>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="h-full flex-1 p-6" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex items-start gap-4',
                  msg.isOwn && 'flex-row-reverse'
                )}
              >
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={msg.author.avatar} />
                  <AvatarFallback>
                    {msg.author.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    'max-w-md rounded-lg p-3',
                    msg.isOwn
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <p className="font-bold text-sm mb-1">{msg.author.name}</p>
                  <p className="text-sm">{msg.text}</p>
                   <p className="text-xs text-right mt-1 opacity-70">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
          />
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
