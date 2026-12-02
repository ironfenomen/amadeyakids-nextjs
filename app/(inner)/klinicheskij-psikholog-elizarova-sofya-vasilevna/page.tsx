import type { Metadata } from "next";

const name = "Елизарова Софья Васильевна";
const photo = "/redesign/kids-doc-elizarova-640.webp";
const title = `${name} — клинический психолог «Амадея Кидс»`;
const description = "Клинический психолог, специалист по детской нейрореабилитации, сертифицированный JASPER-инструктор. Приём в клинике «Амадея Кидс» в Ставрополе.";
const canonical = "https://amadeyakids.ru/klinicheskij-psikholog-elizarova-sofya-vasilevna/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, images: [photo], locale: "ru_RU", type: "website" },
};

export default function Page() {
  return (
    <div className="page-content">
      <div className="container">
        <article>
          <header className="entry-header">
            <h1 className="entry-title">{name}</h1>
          </header>
          <div className="entry-content">
            <p><img src={photo} alt={name} width={640} height={854} decoding="async" /></p>
            <p><strong>Клинический психолог, специалист по детской нейрореабилитации, сертифицированный JASPER-инструктор.</strong></p>
            <p>
              Применяет методы когнитивно-поведенческой терапии (КПТ), терапии принятия
              и ответственности (АСТ), игровой терапии и техники эмоциональной регуляции.
            </p>
            <a className="btn-book" href="#" data-kids-modal="1">Записаться</a>
            <h2 style={{ clear: "both" }}>Образование</h2>
            <ul>
              <li>2015 — Ставропольский государственный педагогический институт, бакалавриат по направлению «Психолого-педагогическое образование».</li>
              <li>2023 — Институт прикладной психологии в социальной сфере, профессиональная переподготовка с присвоением квалификации «Клинический психолог» (1560 часов).</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}
