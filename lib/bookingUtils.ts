// DSA Implementation: HashMap for route distances
export const ROUTE_DISTANCES: Record<string, number> = {
  'Chennai-Bangalore': 350,
  'Chennai-Hyderabad': 630,
  'Bangalore-Hyderabad': 580,
  'Delhi-Mumbai': 1400,
  'Delhi-Bangalore': 2150,
  'Mumbai-Hyderabad': 700,
  'Kolkata-Delhi': 1500,
  'Mumbai-Chennai': 1280,
  'Bangalore-Chennai': 350,
  'Hyderabad-Bangalore': 580,
};

// Routes for dropdowns
export const ROUTES = [
  { label: 'Chennai', value: 'Chennai' },
  { label: 'Bangalore', value: 'Bangalore' },
  { label: 'Hyderabad', value: 'Hyderabad' },
  { label: 'Delhi', value: 'Delhi' },
  { label: 'Mumbai', value: 'Mumbai' },
  { label: 'Kolkata', value: 'Kolkata' },
];

// Bus types
export const BUS_TYPES = [
  { label: 'Seater (2+2)', value: 'seater' },
  { label: 'Sleeper (2+1)', value: 'sleeper' },
];

// Price per km
const PRICE_PER_KM = 2; // Base price per kilometer
const SEATER_MULTIPLIER = 1; // Seater bus multiplier
const SLEEPER_MULTIPLIER = 1.5; // Sleeper bus multiplier (premium)
const BASE_FARE = 100; // Minimum base fare

// Average speed (km/h)
const AVERAGE_SPEED = 60;

// Seat configuration
export const TOTAL_SEATS = 40;
export const SEATS_PER_ROW = 4;
export const TOTAL_ROWS = Math.ceil(TOTAL_SEATS / SEATS_PER_ROW);

/**
 * DSA: HashMap Implementation - Get distance between two cities
 */
export function getDistance(from: string, to: string): number {
  if (from === to) return 0;
  
  const key = `${from}-${to}`;
  const reverseKey = `${to}-${from}`;
  
  return ROUTE_DISTANCES[key] || ROUTE_DISTANCES[reverseKey] || 0;
}

/**
 * Calculate travel time based on distance
 * Formula: time = distance / average_speed
 */
export function calculateTravelTime(distance: number): number {
  return Math.ceil(distance / AVERAGE_SPEED);
}

/**
 * Calculate fare based on distance and bus type
 * Formula: fare = (base_fare + distance × price_per_km) × multiplier × number_of_seats
 */
export function calculateFare(distance: number, busType: 'seater' | 'sleeper', numSeats: number): number {
  if (distance === 0) return 0;
  
  const multiplier = busType === 'sleeper' ? SLEEPER_MULTIPLIER : SEATER_MULTIPLIER;
  const costPerSeat = BASE_FARE + (distance * PRICE_PER_KM * multiplier);
  
  return Math.ceil(costPerSeat * numSeats);
}

/**
 * Calculate departure and arrival times
 */
export function calculateTimes(travelTime: number, departureTime: string = '06:00'): { departure: string; arrival: string } {
  const [hours, minutes] = departureTime.split(':').map(Number);
  const departureMinutes = hours * 60 + minutes;
  const arrivalMinutes = departureMinutes + (travelTime * 60);
  
  const arrivalHours = Math.floor(arrivalMinutes / 60) % 24;
  const arrivalMins = arrivalMinutes % 60;
  
  return {
    departure: departureTime,
    arrival: `${String(arrivalHours).padStart(2, '0')}:${String(arrivalMins).padStart(2, '0')}`,
  };
}

/**
 * Generate seat matrix (2D Array representation)
 * DSA: 2D Matrix Implementation
 */
export function generateSeatMatrix(rows: number, cols: number): number[][] {
  return Array(rows).fill(null).map(() => Array(cols).fill(0));
}

/**
 * Convert seat number to row and column
 */
export function seatNumberToCoords(seatNumber: number): { row: number; col: number } {
  return {
    row: Math.floor((seatNumber - 1) / SEATS_PER_ROW),
    col: (seatNumber - 1) % SEATS_PER_ROW,
  };
}

/**
 * Convert row and column to seat number
 */
export function coordsToSeatNumber(row: number, col: number): number {
  return row * SEATS_PER_ROW + col + 1;
}

/**
 * DSA: Set Implementation - Check if seat is already booked
 * Booked seats stored as Set for O(1) lookup
 */
export function isSeatsAvailable(seatNumbers: number[], bookedSeats: Set<number>): boolean {
  return seatNumbers.every(seat => !bookedSeats.has(seat));
}

/**
 * DSA: Greedy Algorithm - Auto-assign nearest available seats
 */
export function autoAssignSeats(numSeats: number, bookedSeats: Set<number>): number[] {
  const assignedSeats: number[] = [];
  
  for (let seat = 1; seat <= TOTAL_SEATS && assignedSeats.length < numSeats; seat++) {
    if (!bookedSeats.has(seat)) {
      assignedSeats.push(seat);
    }
  }
  
  return assignedSeats.length === numSeats ? assignedSeats : [];
}

/**
 * DSA: Queue Implementation - Manage booking requests in FIFO order
 */
export class BookingQueue {
  private queue: any[] = [];
  
  enqueue(booking: any): void {
    this.queue.push(booking);
  }
  
  dequeue(): any {
    return this.queue.shift();
  }
  
  isEmpty(): boolean {
    return this.queue.length === 0;
  }
  
  size(): number {
    return this.queue.length;
  }
  
  peek(): any {
    return this.queue[0];
  }
}

/**
 * DSA: Searching Algorithm - Find booked seats in range
 */
export function findBookedSeatsInRange(
  bookedSeats: Set<number>,
  startSeat: number,
  endSeat: number
): number[] {
  const result: number[] = [];
  
  for (let seat = startSeat; seat <= endSeat; seat++) {
    if (bookedSeats.has(seat)) {
      result.push(seat);
    }
  }
  
  return result;
}

/**
 * DSA: Sorting Algorithm - Sort seats in order
 */
export function sortSeats(seats: number[]): number[] {
  return [...seats].sort((a, b) => a - b);
}
