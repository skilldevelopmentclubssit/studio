'use server';

/**
 * @fileOverview AI-powered event summary generator.
 *
 * - generateEventSummary - A function that generates a concise and engaging summary of an event.
 * - GenerateEventSummaryInput - The input type for the generateEventSummary function.
 * - GenerateEventSummaryOutput - The return type for the generateEventSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEventSummaryInputSchema = z.object({
  eventName: z.string().describe('The name of the event.'),
  eventDescription: z.string().describe('A detailed description of the event.'),
  eventDateTime: z.string().describe('The date and time of the event.'),
  eventVenue: z.string().describe('The venue where the event will be held.'),
});
export type GenerateEventSummaryInput = z.infer<typeof GenerateEventSummaryInputSchema>;

const GenerateEventSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise and engaging summary of the event.'),
});
export type GenerateEventSummaryOutput = z.infer<typeof GenerateEventSummaryOutputSchema>;

export async function generateEventSummary(input: GenerateEventSummaryInput): Promise<GenerateEventSummaryOutput> {
  return generateEventSummaryFlow(input);
}

const generateEventSummaryPrompt = ai.definePrompt({
  name: 'generateEventSummaryPrompt',
  input: {schema: GenerateEventSummaryInputSchema},
  output: {schema: GenerateEventSummaryOutputSchema},
  prompt: `You are an expert event summarizer. You will be provided with the event details and your job is to create a concise and engaging summary that will attract attendees. The summary should highlight the key aspects of the event and entice people to register.

Event Name: {{{eventName}}}
Event Description: {{{eventDescription}}}
Event Date and Time: {{{eventDateTime}}}
Event Venue: {{{eventVenue}}}

Summary:`, // Ensure this is valid Handlebars syntax
});

const generateEventSummaryFlow = ai.defineFlow(
  {
    name: 'generateEventSummaryFlow',
    inputSchema: GenerateEventSummaryInputSchema,
    outputSchema: GenerateEventSummaryOutputSchema,
  },
  async input => {
    const {output} = await generateEventSummaryPrompt(input);
    return output!;
  }
);
