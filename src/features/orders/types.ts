export interface Order {
  id: string;
  status: "PENDING" | "PAID" | "CANCELLED" | "EXPIRED";
  totalPrice: number;
  expiresAt: string;
  createdAt: string;
  showtime: {
    startTime: string;
    movie: {
      title: string;
      posterUrl: string;
    };
    theater: {
      name: string;
      type: string;
      cinema: {
        name: string;
        city: string;
      };
    };
  };
  seats: Array<{
    seat: {
      row: string;
      number: number;
    };
  }>;
}
