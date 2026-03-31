'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ROUTES, BUS_TYPES } from '@/lib/bookingUtils';
import { BookingFormData } from '@/lib/types';

interface BookingFormProps {
  onSubmit: (formData: BookingFormData) => void;
  isLoading?: boolean;
}

export default function BookingForm({ onSubmit, isLoading = false }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    from: '',
    to: '',
    journeyDate: '',
    busType: 'seater',
    passenger: {
      name: '',
      email: '',
      phone: '',
      idProof: 'passport',
      idProofNumber: '',
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleRouteChange = (field: 'from' | 'to', value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePassengerChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, passenger: { ...prev.passenger, [field]: value } }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.from) newErrors.from = 'Please select departure city';
    if (!formData.to) newErrors.to = 'Please select destination city';
    if (formData.from === formData.to && formData.from) newErrors.to = 'Must be different from departure';
    if (!formData.journeyDate) newErrors.journeyDate = 'Please select journey date';
    if (!formData.passenger.name) newErrors.name = 'Name is required';
    if (!formData.passenger.email) newErrors.email = 'Email is required';
    if (formData.passenger.email && !formData.passenger.email.includes('@')) newErrors.email = 'Enter a valid email';
    if (!formData.passenger.phone) newErrors.phone = 'Phone is required';
    if (formData.passenger.phone && !/^\d{10}$/.test(formData.passenger.phone)) newErrors.phone = 'Phone must be 10 digits';
    if (!formData.passenger.idProofNumber) newErrors.idProofNumber = 'ID proof number is required';
    const selectedDate = new Date(formData.journeyDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (formData.journeyDate && selectedDate < today) newErrors.journeyDate = 'Date cannot be in the past';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) onSubmit(formData);
  };

  const fieldCls = (err?: string) =>
    `bg-slate-800/60 border text-slate-100 placeholder-slate-500 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 ${
      err ? 'border-red-500/60' : 'border-slate-700'
    }`;

  return (
    <div className="glass-card p-8 slide-in">
      {/* Header */}
      <div className="mb-8">
        <p className="section-label mb-2">Step 1</p>
        <h2 className="text-2xl font-bold text-white">Plan Your Journey</h2>
        <p className="text-slate-400 text-sm mt-1">Fill in your travel details to find available buses</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Trip Details */}
        <div className="space-y-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center">
              <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-slate-200 text-sm">Trip Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* From */}
            <div className="space-y-2">
              <Label htmlFor="from" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">From</Label>
              <Select value={formData.from} onValueChange={(v) => handleRouteChange('from', v)}>
                <SelectTrigger id="from" className={fieldCls(errors.from)}>
                  <SelectValue placeholder="Select departure city" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-slate-100">
                  {ROUTES.map(r => <SelectItem key={r.value} value={r.value} className="hover:bg-slate-700">{r.label}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.from && <p className="text-xs text-red-400">{errors.from}</p>}
            </div>

            {/* To */}
            <div className="space-y-2">
              <Label htmlFor="to" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">To</Label>
              <Select value={formData.to} onValueChange={(v) => handleRouteChange('to', v)}>
                <SelectTrigger id="to" className={fieldCls(errors.to)}>
                  <SelectValue placeholder="Select destination city" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-slate-100">
                  {ROUTES.map(r => <SelectItem key={r.value} value={r.value} className="hover:bg-slate-700">{r.label}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.to && <p className="text-xs text-red-400">{errors.to}</p>}
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Journey Date</Label>
              <Input
                id="date" type="date"
                value={formData.journeyDate}
                onChange={(e) => setFormData(prev => ({ ...prev, journeyDate: e.target.value }))}
                className={fieldCls(errors.journeyDate)}
              />
              {errors.journeyDate && <p className="text-xs text-red-400">{errors.journeyDate}</p>}
            </div>

            {/* Bus Type */}
            <div className="space-y-2">
              <Label htmlFor="busType" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Bus Type</Label>
              <Select value={formData.busType} onValueChange={(v: any) => setFormData(prev => ({ ...prev, busType: v }))}>
                <SelectTrigger id="busType" className={fieldCls()}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-slate-100">
                  {BUS_TYPES.map(t => <SelectItem key={t.value} value={t.value} className="hover:bg-slate-700">{t.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

        {/* Passenger Details */}
        <div className="space-y-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-7 h-7 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-slate-200 text-sm">Passenger Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Full Name</Label>
              <Input id="name" value={formData.passenger.name} onChange={(e) => handlePassengerChange('name', e.target.value)}
                className={fieldCls(errors.name)} placeholder="Enter your full name" />
              {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Email</Label>
              <Input id="email" type="email" value={formData.passenger.email} onChange={(e) => handlePassengerChange('email', e.target.value)}
                className={fieldCls(errors.email)} placeholder="your@email.com" />
              {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Phone</Label>
              <Input id="phone" value={formData.passenger.phone} onChange={(e) => handlePassengerChange('phone', e.target.value)}
                className={fieldCls(errors.phone)} placeholder="10-digit phone number" maxLength={10} />
              {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="idProof" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">ID Proof</Label>
              <Select value={formData.passenger.idProof} onValueChange={(v) => handlePassengerChange('idProof', v)}>
                <SelectTrigger id="idProof" className={fieldCls()}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-slate-100">
                  <SelectItem value="passport" className="hover:bg-slate-700">Passport</SelectItem>
                  <SelectItem value="aadhar" className="hover:bg-slate-700">Aadhar</SelectItem>
                  <SelectItem value="license" className="hover:bg-slate-700">Driving License</SelectItem>
                  <SelectItem value="pan" className="hover:bg-slate-700">PAN Card</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="idProofNumber" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">ID Proof Number</Label>
              <Input id="idProofNumber" value={formData.passenger.idProofNumber} onChange={(e) => handlePassengerChange('idProofNumber', e.target.value)}
                className={fieldCls(errors.idProofNumber)} placeholder="Enter ID proof number" />
              {errors.idProofNumber && <p className="text-xs text-red-400">{errors.idProofNumber}</p>}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 rounded-xl font-semibold text-white text-sm btn-gradient disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Processing...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Continue to Seat Selection
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
