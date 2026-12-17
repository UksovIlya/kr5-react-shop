import { site } from '../utils/siteInfo.js';

export default function Socials() {
  return (
    <div className="socials">
      {site.socials.map(({ title, url }) => (
        <a key={title} className="button button--secondary" href={url} target="_blank" rel="noreferrer">{title}</a>
      ))}
    </div>
  );
}
