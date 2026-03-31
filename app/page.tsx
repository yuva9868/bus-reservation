'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';
import SeatSelectionGrid from '@/components/SeatSelectionGrid';
import BookingSummary from '@/components/BookingSummary';
import { BookingFormData, BookingSummary as BookingSummaryType, Booking } from '@/lib/types';
import {
  getDistance,
  calculateTravelTime,
  calculateFare,
  calculateTimes,
  autoAssignSeats,
} from '@/lib/bookingUtils';
import { getBookedSeats, addBookedSeats, saveBooking } from '@/lib/storageUtils';
import { useRouter } from 'next/navigation';

type Step = 'form' | 'seats' | 'summary' | 'confirmation';

const STEPS: { key: Step; label: string; icon: string }[] = [
  { key: 'form',         label: 'Details',   icon: '📋' },
  { key: 'seats',        label: 'Seats',     icon: '💺' },
  { key: 'summary',      label: 'Summary',   icon: '📝' },
  { key: 'confirmation', label: 'Confirmed', icon: '✅' },
];

export default function Home() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('form');
  const [formData, setFormData] = useState<BookingFormData | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Set<number>>(new Set());
  const [bookedSeats, setBookedSeats] = useState<Set<number>>(new Set());
  const [summary, setSummary] = useState<BookingSummaryType | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);

  const stepIndex = STEPS.findIndex(s => s.key === currentStep);

  const handleFormSubmit = (data: BookingFormData) => {
    setFormData(data);
    const booked = getBookedSeats(data.from, data.to, data.journeyDate);
    setBookedSeats(booked);
    setSelectedSeats(new Set());
    setCurrentStep('seats');
  };

  const handleSeatToggle = (seatNumber: number) => {
    setSelectedSeats(new Set(selectedSeats));
  };

  const handleAutoAssign = () => {
    if (!formData) return;
    const numSeats = formData.busType === 'sleeper' ? 2 : 4;
    const assigned = autoAssignSeats(numSeats, bookedSeats);
    if (assigned.length > 0) setSelectedSeats(new Set(assigned));
  };

  const handleProceedToSummary = () => {
    if (!formData || selectedSeats.size === 0) return;
    const distance = getDistance(formData.from, formData.to);
    const travelTime = calculateTravelTime(distance);
    const times = calculateTimes(travelTime);
    const farePerSeat = Math.ceil(100 + distance * 2 * (formData.busType === 'sleeper' ? 1.5 : 1));
    const totalFare = calculateFare(distance, formData.busType, selectedSeats.size);
    setSummary({
      passengerName: formData.passenger.name,
      from: formData.from,
      to: formData.to,
      journeyDate: formData.journeyDate,
      busType: formData.busType,
      distance,
      travelTime,
      departureTime: times.departure,
      arrivalTime: times.arrival,
      selectedSeats: Array.from(selectedSeats),
      farePerSeat,
      totalFare,
    });
    setCurrentStep('summary');
  };

  const handleConfirmBooking = () => {
    if (!formData || !summary) return;
    const bookingId = `BUS-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newBooking: Booking = {
      ...summary,
      id: bookingId,
      bookingDate: new Date().toISOString(),
      status: 'confirmed',
    };
    saveBooking(newBooking);
    addBookedSeats(formData.from, formData.to, formData.journeyDate, Array.from(selectedSeats));
    setBooking(newBooking);
    setCurrentStep('confirmation');
  };

  const handleReset = () => {
    setCurrentStep('form');
    setFormData(null);
    setSelectedSeats(new Set());
    setBookedSeats(new Set());
    setSummary(null);
    setBooking(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
        {/* ─── Step Indicator ─── */}
        <div className="flex items-center justify-center mb-12 px-4">
          {STEPS.map((step, index) => {
            const isCompleted = index < stepIndex;
            const isCurrent = index === stepIndex;
            return (
              <div key={step.key} className="flex items-center">
                {/* Step bubble */}
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 shadow-lg
                      ${isCompleted
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-indigo-500/30'
                        : isCurrent
                          ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-indigo-500/30 ring-4 ring-indigo-500/25'
                          : 'bg-slate-800 text-slate-500 border border-slate-700'
                      }`}
                  >
                    {isCompleted ? '✓' : <span className="text-xs">{step.icon}</span>}
                  </div>
                  <span className={`text-[10px] font-semibold uppercase tracking-wider hidden sm:block transition-colors ${isCurrent ? 'text-indigo-400' : isCompleted ? 'text-slate-400' : 'text-slate-600'}`}>
                    {step.label}
                  </span>
                </div>

                {/* Connector */}
                {index < STEPS.length - 1 && (
                  <div className={`step-connector mx-3 ${index < stepIndex ? '' : 'inactive'}`} style={{ width: '60px' }} />
                )}
              </div>
            );
          })}
        </div>

        {/* ─── Form Step ─── */}
        {currentStep === 'form' && (
          <div className="max-w-2xl mx-auto">
            <BookingForm onSubmit={handleFormSubmit} />
          </div>
        )}

        {/* ─── Seats Step ─── */}
        {currentStep === 'seats' && formData && (
          <div className="space-y-6 slide-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SeatSelectionGrid
                  bookedSeats={bookedSeats}
                  selectedSeats={selectedSeats}
                  onSeatToggle={handleSeatToggle}
                  maxSeats={formData.busType === 'sleeper' ? 2 : 4}
                  busType={formData.busType}
                />
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Quick actions */}
                <div className="glass-card p-5">
                  <p className="section-label mb-4">Actions</p>
                  <div className="space-y-3">
                    <button onClick={handleAutoAssign}
                      className="w-full py-2.5 rounded-xl border border-indigo-500/40 text-indigo-300 text-sm font-medium hover:bg-indigo-500/10 hover:border-indigo-400 transition-all duration-200">
                      ✨ Auto Assign Seats
                    </button>
                    <button onClick={() => setSelectedSeats(new Set())} disabled={selectedSeats.size === 0}
                      className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 text-sm font-medium hover:bg-slate-800 hover:border-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200">
                      Clear Selection
                    </button>
                  </div>
                </div>

                {/* Trip summary card */}
                <div className="glass-card p-5">
                  <p className="section-label mb-4">Your Trip</p>
                  <div className="space-y-3">
                    {[
                      { label: 'From', value: formData.from },
                      { label: 'To', value: formData.to },
                      { label: 'Date', value: new Date(formData.journeyDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) },
                      { label: 'Bus Type', value: formData.busType === 'sleeper' ? 'Sleeper' : 'Seater' },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between items-center">
                        <span className="text-xs text-slate-500 uppercase tracking-wider">{label}</span>
                        <span className="text-sm font-semibold text-slate-200">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Nav buttons */}
            <div className="flex justify-between gap-4">
              <button onClick={() => setCurrentStep('form')}
                className="px-6 py-3 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 hover:border-slate-600 transition-all duration-200">
                ← Back
              </button>
              <button onClick={handleProceedToSummary} disabled={selectedSeats.size === 0}
                className="px-8 py-3 rounded-xl font-semibold text-white text-sm btn-gradient disabled:opacity-40 disabled:cursor-not-allowed">
                Continue to Summary →
              </button>
            </div>
          </div>
        )}

        {/* ─── Summary Step ─── */}
        {currentStep === 'summary' && summary && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 slide-in">
            <div className="lg:col-span-2">
              <BookingSummary summary={summary} />
            </div>

            <div className="space-y-4">
              {/* Fare card */}
              <div className="glass-card p-6" style={{ borderColor: 'rgba(34,197,94,0.25)', boxShadow: '0 8px 32px rgba(34,197,94,0.1)' }}>
                <p className="section-label mb-2" style={{ color: '#4ade80' }}>Total Fare</p>
                <p className="text-4xl font-extrabold text-white mb-1">₹{summary.totalFare}</p>
                <p className="text-xs text-slate-400 mb-6">Inclusive of all taxes &amp; fees</p>
                <button onClick={handleConfirmBooking}
                  className="w-full py-3.5 rounded-xl font-bold text-white text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)', boxShadow: '0 4px 20px rgba(34,197,94,0.3)' }}>
                  ✓ Confirm Booking
                </button>
              </div>

              <button onClick={() => setCurrentStep('seats')}
                className="w-full py-3 rounded-xl border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 hover:border-slate-600 transition-all duration-200">
                ← Change Seats
              </button>
            </div>
          </div>
        )}

        {/* ─── Confirmation Step ─── */}
        {currentStep === 'confirmation' && booking && (
          <div className="max-w-lg mx-auto slide-in">
            <div className="glass-card p-10 text-center" style={{ borderColor: 'rgba(99,102,241,0.3)' }}>
              {/* Success icon */}
              <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl pulse-ring float-animation"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}>
                ✓
              </div>

              <h2 className="text-3xl font-extrabold text-white mb-2">Booking Confirmed!</h2>
              <p className="text-slate-400 text-sm mb-8">Your ticket has been successfully booked. Have a great journey! 🎉</p>

              {/* Details grid */}
              <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-5 text-left grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Booking ID', value: booking.id, full: true },
                  { label: 'Journey Date', value: new Date(booking.journeyDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                  { label: 'Booked On', value: new Date(booking.bookingDate).toLocaleDateString('en-IN') },
                  { label: 'Total Amount', value: `₹${booking.totalFare}`, highlight: true },
                ].map(({ label, value, full, highlight }) => (
                  <div key={label} className={full ? 'col-span-2' : ''}>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
                    <p className={`font-semibold text-sm ${highlight ? 'text-emerald-400 text-lg' : 'text-slate-200'} ${full ? 'text-xs font-mono break-all' : ''}`}>{value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={handleReset}
                  className="flex-1 py-3 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 hover:border-slate-600 transition-all duration-200">
                  + Book Another
                </button>
                <button onClick={() => router.push('/bookings')}
                  className="flex-1 py-3 rounded-xl font-semibold text-white text-sm btn-gradient">
                  View Bookings →
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
