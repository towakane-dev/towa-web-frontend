import PaymentSuccessPage from "@/features/orders/pages/payment-success-page";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <PaymentSuccessPage orderId={id} />;
}
