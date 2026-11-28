export interface Movie {
  id: string;
  title: string;
  description: string;
  duration: number;
  posterUrl: string;
  ageRating?: string | null;
  releaseYear?: number | null;
  genres?: string[] | null;
  rating?: number | null;
  reviewCount?: number | null;
  audienceScore?: number | null;
  trailerUrl?: string | null;
  trailerDuration?: string | null;
  viewerMilestone?: string | null;
  backdropUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type MovieSummary = Pick<
  Movie,
  "id" | "title" | "duration" | "posterUrl"
>;

export interface CastMember {
  name: string;
  role: string;
  imageUrl: string;
  isDirector?: boolean;
}

export interface ShowtimeOption {
  id: string;
  date?: string;
  time: string;
  isSoldOut?: boolean;
}

export interface CinemaSchedule {
  id: string;
  name: string;
  type: string;
  typeBadgeClass: string;
  distance: string;
  address: string;
  price: number;
  studioName: string;
  seatsAvailable: number;
  audioFormat: string;
  showtimes: ShowtimeOption[];
}

export interface ScheduleDate {
  label: string;
  day: string;
  month: string;
  date: string;
}

export interface MovieDetail extends Movie {
  minPrice?: number;
  cast?: CastMember[];
  cinemas?: CinemaSchedule[];
  dates?: ScheduleDate[];
}
