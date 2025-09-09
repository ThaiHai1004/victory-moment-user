import AwardDetail from "@/components/layout/AwardDetail";

export default async function AwardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <AwardDetail id={id} />;
}
