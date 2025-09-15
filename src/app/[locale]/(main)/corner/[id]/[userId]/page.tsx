import CornerDetail from "@/components/layout/CornerDetail";

export default async function CornerDetailPage({ params }: { params: Promise<{ id: string; userId: string }> }) {
  const { id, userId } = await params;
  return <CornerDetail id={id} userId={userId} />;
}
