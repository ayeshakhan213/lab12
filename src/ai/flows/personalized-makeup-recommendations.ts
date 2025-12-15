'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized makeup recommendations.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized makeup recommendations based on user preferences and current trends.
 * - PersonalizedMakeupRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - PersonalizedMakeupRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMakeupRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the user\u2019s makeup preferences, including preferred colors, styles, and brands.'),
  trendingLooks: z
    .string()
    .describe('A description of current trending makeup looks and styles.'),
});
export type PersonalizedMakeupRecommendationsInput = z.infer<
  typeof PersonalizedMakeupRecommendationsInputSchema
>;

const PersonalizedMakeupRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of personalized makeup recommendations based on the user\u2019s preferences and current trends.'),
});
export type PersonalizedMakeupRecommendationsOutput = z.infer<
  typeof PersonalizedMakeupRecommendationsOutputSchema
>;

export async function generatePersonalizedRecommendations(
  input: PersonalizedMakeupRecommendationsInput
): Promise<PersonalizedMakeupRecommendationsOutput> {
  return personalizedMakeupRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMakeupRecommendationsPrompt',
  input: {schema: PersonalizedMakeupRecommendationsInputSchema},
  output: {schema: PersonalizedMakeupRecommendationsOutputSchema},
  prompt: `You are a personal makeup assistant. Generate personalized makeup recommendations for the user based on their preferences and current trends.

User Preferences: {{{userPreferences}}}
Trending Looks: {{{trendingLooks}}}

Recommendations:`, // Modified Prompt
});

const personalizedMakeupRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedMakeupRecommendationsFlow',
    inputSchema: PersonalizedMakeupRecommendationsInputSchema,
    outputSchema: PersonalizedMakeupRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
