import type { Metadata } from "next";
import { clinic } from "@/lib/profile-clinic";
import "./profile.css";

type Education = { year: number; subject: string; school: string; kind: string; training: boolean };
type Appointment = {
  key: string; specialty: string; label: string; visitType: string; age: string;
  price: number | null; minutes: number | null;
};
type Direction = { href: string; title: string };
type Practice = { title: string; items: string[] };
type Review = { author: string; date: string; text?: string; sections?: { label: string; text: string }[]; source: string };
type Physician = {
  name: string; position?: string; qualifications: string[]; specialties: string[];
  path: string; photo: string; profile: string; booking: string; age: string;
  experience: string | null; education: Education[]; practice: Practice[]; procedures: Appointment[];
  summary: string; preparation?: string; directions: Direction[]; consultationNotes: string[];
  consultations: Appointment[]; featured: string | null; reviews: Review[];
};

const rubles = new Intl.NumberFormat("ru-RU", {
  style: "currency", currency: "RUB", maximumFractionDigits: 0,
});
const plurals = new Intl.PluralRules("ru-RU");
function duration(minutes: number) {
  const form = plurals.select(minutes);
  return minutes + " " + (form === "one" ? "минута" : form === "few" ? "минуты" : "минут");
}

function profileView(p: Physician) {
  const services = [...p.consultations, ...p.procedures];
  const featured = services.find(item => item.key === p.featured);
  const roles = p.specialties.join(", ");
  const specialties = [...p.specialties];
  if (specialties[0] === "психиатр" && specialties.includes("психотерапевт")) {
    specialties.splice(specialties.indexOf("психотерапевт"), 1);
    specialties.splice(1, 0, "психотерапевт");
  }
  const titleRoles = new Map<string, string>();
  for (const specialty of specialties) {
    const field = specialty.replace(/^детский /u, "");
    if (titleRoles.has(field)) continue;
    const label = specialty.replace("врач ультразвуковой диагностики", "врач УЗИ");
    titleRoles.set(field, label);
  }
  const subject = [...titleRoles.values()].slice(0, 2).join(", ");
  const title = p.name + " — " + subject + " в Ставрополе | " + clinic.brand;
  const visit = featured ? [featured.label, featured.price !== null && rubles.format(featured.price),
    featured.minutes && duration(featured.minutes), featured.age].filter(Boolean).join(" · ") : p.age;
  const description = [p.name + " принимает в клинике «" + clinic.brand + "» в Ставрополе.",
    p.summary, visit && visit + "."].filter(Boolean).join(" ");
  return { services, featured, roles, title, description, url: clinic.site + p.path };
}

export function profileMetadata(p: Physician): Metadata {
  const { url, title, description } = profileView(p);
  return { title: { absolute: title }, description, alternates: { canonical: url },
    ...(process.env.AMADEYA_PREVIEW === "1" ? { robots: { index: false, follow: false } } : {}),
    openGraph: { type: "profile", title, description, url, locale: "ru_RU", images: [
      { url: clinic.site + p.photo + "-960.webp", width: 960, height: 1280, alt: p.name },
    ] } };
}

function structuredData(p: Physician, view: ReturnType<typeof profileView>) {
  const { url, title, description, services } = view;
  const person = { "@id": url + "#doctor" }, org = { "@id": clinic.site + clinic.entityPath };
  const crumb = { "@id": url + "#breadcrumb" };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": clinic.site + clinic.websitePath, url: clinic.site + "/", name: clinic.brand, publisher: org },
    { "@type": "MedicalClinic", ...org, name: clinic.name, url: clinic.site + "/", telephone: clinic.phone,
      address: { "@type": "PostalAddress", addressCountry: "RU", addressLocality: "Ставрополь", streetAddress: clinic.street } },
    { "@type": "Person", ...person, name: p.name, jobTitle: p.position || p.specialties, worksFor: org, workLocation: org, url,
      hasOccupation: p.qualifications.map(name => ({ "@type": "Occupation", name })),
      knowsAbout: p.practice.filter(group => group.title).map(group => group.title),
      sameAs: [p.profile], image: clinic.site + p.photo + "-960.webp" },
    { "@type": "WebPage", "@id": url, url, name: title, description, inLanguage: "ru-RU",
      mainEntity: person, publisher: org, isPartOf: { "@id": clinic.site + clinic.websitePath }, breadcrumb: crumb },
    { "@type": "BreadcrumbList", ...crumb, itemListElement: [
      ["Главная", clinic.site + "/"], ["Специалисты", clinic.site + clinic.list], [p.name, url],
    ].map(([name,item],i) => ({ "@type": "ListItem", position: i+1, name, item })) },
    ...services.map(item => {
      const service = { "@id": url + "#" + item.key };
      const details = [item.age, item.minutes && duration(item.minutes)].filter(Boolean).join(" · ");
      return { "@type": "Service", ...service, name: item.label, ...(item.specialty ? { serviceType: item.specialty } : {}),
        provider: person, areaServed: "Ставрополь",
        availableChannel: { "@type": "ServiceChannel", serviceLocation: org,
          servicePhone: { "@type": "ContactPoint", telephone: clinic.phone },
          ...(p.booking ? { serviceUrl: p.booking } : {}) },
        ...(details ? { description: details } : {}),
        ...(item.price !== null ? { offers: { "@type": "Offer", price: item.price, priceCurrency: "RUB",
          seller: org, url, itemOffered: service } } : {}) };
    }),
  ] };
}

