import { TeamGridView } from "@/components/TeamGridView";

interface TeamPageProps {
  readonly params: Promise<{ name: string }>;
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { name } = await params;
  return <TeamGridView teamName={decodeURIComponent(name)} />;
}
