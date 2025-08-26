import CornerDetail from "@/components/layout/CornerDetail";

export default async function CornerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CornerDetail id={id} />;
}
