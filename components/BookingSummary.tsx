'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookingSummary as BookingSummaryType } from '@/lib/types';
import { SEATS_PER_ROW } from '@/lib/bookingUtils';

interface BookingSummaryProps {
  summary: BookingSummaryType;
}

export default function BookingSummary({ summary }: BookingSummaryProps) {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    return `${hours}:${minutes}`;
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

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Booking Summary</CardTitle>
        <CardDescription>Review your booking details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Passenger Info */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Passenger</h3>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">{summary.passengerName}</p>
          </div>
        </div>

        {/* Journey Details */}
        <div>
          <h3 className="font-semibold text-sm mb-3">Journey Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-gray-600">From</p>
              <p className="font-semibold text-sm">{summary.from}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">To</p>
              <p className="font-semibold text-sm">{summary.to}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">Date</p>
              <p className="font-semibold text-sm">
                {new Date(summary.journeyDate).toLocaleDateString('en-IN', {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">Bus Type</p>
              <p className="font-semibold text-sm">
                {summary.busType === 'sleeper' ? 'Sleeper (2+1)' : 'Seater (2+2)'}
              </p>
            </div>
          </div>
        </div>

        {/* Route Information */}
        <div>
          <h3 className="font-semibold text-sm mb-3">Route Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-gray-600">Distance</p>
              <p className="font-semibold text-sm">{summary.distance} km</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">Travel Time</p>
              <p className="font-semibold text-sm">{summary.travelTime} hours</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">Departure</p>
              <p className="font-semibold text-sm">{formatTime(summary.departureTime)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">Arrival</p>
              <p className="font-semibold text-sm">{formatTime(summary.arrivalTime)}</p>
            </div>
          </div>
        </div>

        {/* Seat Information */}
        <div>
          <h3 className="font-semibold text-sm mb-3">Seats</h3>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-900">{getSeatCodes(summary.selectedSeats)}</p>
            <p className="text-xs text-blue-700 mt-2">Total: {summary.selectedSeats.length} seat(s)</p>
          </div>
        </div>

        {/* Fare Details */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 space-y-3">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Fare per seat</span>
              <span className="font-semibold">₹{summary.farePerSeat}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Number of seats</span>
              <span className="font-semibold">×{summary.selectedSeats.length}</span>
            </div>
          </div>
          <div className="pt-3 border-t border-green-200">
            <div className="flex justify-between">
              <span className="font-semibold text-green-900">Total Fare</span>
              <span className="text-2xl font-bold text-green-600">₹{summary.totalFare}</span>
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="text-xs text-gray-600 space-y-2">
          <p>
            ✓ Cancellation allowed up to 24 hours before departure
          </p>
          <p>
            ✓ Please carry a valid ID proof during travel
          </p>
          <p>
            ✓ Reach the boarding point 30 minutes before departure
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
