import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { GoogleIcon } from '@/components/icons/google-icon';
import { Logo } from '@/components/icons/logo';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
           <Logo className="mx-auto h-10 w-10 text-primary" />
          <CardTitle className="text-3xl font-headline">Welcome Back</CardTitle>
          <CardDescription className="font-serif">
            Sign in to continue to GlamCam
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button variant="outline">
            <GoogleIcon className="mr-2 h-4 w-4" />
            Sign in with Google
          </Button>
          <div className="relative">
            <Separator />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 transform">
              <span className="bg-card px-2 text-xs uppercase text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" />
          </div>
           <Button className="w-full">Sign In</Button>
        </CardContent>
        
        <div className="mt-4 p-6 pt-0 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link href="#" className="underline text-primary">
            Sign up
          </Link>
        </div>
      </Card>
    </div>
  );
}
