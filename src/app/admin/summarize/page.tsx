import { Header } from '@/components/layout/header';
import { SummarizeForm } from './summarize-form';

export default function SummarizePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="AI Event Summarizer" />
      <main className="flex-1 p-4 md:p-6 lg:p-8 flex items-center justify-center">
        <SummarizeForm />
      </main>
    </div>
  );
}
