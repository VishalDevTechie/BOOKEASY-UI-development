export interface BookingRequestDTO {
  serviceId: string;     // use string if your service ID is a UUID
  date: string;          // ISO format: YYYY-MM-DD
  timeRange: {
    startTime: string;   // HH:mm
    endTime: string;     // HH:mm
  };
}


export interface BookingResponseDTO {
  id: string;
  serviceTitle: string;
  date: string;
  start: string;
  end: string;
  basePrice: number;
  status: string; // e.g., "CONFIRMED", "CANCELLED"
}
