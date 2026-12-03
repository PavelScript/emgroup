import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header/Header";
import { ContactSection } from "@/components/SiteFooter";
import { pageMetadata } from "@/app/seo";

const workshopPhoto = {
  path: "/equipment/hero.webp",
  alt: "Оператор работает с сенсорной панелью промышленного станка",
};

export const metadata = pageMetadata({
  path: "/services",
  title: "Услуги КИП и промышленной автоматизации в Тюмени",
  description: "Поверка КИП, проектирование, сборка, пусконаладка и обслуживание шкафов управления, подбор и поставка датчиков, ПЛК и комплектующих.",
  image: workshopPhoto,
});

const services = [
  {
    title: "Поверка и калибровка КИП",
    description: "Первичная и периодическая поверка приборов давления, температуры, уровня и расхода. Калибровка и подбор датчиков.",
    image: "/equipment/sensor.webp",
    alt: "Промышленный преобразователь давления Siemens",
    href: "/#verification",
  },
  {
    title: "Шкафы автоматики",
    description: "Проектируем и собираем шкафы управления, выполняем пусконаладку (ПНР) и обслуживаем действующие шкафы.",
    image: "/equipment/cabinet.webp",
    alt: "Компоненты внутри шкафа автоматики",
    href: "/asutp",
  },
  {
    title: "ПЛК и компоненты",
    description: "Подбираем и поставляем контроллеры, панели оператора, частотные преобразователи и модули ввода-вывода.",
    image: "/equipment/plc.webp",
    alt: "Промышленный контроллер Siemens SIMATIC",
    href: "/asutp#components",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header active="services" />
      <main id="main">
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="hero-visual">
            <Image src={workshopPhoto.path} alt={workshopPhoto.alt} fill priority sizes="(max-width: 760px) 100vw, 55vw" />
          </div>
          <div className="shell hero-layout">
            <div className="hero-content">
              <p className="eyebrow">Инженерная компания · Тюмень</p>
              <h1 id="hero-title">Промышленная автоматизация <span>и метрология</span></h1>
              <p className="hero-description">Проводим поверку КИП, собираем и налаживаем шкафы управления, обслуживаем системы автоматики и поставляем оборудование.</p>
              <div className="actions">
                <a className="button button-primary" href="#contacts">Обсудить задачу</a>
                <a className="button button-outline" href="#services">Смотреть услуги</a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section shell" aria-labelledby="services-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Направления работы</p>
              <h2 id="services-title">Услуги и оборудование</h2>
            </div>
            <p>Для новых объектов и модернизации действующих систем.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <Link className="service-card" href={service.href} key={service.title}>
                <div className="card-photo">
                  <Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="card-link">Подробнее</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="brand-strip" aria-label="Производители контроллеров">
          <div className="shell brand-strip-layout">
            <p>Подбираем контроллеры</p>
            <ul>
              <li>Siemens</li>
              <li>Schneider Electric</li>
              <li>Allen-Bradley</li>
              <li>B&amp;R</li>
              <li>Yokogawa</li>
            </ul>
          </div>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
