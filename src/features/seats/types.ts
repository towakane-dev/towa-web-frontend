export interface Seat {
  id: string;
  row: string;
  number: number;
  isTaken: boolean;
}

export interface SeatMap {
  showtimeId: string;
  startTime: string;
  movie: {
    id: string;
    title: string;
  };
  theater: {
    name: string;
    type: string;
    price: number;
  };
  seats: Seat[];
}