function Booking({ booking }: {booking: string}) {
  return <div className="profile-booking"><div className="profile-actions">
    {booking && <a className="v36-btn v36-btn-g" href={booking}>Записаться онлайн</a>}
    <a className="v36-btn v36-btn-p" href={clinic.tel}>Позвонить в клинику</a>
  </div></div>;
}

function Training({ entries }: {entries: Education[]}) {
  return <ol className="training-list">{entries.map((e,i) => <li key={i}>
    <span>{e.year}</span><div>{e.subject}{e.kind && <small>{e.kind}</small>}{e.school && <small>{e.school}</small>}</div>
  </li>)}</ol>;
}

function ServiceRows({ items }: { items: Appointment[] }) {
  return <ul className="profile-service-list">{items.map(item => <li id={item.key} key={item.key}>
    <strong>{item.label}</strong><span>{[item.price !== null && rubles.format(item.price),
      item.minutes && duration(item.minutes), item.age].filter(Boolean).join(" · ")}</span>
  </li>)}</ul>;
}

const reviewDate = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "UTC" });

function PatientReview({ review }: { review: Review }) {
  const [first, ...rest] = review.sections ?? [];
  return <figure className="patient-review"><figcaption className="patient-byline">
    <strong>{review.author}</strong><time dateTime={review.date}>{reviewDate.format(new Date(review.date))}</time></figcaption>
    {first ? <><p className="review-part">{first.label}</p><blockquote>{first.text}</blockquote></> : <blockquote>{review.text}</blockquote>}
    {rest.length > 0 && <details className="review-expand">
      <summary><span className="when-closed">Подробнее об отзыве</span><span className="when-open">Свернуть отзыв</span></summary>
      {rest.map((part, index) => <div key={index}><p className="review-part">{part.label}</p><blockquote>{part.text}</blockquote></div>)}
    </details>}
    <a className="profile-source" href={review.source}>Портал ПроДокторов</a></figure>;
}

