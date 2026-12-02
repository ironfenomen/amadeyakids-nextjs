import PhysicianProfile, { profileMetadata } from "@/app/components/physician/PhysicianProfile";
import profile from "@/lib/physicians/dermatolog-fomenko-oksana-anatolev.json";

export const metadata = profileMetadata(profile);

export default function Page() {
  return <PhysicianProfile profile={profile} />;
}
