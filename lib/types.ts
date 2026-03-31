export interface Passenger {
  name: string;
  email: string;
  phone: string;
  idProof: string;
  idProofNumber: string;
}

export interface BookingFormData {
  from: string;
  to: string;
  journeyDate: string;
  busType: 'seater' | 'sleeper';
  passenger: Passenger;
}

export interface SeatInfo {
  number: number;
  row: number;
  col: number;
  booked: boolean;
}

export interface BookingSummary {
  passengerName: string;
  from: string;
  to: string;
  journeyDate: string;
  busType: 'seater' | 'sleeper';
  distance: number;
  travelTime: number;
  departureTime: string;
  arrivalTime: string;
  selectedSeats: number[];
  farePerSeat: number;
  totalFare: number;
}

export interface Booking extends BookingSummary {
  id: string;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
}
