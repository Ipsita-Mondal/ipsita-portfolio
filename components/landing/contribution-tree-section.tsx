import { getContributions } from "@/lib/github";
import { ContributionTree } from "./contribution-tree";

export async function ContributionTreeSection() {
  return <ContributionTree data={await getContributions()} />;
}