export default function PhysicianProfile({ profile: p }: { profile: Physician }) {
  const degree = p.education.filter(e => !e.training), training = p.education.filter(e => e.training);
  const view = profileView(p), featured = view.featured;
  const otherQualifications = p.qualifications.filter(role => !p.specialties.includes(role));
  const [, first, patronymic] = p.name.split(" ");
  const shortName = p.name.split(" ").map((word,i) => i ? word[0] + "." : word).join(" ");
  return <article className="container doctor-profile">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(structuredData(p, view)).replace(/</g,"\\u003c") }} />
    <nav className="profile-trail" aria-label="Хлебные крошки"><a href="/">Главная</a><span aria-hidden="true">/</span>
      <a href={clinic.list}>Специалисты</a><span aria-hidden="true">/</span><span aria-current="page">{shortName}</span></nav>
    <div className="v36-doc profile-hero" data-gx="70%" data-gy="26%" data-ms="1" data-mo=".055">
      <div className="profile-name">{p.position && <p className="profile-role profile-position">{p.position}</p>}
        <p className="profile-role profile-specialties">{view.roles}</p>
        <h1>{p.name}</h1>{p.experience && <p className="profile-experience">Стаж — {p.experience} <a className="profile-source" href={p.profile}>ПроДокторов</a></p>}</div>
      <div className="profile-portrait"><img src={p.photo+"-480.webp"} srcSet={[240,312,480,768,960].map(w=>p.photo+"-"+w+".webp "+w+"w").join(", ")}
        sizes="(max-width: 1140px) min(370px, calc(34vw - 10.2px)), 370px" width="960" height="1280" fetchPriority="high" loading="eager" alt={p.name}/></div>
      <div className="profile-intro"><p className="profile-lead">{p.summary || [first, patronymic, "принимает в клинике «" + clinic.brand + "» на 45-й Параллели."].join(" ")}</p>
        {featured ? <div className="profile-terms"><p>{featured.label}{featured.price !== null && <> <span>—</span> <strong>{rubles.format(featured.price)}</strong></>}</p>
          <p>{["Очно", featured.minutes && duration(featured.minutes), featured.age].filter(Boolean).join(" · ")}</p></div>
          : p.age && <p className="profile-address">{p.age}</p>}
        <p className="profile-address">Ставрополь, {clinic.street}</p><Booking booking={p.booking}/></div>
    </div>
    <div className="profile-details">
      {(p.practice.length > 0 || p.directions.length > 0) && <section className="profile-section" id="napravleniya" data-gx="70%" data-gy="26%" data-ms="1" data-mo=".055">
        <div className="profile-label"><h2>С чем можно обратиться</h2></div><div className="profile-content">
          {p.practice.map(group => <div key={group.title} className="profile-practice-group">{group.title && <h3>{group.title}</h3>}
            <ul className="profile-reasons">{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
          {p.directions.length > 0 && <div className="location-links">{p.directions.map(link =>
            <a key={link.href} className="profile-link" href={link.href}>{link.title}</a>)}</div>}</div></section>}
      {(p.education.length > 0 || otherQualifications.length > 0) && <section className="profile-section" id="obrazovanie" data-gx="50%" data-gy="50%" data-ms="2.1" data-mo=".04">
        <div className="profile-label"><h2>{p.education.length ? "Образование" : "Профессиональные сведения"}</h2></div><div className="profile-content">
          {otherQualifications.length > 0 && <><h3>Другие квалификации</h3><p className="profile-qualifications">{otherQualifications.join(", ")}</p></>}
          {degree.length > 0 && <Training entries={degree}/>}
          {training.length > 0 && <><h3 className="training-heading">Дополнительное обучение</h3><Training entries={training}/></>}
          <a className="profile-source" href={p.profile}>Профиль на ПроДокторов</a></div></section>}
      <section className="profile-section" id="konsultatsiya" data-gx="18%" data-gy="68%" data-ms="1.5" data-mo=".045">
        <div className="profile-label"><h2>Условия приёма</h2></div><div className="profile-content">
          {p.consultationNotes.map(note => <p key={note}>{note}</p>)}
          {p.consultations.length > 0 && <ServiceRows items={p.consultations}/>}
          {p.procedures.length > 0 && <><h3>Процедуры и исследования</h3><ServiceRows items={p.procedures}/></>}
          {p.preparation && <><h3>Как подготовиться</h3><p>{p.preparation}</p></>}
          <p>Чтобы записаться к специалисту, {p.booking && <>выберите время онлайн или </>}позвоните в регистратуру по номеру <a href={clinic.tel}>{clinic.phone}</a>.</p>
        </div></section>
      {p.reviews.length > 0 && <section className="profile-section" id="otzyvy"><div className="profile-label"><h2>Отзывы пациентов</h2></div>
        <div className="profile-content">{p.reviews.slice(0,2).map((r, i) => <PatientReview key={r.source + r.date + i} review={r}/>)}
          {p.reviews.length > 2 && <details className="more-reviews"><summary>Ещё отзывы ({p.reviews.length - 2})</summary>
            {p.reviews.slice(2).map((r, i) => <PatientReview key={r.source + r.date + i} review={r}/>)}</details>}</div></section>}
    </div>
    <section className="profile-place" id="mesto-priema" data-gx="50%" data-gy="78%" data-ms=".95" data-mo=".06">
      <div><h2>Место приёма</h2><p>{clinic.name}<br/>Ставрополь, {clinic.street}</p>
        <div className="location-links"><a className="profile-link" href={clinic.contact}>Клиника на карте</a>
          <a className="profile-link" href={clinic.route}>Построить маршрут</a></div>
        <a className="profile-source" href={p.profile}>Профиль и отзывы на ПроДокторов</a></div>
      <Booking booking={p.booking}/></section>
  </article>;
}
