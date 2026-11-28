"use client";

import { useState } from "react";
import { MovieDetailSchedule } from "./movie-detail-schedule";
import { MovieDetailBottomBar } from "./movie-detail-bottom-bar";
import type { CinemaSchedule, ScheduleDate } from "../types";

interface MovieDetailInteractiveProps {
  movieId: string;
  minPrice?: number;
  cinemas?: CinemaSchedule[];
  dates?: ScheduleDate[];
}

export function MovieDetailInteractive({
  movieId,
  minPrice = 45000,
  cinemas = [],
  dates = [],
}: MovieDetailInteractiveProps) {
  const [selectedPrice, setSelectedPrice] = useState(minPrice);
  const [hasSelectedShowtime, setHasSelectedShowtime] = useState(false);
  const [selectedShowtimeId, setSelectedShowtimeId] = useState<string>();

  return (
    <>
      <MovieDetailSchedule
        cinemas={cinemas}
        dates={dates}
        onSelectShowtime={(showtimeId, _, __, price) => {
          setSelectedShowtimeId(showtimeId);
          setSelectedPrice(price);
          setHasSelectedShowtime(true);
        }}
      />
      <MovieDetailBottomBar
        movieId={movieId}
        price={selectedPrice}
        hasSelectedShowtime={hasSelectedShowtime}
        showtimeId={selectedShowtimeId}
      />
    </>
  );
}

export default MovieDetailInteractive;
