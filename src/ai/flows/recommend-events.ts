// Recommend events to the user.
'use server';
/**
 * @fileOverview Recommends events to the user based on their interests and past registrations.
 *
 * - recommendEvents - A function that recommends events to the user.
 * - RecommendEventsInput - The input type for the recommendEvents function.
 * - RecommendEventsOutput - The return type for the recommendEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendEventsInputSchema = z.object({
  userInterests: z
    .string()
    .describe('A comma separated list of user interests e.g. tech,sports,music'),
  pastRegistrations: z
    .string()
    .describe('A comma separated list of past registered events.'),
});
export type RecommendEventsInput = z.infer<typeof RecommendEventsInputSchema>;

const RecommendEventsOutputSchema = z.object({
  recommendedEvents: z
    .string()
    .describe('A comma separated list of recommended events.'),
});
export type RecommendEventsOutput = z.infer<typeof RecommendEventsOutputSchema>;

export async function recommendEvents(input: RecommendEventsInput): Promise<RecommendEventsOutput> {
  return recommendEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendEventsPrompt',
  input: {schema: RecommendEventsInputSchema},
  output: {schema: RecommendEventsOutputSchema},
  prompt: `You are an event recommendation system.  Given a users interests and past registrations, recommend events to them.

User Interests: {{{userInterests}}}
Past Registrations: {{{pastRegistrations}}}

Recommend events relevant to their interests and past registrations.`,
});

const recommendEventsFlow = ai.defineFlow(
  {
    name: 'recommendEventsFlow',
    inputSchema: RecommendEventsInputSchema,
    outputSchema: RecommendEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
