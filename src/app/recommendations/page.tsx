'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { WandSparkles, Loader2 } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { getRecommendationsAction } from './actions';
import type { PersonalizedMakeupRecommendationsOutput } from '@/ai/flows/personalized-makeup-recommendations';

const formSchema = z.object({
  userPreferences: z
    .string()
    .min(10, 'Please describe your preferences in a bit more detail.'),
  trendingLooks: z.string().optional(),
});

export default function RecommendationsPage() {
  const [result, setResult] =
    useState<PersonalizedMakeupRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userPreferences: '',
      trendingLooks: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const recommendations = await getRecommendationsAction(values);
      setResult(recommendations);
    } catch (error) {
      console.error('Failed to get recommendations', error);
      // You could use a toast notification here to show an error
    }
    setIsLoading(false);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-3xl py-8">
          <div className="space-y-4 text-center">
            <WandSparkles className="mx-auto h-12 w-12 text-primary" />
            <h1 className="text-4xl font-headline tracking-tight">
              Discover Your Perfect Look
            </h1>
            <p className="text-muted-foreground font-serif text-lg">
              Let our AI stylist create personalized makeup recommendations just
              for you. Tell us what you like, and we&apos;ll handle the magic.
            </p>
          </div>

          <Card className="mt-8 shadow-lg">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                  <CardTitle className="font-headline">Your Style</CardTitle>
                  <CardDescription className="font-serif">
                    The more details you provide, the better your
                    recommendations will be.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="userPreferences"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>My Makeup Preferences</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., I love a natural look with soft pink lipstick, matte eyeshadows in neutral tones, and a dewy foundation. I usually shop at Sephora and prefer cruelty-free brands."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="trendingLooks"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Trending Looks I&apos;m Interested In (Optional)
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., I've seen the 'latte makeup' trend and I'm curious about 'glass skin'."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading} className="ml-auto">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <WandSparkles className="mr-2 h-4 w-4" />
                    )}
                    Generate Recommendations
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>

          {isLoading && (
            <Card className="mt-8 shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">
                  Finding your recommendations...
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-4 w-3/4 animate-pulse rounded-md bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded-md bg-muted" />
                <div className="h-4 w-5/6 animate-pulse rounded-md bg-muted" />
              </CardContent>
            </Card>
          )}

          {result && (
            <Card className="mt-8 shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">
                  Your Personalized Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-lg max-w-none text-foreground font-serif">
                   {result.recommendations.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
