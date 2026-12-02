import PhysicianProfile, { profileMetadata } from "@/app/components/physician/PhysicianProfile";
import profile from "@/lib/physicians/defektolog-zakrevskaya-nelli-gennad.json";

export const metadata = profileMetadata(profile);

export default function Page() {
  return <PhysicianProfile profile={profile} />;
}
