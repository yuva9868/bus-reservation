import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <div className="text-6xl font-bold text-blue-600 mb-4">404</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Page Not Found</h1>
          <p className="text-gray-600 mb-6">
            The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track!
          </p>
        </div>

        <div className="space-y-3">
          <Link href="/" className="block">
            <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
              Book a Ticket
            </Button>
          </Link>
          <Link href="/bookings" className="block">
            <Button variant="outline" className="w-full" size="lg">
              View My Bookings
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
