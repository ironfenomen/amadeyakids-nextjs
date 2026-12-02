import PhysicianProfile, { profileMetadata } from "@/app/components/physician/PhysicianProfile";
import profile from "@/lib/physicians/rimikhanova-luiza-rimikhanovna.json";

export const metadata = profileMetadata(profile);

export default function Page() {
  return <PhysicianProfile profile={profile} />;
}
