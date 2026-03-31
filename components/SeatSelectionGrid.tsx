'use client';

import { SEATS_PER_ROW, TOTAL_SEATS, TOTAL_ROWS } from '@/lib/bookingUtils';

interface SeatSelectionGridProps {
  bookedSeats: Set<number>;
  selectedSeats: Set<number>;
  onSeatToggle: (seatNumber: number) => void;
  maxSeats?: number;
  busType: 'seater' | 'sleeper';
}

export default function SeatSelectionGrid({
  bookedSeats,
  selectedSeats,
  onSeatToggle,
  maxSeats = 4,
  busType,
}: SeatSelectionGridProps) {
  const isMaxReached = selectedSeats.size >= maxSeats;

  const handleSeatClick = (seatNumber: number) => {
    if (bookedSeats.has(seatNumber)) return;
    if (selectedSeats.has(seatNumber)) {
      selectedSeats.delete(seatNumber);
      onSeatToggle(seatNumber);
    } else if (!isMaxReached) {
      selectedSeats.add(seatNumber);
      onSeatToggle(seatNumber);
    }
  };

  const renderSeats = () => {
    const seats = [];
    for (let row = 0; row < TOTAL_ROWS; row++) {
      const rowSeats = [];
      for (let col = 0; col < SEATS_PER_ROW; col++) {
        const seatNumber = row * SEATS_PER_ROW + col + 1;
        if (seatNumber > TOTAL_SEATS) continue;
        const isBooked = bookedSeats.has(seatNumber);
        const isSelected = selectedSeats.has(seatNumber);

        rowSeats.push(
          <button
            key={seatNumber}
            onClick={() => handleSeatClick(seatNumber)}
            disabled={isBooked}
            title={isBooked ? 'Booked' : isSelected ? 'Selected – click to deselect' : `Seat ${seatNumber}`}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200
              ${isBooked ? 'seat-booked' : isSelected ? 'seat-selected' : 'seat-available'}
            `}
          >
            {seatNumber}
          </button>
        );
      }

      seats.push(
        <div key={`row-${row}`} className="flex justify-center gap-3 items-center">
          <span className="text-xs text-slate-500 w-5 text-right font-mono">{String.fromCharCode(65 + row)}</span>
          <div className="flex gap-2">{rowSeats.slice(0, 2)}</div>
          <div className="w-6 flex items-center justify-center">
            <div className="w-px h-8 bg-slate-700" />
          </div>
          <div className="flex gap-2">{rowSeats.slice(2, 4)}</div>
        </div>
      );
    }
    return seats;
  };

  return (
    <div className="glass-card p-6 slide-in">
      {/* Header */}
      <div className="mb-6">
        <p className="section-label mb-1">Step 2</p>
        <h2 className="text-xl font-bold text-white">Choose Your Seats</h2>
        <p className="text-slate-400 text-sm mt-1">
          {busType === 'sleeper' ? 'Sleeper Bus · 2+1 Layout' : 'Seater Bus · 2+2 Layout'} · Select up to {maxSeats} seats
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-6 justify-center mb-6">
        {[
          { cls: 'seat-available', label: 'Available' },
          { cls: 'seat-selected', label: 'Selected' },
          { cls: 'seat-booked', label: 'Booked' },
        ].map(({ cls, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-md flex items-center justify-center text-xs ${cls}`}>•</div>
            <span className="text-slate-400 text-xs">{label}</span>
          </div>
        ))}
      </div>

      {/* Bus shell */}
      <div className="relative rounded-2xl border border-slate-700 bg-slate-900/60 p-6 overflow-hidden">
        {/* Front windshield indicator */}
        <div className="flex justify-center mb-4">
          <div className="px-4 py-1 rounded-full text-xs text-indigo-400 font-semibold border border-indigo-500/30 bg-indigo-500/10">
            🚌 FRONT
          </div>
        </div>

        <div className="flex flex-col gap-3 items-center justify-center">
          {renderSeats()}
        </div>

        <div className="flex justify-center mt-4">
          <div className="px-4 py-1 rounded-full text-xs text-slate-500 font-semibold border border-slate-700 bg-slate-800/60">
            REAR
          </div>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-indigo-500/20 rounded-tl" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-indigo-500/20 rounded-tr" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-indigo-500/20 rounded-bl" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-indigo-500/20 rounded-br" />
      </div>

      {/* Counter */}
      <div className="mt-5 flex items-center justify-between p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
        <div>
          <p className="text-xs text-slate-400">Selected Seats</p>
          <p className="text-white font-bold text-lg">
            {selectedSeats.size > 0
              ? Array.from(selectedSeats).sort((a, b) => a - b).map(s => {
                  const row = Math.floor((s - 1) / SEATS_PER_ROW);
                  const col = (s - 1) % SEATS_PER_ROW;
                  return `${String.fromCharCode(65 + row)}${col + 1}`;
                }).join(', ')
              : '—'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Count</p>
          <p className="text-2xl font-bold glow-text">{selectedSeats.size}<span className="text-sm text-slate-500 font-normal">/{maxSeats}</span></p>
        </div>
      </div>

      {isMaxReached && selectedSeats.size === maxSeats && (
        <p className="text-xs text-emerald-400 text-center mt-2 flex items-center justify-center gap-1">
          <span>✓</span> All seats selected — ready to continue!
        </p>
      )}
    </div>
  );
}
