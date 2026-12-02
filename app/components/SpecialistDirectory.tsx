import DirectoryFilter from "./DirectoryFilter";
import { clinic } from "@/lib/profile-clinic";
import { specialists, type DirectoryEntry } from "@/lib/specialist-directory";
import "./specialist-directory.css";

function specialtyList(values: string[]) {
  const list = values.join(", ");
  return list.charAt(0).toLocaleUpperCase("ru") + list.slice(1);
}

function SpecialistCard({ entry, index }: { entry: DirectoryEntry; index: number }) {
  const { profile, intakeNote } = entry;
  const [surname, ...givenNames] = profile.name.split(" ");
  const sizes = "(max-width: 600px) 106px, (max-width: 1023px) 35vw, 270px";

  return (
    <div className="people-item __line-block-item">
      <a className="directory-profile" href={profile.path} aria-label={`Профиль врача — ${profile.name}`}>
        <div className="people-item-photo">
          <img
            src={`${profile.photo}-480.webp`}
            srcSet={[240, 312, 480, 768].map(width => `${profile.photo}-${width}.webp ${width}w`).join(", ")}
            sizes={sizes} width={480} height={640} alt={profile.name}
            loading={index < 2 ? "eager" : "lazy"} decoding="async"
          />
        </div>
        <div className="people-item-desc">
          <h2 className="people-item-name"><span>{surname}</span>{" "}<span>{givenNames.join(" ")}</span></h2>
          {profile.position && <p className="directory-position">{profile.position}</p>}
          <div className="people-item-spec">
            <span className="directory-specialties">{specialtyList(profile.specialties)}</span>
            {intakeNote && <span className="directory-intake"> · {intakeNote}</span>}
          </div>
        </div>
      </a>
      <div className="directory-actions">
        <a className="v36-btn v36-btn-g" href={profile.booking} aria-label={`Записаться онлайн — ${profile.name}`}>Записаться онлайн</a>
        <a className="directory-phone" href={clinic.tel} aria-label={`Позвонить в клинику — ${profile.name}`}>Позвонить в клинику</a>
      </div>
    </div>
  );
}

export default function SpecialistDirectory() {
  const entries = specialists.map((entry, index) => ({
    path: entry.profile.path,
    roles: entry.profile.specialties,
    card: <SpecialistCard key={entry.profile.path} entry={entry} index={index} />,
  }));
  const options = [...new Set(entries.flatMap(entry => entry.roles))].sort((a, b) => a.localeCompare(b, "ru"));
  return <DirectoryFilter entries={entries} options={options}/>;
}
