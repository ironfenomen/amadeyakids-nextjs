import type { Metadata } from "next";
import styles from "./service.module.css";

const url = "https://amadeyakids.ru/detskaya-dermatologiya/";
const title = "Детский дерматолог в Ставрополе — приём 3000 ₽ | Амадея Кидс";
const description = "Детский дерматолог Фоменко Оксана Анатольевна: первичный приём 3000 ₽, возраст 0–18 лет. Амадея Кидс, ул. 45 Параллель, 26. Заявка на запись и телефон.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: "index, follow, max-snippet:-1, max-image-preview:large",
  openGraph: { title, description, url, siteName: "Амадея Кидс", locale: "ru_RU", type: "website" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: "Детский дерматолог в Ставрополе", description, inLanguage: "ru-RU", breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: "https://amadeyakids.ru/" },
      { "@type": "ListItem", position: 2, name: "Детская дерматология", item: url },
    ] },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <article id="dermatology" className={styles.service}>
        <nav aria-label="Хлебные крошки" className={styles.breadcrumb}>
          <a href="/">Главная</a><span aria-hidden="true"> / </span><span>Детская дерматология</span>
        </nav>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Амадея Кидс · Ставрополь</p>
          <h1>Детский дерматолог в Ставрополе</h1>
          <p className={styles.intro}>Консультация по вопросам кожи, волос и ногтей у детей. Фоменко Оксана Анатольевна — детская клиника на улице 45 Параллель, 26. Время и возможность приёма уточняет администратор.</p>
          <div className={styles.facts} aria-label="О приёме">
            <div><span>Первичный приём</span><strong>3000 ₽</strong></div>
            <div><span>Детский приём</span><strong>0–18 лет</strong></div>
            <div><span>Продолжительность по записи</span><strong>30 минут</strong></div>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href="#dermatology-booking">Оставить заявку на запись</a>
            <a className={styles.secondary} href="tel:+79886271777">Позвонить: +7 (988) 627-17-77</a>
          </div>
          <p className={styles.note}>Заявка не бронирует время автоматически: администратор свяжется с вами и согласует приём.</p>
        </header>

        <section className={styles.card} aria-labelledby="dermatology-doctor">
          <a href="/dermatolog-fomenko-oksana-anatolev/" className={styles.doctorPhoto}>
            <img src="/redesign/fomenko-portrait-676.png" width="340" height="397" alt="Фоменко Оксана Анатольевна — дерматолог клиники Амадея Кидс" loading="lazy" decoding="async" />
          </a>
          <div className={styles.doctorDetails}>
            <p className={styles.eyebrow}>Ваш специалист</p>
            <h2 id="dermatology-doctor">Фоменко Оксана Анатольевна</h2>
            <p>Детский дерматолог. Детский приём в «Амадея Кидс» — от рождения до 18 лет.</p>
            <a className={styles.doctorLink} href="/dermatolog-fomenko-oksana-anatolev/">Страница врача <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="dermatology-reasons">
          <h2 id="dermatology-reasons">С какими вопросами обращаются</h2>
          <p>Детский дерматолог занимается заболеваниями кожи, волос и ногтей. Поводом для консультации могут быть:</p>
          <ul className={styles.list}>
            <li>сыпь, зуд, покраснение, сухость и шелушение кожи;</li>
            <li>повторяющиеся высыпания, в том числе при атопическом дерматите, и вопросы ухода за кожей;</li>
            <li>угревая сыпь у подростка;</li>
            <li>изменения ногтей, кожи головы или выпадение волос;</li>
            <li>изменение родинки или другого образования на коже.</li>
          </ul>
          <p>По внешнему виду сыпи нельзя надёжно установить её причину самостоятельно: похожие проявления бывают при разных состояниях. На консультации врач оценит жалобы и определит дальнейшие действия.</p>
        </section>

        <section className={styles.section} aria-labelledby="dermatology-consultation">
          <h2 id="dermatology-consultation">Как обычно проходит консультация</h2>
          <p>Врач расспрашивает родителя и ребёнка: когда появились изменения, как они развивались, что беспокоит и какие средства уже применялись. Затем осматривает кожу и проблемные участки; при необходимости — волосы и ногти.</p>
          <p>По итогам осмотра врач объясняет предполагаемую причину симптомов и обсуждает план помощи: уход, лечение по показаниям, необходимость уточняющих обследований или повторной консультации. Не во всех случаях диагноз можно уточнить за один визит.</p>
          <p>Родитель получает рекомендации по дальнейшим действиям и может задать вопросы об уходе, применении назначенных средств и наблюдении. Исследования и процедуры не назначаются всем подряд; их необходимость и стоимость обсуждаются отдельно.</p>
        </section>

        <section className={styles.section} aria-labelledby="dermatology-preparation">
          <h2 id="dermatology-preparation">Как подготовиться</h2>
          <ul className={styles.list}>
            <li>Вспомните, когда начались симптомы и как они менялись.</li>
            <li>Подготовьте список лекарств и средств для кожи, которые получает ребёнок, а также прежние назначения и результаты обследований, если они есть.</li>
            <li>Если высыпания меняются или исчезают, покажите врачу их фотографии в разные дни.</li>
            <li>Выберите удобную одежду, которая позволит осмотреть беспокоящий участок.</li>
          </ul>
          <p>Не отменяйте назначенные препараты самостоятельно. Если нужно уточнить применение средств перед осмотром, обсудите это с лечащим врачом. Требования к документам и сопровождению ребёнка уточните при согласовании записи.</p>
        </section>

        <section className={styles.section} aria-labelledby="dermatology-price">
          <h2 id="dermatology-price">Стоимость и условия записи</h2>
          <div className={styles.priceRow}><span>Первичный приём дерматолога Фоменко О.А.</span><strong>3000 ₽</strong></div>
          <p>Цена и продолжительность сверены с каталогом записи клиники 25 ноября 2026 года. Стоимость повторного приёма, дополнительных услуг и ближайшее свободное время уточните у администратора до записи.</p>
          <p>При обращении назовите возраст ребёнка, специалиста и сообщите, нужен первичный или повторный приём.</p>
        </section>

        <section className={styles.section} aria-labelledby="dermatology-steps">
          <h2 id="dermatology-steps">Как записаться</h2>
          <ol className={styles.steps}>
            <li><strong>Оставьте контакт.</strong> Заполните форму ниже или позвоните в клинику.</li>
            <li><strong>Согласуйте приём.</strong> Уточните время, стоимость и организационные вопросы у администратора.</li>
            <li><strong>Приходите по адресу.</strong> Ставрополь, ул. 45 Параллель, д. 26. <a href="/contacts/">Контакты и схема проезда</a>.</li>
          </ol>
        </section>

        <section id="dermatology-booking" className={styles.booking} aria-labelledby="dermatology-booking-title">
          <div>
            <p className={styles.eyebrow}>Обратный звонок</p>
            <h2 id="dermatology-booking-title">Заявка на запись к дерматологу</h2>
            <p>Оставьте имя и телефон. Во время звонка сообщите, что хотите записать ребёнка к Фоменко Оксане Анатольевне.</p>
            <p>Можно связаться с клиникой напрямую: <a href="tel:+79886271777">+7 (988) 627-17-77</a>.</p>
          </div>
          <div>
            <div className="modal-error" id="inline-modal-error" role="alert" />
            <form className={`ym-hide-content ${styles.form}`} id="inline-callback-form" noValidate>
              <div className="form-row text">
                <label htmlFor="inline-name">Ваше имя *</label>
                <input className="ym-disable-keys ym-hide-content" id="inline-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="form-row text">
                <label htmlFor="inline-phone">Номер телефона *</label>
                <input className="ym-disable-keys ym-hide-content" id="inline-phone" name="phone" type="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" required />
              </div>
              <div className={`modal-checkbox ${styles.consent}`}>
                <input className="ym-disable-keys ym-hide-content" id="inline-privacy" name="privacy_agreement" type="checkbox" required />
                <label htmlFor="inline-privacy">Я принимаю <a href="/privacy-policy/" target="_blank" rel="noopener">политику конфиденциальности</a>.</label>
              </div>
              <button type="submit" className={`modal-submit ${styles.submit}`}>Отправить заявку</button>
              <p className={styles.note}>Не указывайте медицинские сведения в форме. Время приёма подтвердит администратор.</p>
            </form>
            <div id="inline-modal-success" className={styles.success} style={{ display: "none" }} role="status">
              <strong>Заявка отправлена.</strong><p>Ожидайте звонка администратора для согласования записи.</p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="dermatology-questions">
          <h2 id="dermatology-questions">Вопросы родителей</h2>
          <h3>Нужно ли заранее сдавать анализы?</h3>
          <p>Необходимость обследований определяет врач после оценки жалоб и осмотра. Если результаты уже есть, возьмите их с собой — это поможет избежать ненужного повторения.</p>
          <h3>Можно ли прийти, если сыпь к дню приёма прошла?</h3>
          <p>Если проблема повторяется или остаются вопросы, расскажите об этом врачу и покажите фотографии прежних проявлений. По фото не всегда можно поставить диагноз, но они помогают понять изменения.</p>
          <h3>Можно ли выбрать время в этой форме?</h3>
          <p>Нет. Это заявка на обратный звонок, а не подтверждённая запись. Подходящее время вы согласуете с администратором.</p>
          <h3>Как узнать стоимость повторного приёма?</h3>
          <p>Позвоните в клинику и уточните условия повторной консультации у выбранного врача. Цена 3000 ₽ на этой странице относится к первичному приёму Фоменко О.А.</p>
          <h3>Где проходит приём?</h3>
          <p>Детская клиника «Амадея-Кидс»: Ставрополь, ул. 45 Параллель, д. 26. <a href="/contacts/">Как добраться</a>.</p>
        </section>
      </article>
    </>
  );
}
