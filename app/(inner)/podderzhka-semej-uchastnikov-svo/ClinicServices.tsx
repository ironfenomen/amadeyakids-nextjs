import initiator from "@/lib/physicians/kirchanova-yuliya-stanislavovna.json";
import { clinic } from "@/lib/profile-clinic";
import gastroenterologist from "@/lib/physicians/shemyakina-vera-nikolaevna.json";
import psychiatrist from "@/lib/physicians/vrach-psikhiatr-kron-elena-ivanovna.json";

export default function ClinicServices() {
  return <section className="section" id="clinic-services"><h2>Дополнительные услуги для детей</h2>
    <p className="lead">В филиале на 45-й Параллели, 26 доступны также услуги по обычному прайсу. Скидка 10% действует на приёмы из раздела <a href="#fees">«Детские специалисты и цены»</a>.</p>
    <dl className="clinic-options">
      <div><dt><a href="/detskaya-gastroentorologiya-v-stavropole/">Гастроэнтерология для подростков</a></dt><dd>С жалобами на пищеварение в возрасте 15–17 лет можно обратиться к Вере Николаевне Шемякиной. <a href={gastroenterologist.path + "#service-7294"}>Приём детского гастроэнтеролога</a> — 2 500 ₽.</dd></div>
      <div><dt>Консультация психиатра-нарколога</dt><dd>Подростки с 14 лет могут обратиться к Елене Ивановне Крон по вопросам употребления алкоголя и других веществ. <a href={psychiatrist.path + "#service-5215"}>Очный приём</a> — 2 500 ₽. Время приёма для подростка уточните у администратора клиники.</dd></div>
      <div><dt>Анализы для детей</dt><dd>В процедурном кабинете берут кровь у детей с рождения. Исследование выполняет лаборатория «Литех», взятие крови оплачивается отдельно. <a href="/contacts/">Уточнить подготовку и часы приёма</a>.</dd></div>
    </dl>
    <div className="family-allergy" id="allergy">
      <div className="family-doctor">
        <a href={initiator.path}><img src={initiator.photo + "-240.webp"} loading="lazy"
          width="72" height="96" alt={initiator.name}/></a>
        <div><p>Инициатор программы «Амадея. Рядом с вами»</p><a href={initiator.path}>{initiator.name}</a></div>
      </div>
      <h3><a href="/detskij-allergolog-immunolog-v-stavropole/">Аллергология и иммунология</a></h3>
      <p>Юлия Станиславовна — аллерголог-иммунолог. Запись детей к ней на 45-й Параллели, 26 пока не открыта онлайн. Возможность консультации для ребёнка, возраст и стоимость уточните у администратора клиники.</p>
      <a className="family-contact" href={clinic.tel}>Уточнить возможность приёма · {clinic.phone}</a>
    </div>
  </section>;
}
