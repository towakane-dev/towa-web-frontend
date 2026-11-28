import OrderPage from "@/features/orders/pages/order-page";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <OrderPage orderId={id} />;
}
