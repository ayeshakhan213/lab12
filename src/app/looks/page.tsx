import Image from 'next/image';
import { MoreVertical, Share2, Trash2 } from 'lucide-react';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { placeHolderImages } from '@/lib/placeholder-images';

export default function LooksPage() {
  const savedLooks = placeHolderImages.filter(p => p.id.startsWith('look-'));
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-background/80">
        <div className="container py-8">
          <h1 className="mb-8 text-4xl font-headline tracking-tight">
            My Saved Looks
          </h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {savedLooks.map(look => (
              <Card key={look.id} className="overflow-hidden shadow-lg transition-transform hover:scale-105">
                <CardHeader className="p-0">
                  <Image
                    src={look.imageUrl}
                    alt={look.description}
                    width={400}
                    height={500}
                    className="aspect-[4/5] w-full object-cover"
                    data-ai-hint={look.imageHint}
                  />
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="font-headline text-xl capitalize">
                    {look.description.replace('Saved makeup look with ', '')}
                  </CardTitle>
                </CardContent>
                <CardFooter className="flex justify-end gap-2 p-4 pt-0">
                  <Button variant="ghost" size="sm">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
