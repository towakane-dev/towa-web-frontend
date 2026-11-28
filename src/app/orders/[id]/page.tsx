import TicketDetailPage from "@/features/orders/pages/ticket-detail-page";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <TicketDetailPage orderId={id} />;
}
