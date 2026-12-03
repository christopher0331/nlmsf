import type { Metadata } from "next";
import GivingTuesdayLanding from "@/components/GivingTuesdayLanding";
import { givingTuesdayMetadata } from "@/lib/giving-tuesday";

export const metadata: Metadata = givingTuesdayMetadata("/giving-tuesday/");

export default function GivingTuesdayPage() {
  return <GivingTuesdayLanding />;
}
