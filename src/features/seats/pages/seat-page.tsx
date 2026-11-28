import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api";
import { seatService } from "../services/seat-service";
import { SeatPageHeader } from "../components/seat-page-header";
import { SeatSelection } from "../components/seat-selection";
import type { SeatMap } from "../types";

interface SeatPageProps {
  showtimeId: string;
}

export async function SeatPage({ showtimeId }: SeatPageProps) {
  let seatMap: SeatMap;

  try {
    seatMap = await seatService.getMap(showtimeId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface">
      <SeatPageHeader
        theaterName={seatMap.theater.name}
        startTime={seatMap.startTime}
      />
      <SeatSelection seatMap={seatMap} price={seatMap.theater.price} />
    </div>
  );
}

export default SeatPage;
