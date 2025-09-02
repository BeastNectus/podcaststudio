import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <Card>
            <CardContent className="p-12">
              <div className="text-8xl mb-6">🎙️</div>
              <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
              <p className="text-muted-foreground mb-8">
                Sorry, we couldn&apos;t find the page you&apos;re looking for.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/">
                  <Button>
                    Back to Home
                  </Button>
                </Link>
                <Link href="/upload">
                  <Button variant="outline">
                    Upload Podcast
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
