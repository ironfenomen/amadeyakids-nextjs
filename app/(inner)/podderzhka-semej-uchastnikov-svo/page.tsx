import type { Metadata } from "next";
import { clinic } from "@/lib/profile-clinic";
import { program, directions, faq } from "./program";
import Flag from "./Flag";
import ClinicServices from "./ClinicServices";
import "./support.css";

const url = clinic.site + program.path;
export const metadata: Metadata = {
  title: program.title, description: program.description, alternates: { canonical: url },
  robots: { index: true, follow: true }, referrer: "no-referrer",
  openGraph: { type: "website", locale: "ru_RU", siteName: clinic.brand, url, title: program.title, description: program.description,
    images: [{ url: clinic.site + "/redesign/mark.webp", alt: clinic.brand }] },
};
const currency = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 });
const graph = { "@context":"https://schema.org", "@graph":[
  { "@type":"MedicalClinic","@id":clinic.site+"/#clinic",name:clinic.name,url:clinic.site,telephone:clinic.phone,
    address:{"@type":"PostalAddress",addressLocality:"Ставрополь",addressCountry:"RU",streetAddress:clinic.street}},
  { "@type":["WebPage","FAQPage"],mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}})),"@id":url,name:program.h1,url,inLanguage:"ru-RU",about:{"@id":clinic.site+"/#clinic"},breadcrumb:{"@id":url+"#breadcrumbs"} },
  { "@type":"BreadcrumbList","@id":url+"#breadcrumbs",itemListElement:[
    {"@type":"ListItem",position:1,name:"Главная",item:clinic.site+"/"},{"@type":"ListItem",position:2,name:"Рядом с вами",item:url}]}
]};
function Book() { return <button type="button" className="primary" data-support-book="" {...program.trigger}>Записаться на приём</button>; }
function FamilyActions() {
  return <div className="program-actions">
    <button className="action-fill" type="button" data-support-book="" {...program.trigger}>Записать ребёнка</button>
    <a className="action-outline" href="#fees">Выбрать специалиста</a>
  </div>;
}
export default function ProgramPage() {
  return <article className="support">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>
    <nav className="trail" aria-label="Хлебные крошки"><a href="/">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Рядом с вами</span></nav>
    <div className="support-hero">
      <div><p className="program-name">Социальная программа «Амадея. Рядом с вами»</p>
        <h1>{program.h1}</h1><p className="intro">{program.intro}</p>
        <div className="actions"><Book/><a href="#conditions">Узнать условия программы</a></div>
      </div><Flag/>
    </div>
    <p className="warning">Имеются противопоказания. Необходима консультация специалиста.</p>
    <section className="section" id="conditions"><h2>Кому адресована программа</h2><p className="lead">{program.audience}</p>
      <p className="lead">Скидка 10% действует на очные платные услуги из раздела «{program.section}». Программой можно пользоваться неоднократно. С другими скидками она не суммируется. Вы сохраняете право на бесплатную медицинскую помощь по программе государственных гарантий.</p>
      <a href="#fees">Посмотреть услуги и цены</a>
    </section>
    <section className="section" id="care-path" aria-labelledby="care-path-title">
      <h2 id="care-path-title">Ваш маршрут к здоровью ребёнка</h2>
      <p className="lead">Можно начать с педиатра или сразу выбрать профильного специалиста. Для получения скидки направление от педиатра не требуется.</p>
      <ol className="care-steps">
        <li><span className="care-number" aria-hidden="true">1</span><h3>Приём педиатра или специалиста</h3><p>Расскажите, что вас беспокоит. Врач осмотрит ребёнка и обсудит с вами его самочувствие, развитие и профилактику.</p></li>
        <li><span className="care-number" aria-hidden="true">2</span><h3>Диагностика по показаниям</h3><p>Если понадобятся анализы или исследования, врач объяснит, что они помогут выяснить и как подготовить ребёнка.</p></li>
        <li><span className="care-number" aria-hidden="true">3</span><h3>Лечение и наблюдение</h3><p>Врач обсудит результаты, даст рекомендации и подскажет, когда стоит прийти на повторный осмотр.</p></li>
      </ol>
      <FamilyActions/>
    </section>
    <section className="section" id="fees" tabIndex={-1} aria-labelledby="fees-title"><h2 id="fees-title">{program.section}</h2><p className="lead">Ставрополь, {clinic.street}. Ниже перечислены услуги со скидкой 10%. Цена указана за один приём или исследование у выбранного специалиста.</p>
      <div className="cards">{directions.map(({doctor,heading,detail,href,linkLabel})=><article key={doctor.path} className="card">
        <h3>{heading}</h3>
        <p className="card-intro">{detail}</p>
        <a className="doctor" href={doctor.path}>
          <img src={doctor.photo + "-240.webp"} width="53" height="66" loading="lazy" alt=""/>
          <span><strong>{doctor.name}</strong><small>{doctor.specialty}</small></span>
        </a>
        <div className="card-links"><a href={href}>{linkLabel}</a>
        </div>
        <div className="card-price"><p>{doctor.service.label}</p>
          <div className="fees"><span>По прайсу<b>{currency.format(doctor.service.price)}</b></span>
            <span>По программе<b>{currency.format(doctor.service.price * .9)}</b></span></div>
        </div>
      </article>)}</div><p><a href={clinic.list}>Все специалисты клиники</a></p>
    </section>
    <ClinicServices/>
    <section className="section"><h2>Как воспользоваться скидкой</h2><ol className="steps"><li>Выберите клинику и специалиста.</li><li>При записи сообщите администратору, что хотите воспользоваться программой. Уточните стоимость выбранной услуги.</li><li>При посещении предъявите документ, подтверждающий право на скидку. Отправлять сканы через форму записи не требуется.</li></ol></section>
    <section className="section faq"><h2>Вопросы о программе</h2>
      {faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section className="final-cta" id="appointment" aria-labelledby="appointment-title">
      <h2 id="appointment-title">Позаботьтесь о здоровье ребёнка</h2>
      <p className="lead">Поможем выбрать педиатра или профильного специалиста и записать ребёнка на приём по программе.</p>
      <FamilyActions/>
      <div className="contact-lines"><a className="contact-phone" href={clinic.tel}>{clinic.phone}</a>
        <span>{clinic.name} · Ставрополь, {clinic.street}</span>
        <div className="contact-links"><a href={clinic.contact}>Контакты и проезд</a><a href={program.otherUrl}>{program.otherName}</a></div>
      </div>
    </section>
  </article>;
}
