import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '../utils/siteInfo.js';

export default function ContactList() {
  return (
    <ul className="contact-list">
      <li><Phone size={18} /><a href={site.phoneHref}>{site.phone}</a></li>
      <li><Clock size={18} /><span>{site.hours}</span></li>
      <li><Mail size={18} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
      <li><MapPin size={18} /><span>{site.address}</span></li>
    </ul>
  );
}
