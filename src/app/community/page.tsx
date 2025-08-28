import { Header } from '@/components/layout/header';
import { ChatClient } from './chat-client';

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Community Chat" />
      <main className="flex-1 flex flex-col p-4 md:p-6 lg:p-8">
        <ChatClient />
      </main>
    </div>
  );
}
