import { company, emailLink, photoCredits } from "@/app/company";
import { Brand } from "@/components/Header/Header";

export function ContactSection({ subject = "Запрос по услугам ЕМ ГРУПП" }: { subject?: string }) {
  return (
    <section id="contacts" className="contact-section" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <p className="eyebrow">Контакты</p>
          <h2 id="contact-title">Обсудим вашу задачу</h2>
          <p className="contact-copy">Расскажите, какое оборудование или услуги нужны. Если есть спецификация, приложите её к письму.</p>
          <a className="button button-primary" href={emailLink(subject)}>Написать на почту</a>
        </div>
        <address className="contact-details">
          <div>
            <span>Телефон</span>
            <a href={company.phoneHref}>{company.phone}</a>
          </div>
          <div>
            <span>Почта</span>
            <a href={emailLink(subject)}>{company.email}</a>
          </div>
          <div>
            <span>Офис в Тюмени</span>
            <a href={company.mapHref} target="_blank" rel="noopener noreferrer">{company.address}</a>
          </div>
        </address>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-line">
          <Brand />
          <p>Промышленная автоматизация и метрология</p>
        </div>
        <details className="photo-credits">
          <summary>Об иллюстрациях и лицензиях</summary>
          <p>На сайте использованы фотографии оборудования из Wikimedia Commons. Изображения уменьшены и кадрированы при показе.</p>
          <ul>
            {photoCredits.map((photo) => (
              <li key={photo.source}>
                <a href={`https://commons.wikimedia.org/wiki/File:${photo.source}`}>{photo.title}</a>
                {" · "}{photo.author}{" · "}
                <a href={photo.licenseHref}>{photo.license}</a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
