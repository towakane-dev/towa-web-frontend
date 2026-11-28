import SeatPage from "@/features/seats/pages/seat-page";

interface PageProps {
  params: Promise<{ id: string; showtimeId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { showtimeId } = await params;
  return <SeatPage showtimeId={showtimeId} />;
}
