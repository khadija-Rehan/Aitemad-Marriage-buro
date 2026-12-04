'use client';

import {
  Globe,
  HeartHandshake,
  IdCard,
  MessageCircleHeart,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '@/data/siteData';

const ICON_MAP: Record<ServiceItem['iconName'], React.ReactNode> = {
  IdCard: <IdCard size={24} aria-hidden="true" />,
  HeartHandshake: <HeartHandshake size={24} aria-hidden="true" />,
  Users: <Users size={24} aria-hidden="true" />,
  ShieldCheck: <ShieldCheck size={24} aria-hidden="true" />,
  Globe: <Globe size={24} aria-hidden="true" />,
  MessageCircleHeart: <MessageCircleHeart size={24} aria-hidden="true" />,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="services section section-bg"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">What We Offer</p>
          <h2 id="services-title">
            Thoughtful <em>Services</em>
          </h2>
          <p>
            Dignified matrimonial guidance tailored for modern families.
          </p>
        </div>

        <div className="services-grid" role="list">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="service-card reveal-up"
              role="listitem"
            >
              <div className="sc-icon">{ICON_MAP[service.iconName]}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
