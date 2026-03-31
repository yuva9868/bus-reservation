'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getBookings, cancelBooking, clearAllBookings } from '@/lib/storageUtils';
import { Booking } from '@/lib/types';
import { SEATS_PER_ROW } from '@/lib/bookingUtils';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = () => {
      const allBookings = getBookings();
      setBookings(allBookings);
      setLoading(false);
    };

    loadBookings();
  }, []);

  const handleCancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      setBookings(bookings.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ));
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all bookings? This action cannot be undone.')) {
      clearAllBookings();
      setBookings([]);
    }
  };

  const getSeatCodes = (seats: number[]) => {
    return seats
      .sort((a, b) => a - b)
      .map(seat => {
        const row = Math.floor((seat - 1) / SEATS_PER_ROW);
        const col = (seat - 1) % SEATS_PER_ROW;
        return `${String.fromCharCode(65 + row)}${col + 1}`;
      })
      .join(', ');
  };

  const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled');

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Header />
      
      <main className="flex-1">
        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading your bookings...</p>
          </div>
        ) : bookings.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-xl text-gray-600 mb-4">No bookings yet</p>
              <p className="text-gray-500 mb-6">
                Start your journey by booking a bus ticket today!
              </p>
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Book a Ticket
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Confirmed Bookings */}
            {confirmedBookings.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">Active Bookings</h2>
                  <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                    {confirmedBookings.length}
                  </span>
                </div>

                {confirmedBookings.map(booking => (
                  <Card key={booking.id} className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Journey Info */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Route</p>
                          <p className="font-semibold">
                            {booking.from}
                            <span className="text-gray-400 mx-2">→</span>
                            {booking.to}
                          </p>
                          <p className="text-sm text-gray-600 mt-2">
                            {new Date(booking.journeyDate).toLocaleDateString('en-IN', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </p>
                        </div>

                        {/* Journey Time */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Journey Time</p>
                          <p className="font-semibold text-sm">
                            {booking.departureTime} - {booking.arrivalTime}
                          </p>
                          <p className="text-sm text-gray-600 mt-2">({booking.travelTime}h)</p>
                        </div>

                        {/* Seats & Fare */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Seats</p>
                          <p className="font-semibold text-sm">{getSeatCodes(booking.selectedSeats)}</p>
                          <p className="text-sm text-gray-600 mt-2">
                            {booking.selectedSeats.length} seat(s)
                          </p>
                        </div>

                        {/* Total Fare & Status */}
                        <div className="flex flex-col justify-between">
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Total Fare</p>
                            <p className="font-bold text-lg text-green-600">₹{booking.totalFare}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCancelBooking(booking.id)}
                              className="text-red-600 border-red-300 hover:bg-red-50"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="mt-4 pt-4 border-t text-xs text-gray-600">
                        <p>
                          <strong>Booking ID:</strong> {booking.id}
                        </p>
                        <p>
                          <strong>Booked on:</strong> {new Date(booking.bookingDate).toLocaleDateString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Cancelled Bookings */}
            {cancelledBookings.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">Cancelled Bookings</h2>
                  <span className="bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full">
                    {cancelledBookings.length}
                  </span>
                </div>

                {cancelledBookings.map(booking => (
                  <Card key={booking.id} className="border-l-4 border-l-red-500 opacity-75">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Journey Info */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Route</p>
                          <p className="font-semibold line-through">
                            {booking.from}
                            <span className="text-gray-400 mx-2">→</span>
                            {booking.to}
                          </p>
                          <p className="text-sm text-red-600 mt-2">Cancelled</p>
                        </div>

                        {/* Journey Time */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Journey Time</p>
                          <p className="font-semibold text-sm">
                            {booking.departureTime} - {booking.arrivalTime}
                          </p>
                        </div>

                        {/* Seats */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Seats</p>
                          <p className="font-semibold text-sm">{getSeatCodes(booking.selectedSeats)}</p>
                        </div>

                        {/* Fare */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Total Fare</p>
                          <p className="font-bold text-lg text-gray-400">₹{booking.totalFare}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/" className="flex-1">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Book Another Ticket
                </Button>
              </Link>
              {bookings.length > 0 && (
                <Button
                  onClick={handleClearAll}
                  variant="outline"
                  className="flex-1 text-red-600 border-red-300 hover:bg-red-50"
                >
                  Clear All Bookings
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
      </main>
      
      <Footer />
    </div>
  );
}
