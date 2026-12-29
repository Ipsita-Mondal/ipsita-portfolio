import { Story } from "@/components/story/story";
import { getContributions } from "@/lib/github";

// Re-generate hourly so the new tree keeps growing with new contributions.
export const revalidate = 3600;

export default async function Home() {
  return <Story data={await getContributions()} />;
}
