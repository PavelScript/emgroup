import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header/Header";
import { ContactSection } from "@/components/SiteFooter";
import { emailLink } from "@/app/company";

type ServiceGroup = {
  id: string;
  title: string;
  items: { title: string; description?: string }[];
};

type ServicePageProps = {
  active: "automation" | "metrology";
  label?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  groups: ServiceGroup[];
  inquiry: string;
  requestDetails: string;
  actionLabel: string;
  relatedAction: { href: string; label: string };
};

export default function ServicePage({
  active, label, title, description, image, imageAlt, groups, inquiry, requestDetails, actionLabel, relatedAction,
}: ServicePageProps) {
  return (
    <>
      <Header active={active} />
      <main id="main">
        <section className={`service-hero service-hero-${active}`} aria-labelledby="service-title">
          <div className="shell service-hero-layout">
            <div className="service-hero-copy">
              {label && (
                <nav className="breadcrumbs" aria-label="Путь к странице">
                  <Link href="/">Главная</Link>
                  <span aria-current="page">{label}</span>
                </nav>
              )}
              <h1 id="service-title">{title}</h1>
              <p>{description}</p>
              <div className="actions">
                <a className="button button-primary" href="#contacts">{actionLabel}</a>
                <Link className="button button-outline" href={relatedAction.href}>{relatedAction.label}</Link>
              </div>
            </div>
            <div className="service-hero-photo">
              <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 760px) 100vw, 43vw" />
            </div>
          </div>
        </section>

        <div className="shell section">
          <div className="service-groups">
            {groups.map((group) => (
              <section className="service-group" id={group.id} aria-labelledby={`${group.id}-title`} key={group.id}>
                <h2 id={`${group.id}-title`}>{group.title}</h2>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      {item.description && <p>{item.description}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <aside className="inquiry">
            <div>
              <h2>Что указать в запросе</h2>
              <p>{requestDetails}</p>
            </div>
            <a className="button button-dark" href={emailLink(inquiry)}>Написать на почту</a>
          </aside>
        </div>

        <ContactSection subject={inquiry} />
      </main>
    </>
  );
}
