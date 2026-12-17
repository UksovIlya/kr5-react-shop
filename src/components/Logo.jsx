import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../utils/siteInfo.js';

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <span className="logo__icon"><Sparkles size={18} /></span>
      {site.name}
    </Link>
  );
}
