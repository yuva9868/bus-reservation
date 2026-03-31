import { Booking } from './types';

const BOOKINGS_STORAGE_KEY = 'bus_reservations_bookings';
const BOOKED_SEATS_STORAGE_KEY = 'bus_reservations_booked_seats';

/**
 * Save a booking to local storage
 */
export function saveBooking(booking: Booking): void {
  if (typeof window === 'undefined') return;
  
  try {
    const existingBookings = getBookings();
    existingBookings.push(booking);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(existingBookings));
  } catch (error) {
    console.error('Error saving booking:', error);
  }
}

/**
 * Get all bookings from local storage
 */
export function getBookings(): Booking[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const bookings = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return bookings ? JSON.parse(bookings) : [];
  } catch (error) {
    console.error('Error retrieving bookings:', error);
    return [];
  }
}

/**
 * Clear all bookings from local storage
 */
export function clearAllBookings(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(BOOKINGS_STORAGE_KEY);
    localStorage.removeItem(BOOKED_SEATS_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing bookings:', error);
  }
}

/**
 * Save booked seats for a specific route and date
 */
export function saveBookedSeats(from: string, to: string, date: string, seats: number[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    const key = `${BOOKED_SEATS_STORAGE_KEY}_${from}_${to}_${date}`;
    const seatsSet = new Set(seats);
    localStorage.setItem(key, JSON.stringify(Array.from(seatsSet)));
  } catch (error) {
    console.error('Error saving booked seats:', error);
  }
}

/**
 * Get booked seats for a specific route and date
 */
export function getBookedSeats(from: string, to: string, date: string): Set<number> {
  if (typeof window === 'undefined') return new Set();
  
  try {
    const key = `${BOOKED_SEATS_STORAGE_KEY}_${from}_${to}_${date}`;
    const seats = localStorage.getItem(key);
    return seats ? new Set(JSON.parse(seats)) : new Set();
  } catch (error) {
    console.error('Error retrieving booked seats:', error);
    return new Set();
  }
}

/**
 * Add seats to booked seats for a specific route and date
 */
export function addBookedSeats(from: string, to: string, date: string, newSeats: number[]): void {
  const existingSeats = getBookedSeats(from, to, date);
  newSeats.forEach(seat => existingSeats.add(seat));
  saveBookedSeats(from, to, date, Array.from(existingSeats));
}

/**
 * Reset a specific booking
 */
export function cancelBooking(bookingId: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const bookings = getBookings();
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId ? { ...booking, status: 'cancelled' as const } : booking
    );
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updatedBookings));
  } catch (error) {
    console.error('Error cancelling booking:', error);
  }
}

/**
 * Get bookings for a specific route and date
 */
export function getBookingsForRoute(from: string, to: string, date: string): Booking[] {
  const allBookings = getBookings();
  return allBookings.filter(
    booking =>
      booking.from === from &&
      booking.to === to &&
      booking.journeyDate === date &&
      booking.status === 'confirmed'
  );
}
