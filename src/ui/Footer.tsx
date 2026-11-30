import { Icon } from './Icon'

const LINKEDIN = 'https://www.linkedin.com/in/mustafaegemensahinn'

/** Credit line shown at the bottom of every page. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span>
          <strong>METE Learning</strong> · <span className="site-footer-name">Created by Mustafa Egemen Şahin · 2026</span>
        </span>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="site-footer-link">
          LinkedIn <Icon name="external" size={16} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  )
}
