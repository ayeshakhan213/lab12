import Image from 'next/image';
import {
  Camera,
  Heart,
  Palette,
  Share2,
  Sparkles,
  Layers,
  Paintbrush,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/layout/header';
import { placeHolderImages } from '@/lib/placeholder-images';

const makeupOptions = [
  {
    name: 'Lipstick',
    icon: Sparkles,
    colors: [
      '#D93B58',
      '#C74B86',
      '#9E3A8F',
      '#884D98',
      '#C3242E',
      '#D6604A',
    ],
  },
  {
    name: 'Eyeshadow',
    icon: Palette,
    colors: [
      '#7B5B64',
      '#B07289',
      '#E19DB2',
      '#4D5C6F',
      '#7D8EA0',
      '#A9B8C5',
    ],
  },
  { name: 'Blush', icon: Heart, colors: ['#E6A4B4', '#F3D7CA', '#FFB6C1'] },
  { name: 'Foundation', icon: Layers, colors: ['#F3D7CA', '#E5C6B8', '#D6B5A6'] },
];

export default function Home() {
  const tryOnImage = placeHolderImages.find(p => p.id === 'try-on-1');
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md overflow-hidden rounded-xl border-4 border-primary/20 bg-card shadow-lg">
              <Image
                src={tryOnImage?.imageUrl || "https://picsum.photos/seed/makeup/600/800"}
                alt={tryOnImage?.description || "Woman trying on makeup"}
                width={600}
                height={800}
                className="aspect-[3/4] object-cover"
                data-ai-hint={tryOnImage?.imageHint || "portrait woman"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-full bg-background/80 p-1 px-3 text-sm backdrop-blur-sm">
                  <span className="font-medium">Before</span>
                  <Switch id="before-after" />
                  <span className="font-medium text-primary">After</span>
                </div>
              </div>
            </div>
            <Button size="lg" className="w-full max-w-md">
              <Camera className="mr-2 h-5 w-5" />
              Take a Snapshot
            </Button>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">
                Customize Your Look
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="Lipstick" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  {makeupOptions.map(option => (
                    <TabsTrigger key={option.name} value={option.name}>
                      <option.icon className="mr-1 h-4 w-4" />
                      {option.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {makeupOptions.map(option => (
                  <TabsContent key={option.name} value={option.name}>
                    <div className="mt-6 space-y-6">
                      <div>
                        <Label className="text-lg font-headline">Color</Label>
                        <div className="mt-2 flex flex-wrap gap-3">
                          {option.colors.map(color => (
                            <button
                              key={color}
                              className="h-10 w-10 rounded-full border-2 border-transparent ring-offset-background transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:scale-110 focus:scale-110"
                              style={{ backgroundColor: color }}
                              aria-label={`Color ${color}`}
                            />
                          ))}
                           <button
                              className="h-10 w-10 rounded-full border-2 border-dashed border-muted-foreground/50 bg-transparent flex items-center justify-center text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                              aria-label="Add custom color"
                            >
                              <Paintbrush className="h-5 w-5" />
                            </button>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor={`${option.name}-intensity`} className="text-lg font-headline">
                          Intensity
                        </Label>
                        <Slider
                          id={`${option.name}-intensity`}
                          defaultValue={[50]}
                          max={100}
                          step={1}
                          className="mt-3"
                        />
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline">
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
              <Button>
                <Heart className="mr-2 h-4 w-4" /> Save Look
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
