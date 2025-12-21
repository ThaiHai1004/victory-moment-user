import CornerDetail from "@/components/layout/CornerDetail";

export const metadata = {
  title: "Corner Detail | Victory Moment",
};

export default async function CornerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CornerDetail id={id} />;
}
