export interface TimeRange {
  startTime: string; // e.g. "09:00:00"
  endTime: string;   // e.g. "12:00:00"
}

export interface AvailabilitySlot {
  date: string;               // e.g. "2025-07-01"
  timeRanges: TimeRange[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  type: 'ROOM' | 'EVENT';
  availabilitySlots: AvailabilitySlot[];
  createdByUserId?: string | null;
}