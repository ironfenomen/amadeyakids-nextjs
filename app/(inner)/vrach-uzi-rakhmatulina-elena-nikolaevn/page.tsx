import PhysicianProfile, { profileMetadata } from "@/app/components/physician/PhysicianProfile";
import profile from "@/lib/physicians/vrach-uzi-rakhmatulina-elena-nikolaevn.json";

export const metadata = profileMetadata(profile);

export default function Page() {
  return <PhysicianProfile profile={profile} />;
}
