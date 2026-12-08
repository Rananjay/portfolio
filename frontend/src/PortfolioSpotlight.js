import { createElement as h } from 'react';
import { Link } from 'react-router-dom';

export default function PortfolioSpotlight() {
  return h('section', { className: 'card', 'aria-labelledby': 'portfolio-spotlight-title' },
    h('h2', { id: 'portfolio-spotlight-title' }, 'Portfolio Spotlight'),
    h('p', null, 'Explore selected projects and see the problem each one addresses, the role I played, and the tools I used to build it.'),
    h(Link, { to: '/projects', className: 'text-link' }, 'View featured projects'),
  );
}
