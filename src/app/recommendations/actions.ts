'use server';

import { z } from 'zod';
import {
  generatePersonalizedRecommendations,
  type PersonalizedMakeupRecommendationsInput,
} from '@/ai/flows/personalized-makeup-recommendations';

const formSchema = z.object({
  userPreferences: z.string(),
  trendingLooks: z.string().optional(),
});

export async function getRecommendationsAction(
  values: z.infer<typeof formSchema>
) {
  const input: PersonalizedMakeupRecommendationsInput = {
    userPreferences: values.userPreferences,
    trendingLooks:
      values.trendingLooks || 'General current makeup trends',
  };

  const recommendations = await generatePersonalizedRecommendations(input);
  return recommendations;
}
