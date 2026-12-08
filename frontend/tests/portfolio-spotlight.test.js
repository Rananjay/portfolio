import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import PortfolioSpotlight from '../src/PortfolioSpotlight.js';

test('Portfolio Spotlight renders a heading, description, and Projects link', () => {
  const html = renderToStaticMarkup(createElement(StaticRouter, { location: '/' }, createElement(PortfolioSpotlight)));
  assert.match(html, /<h2[^>]*>Portfolio Spotlight<\/h2>/);
  assert.match(html, /<p>Explore selected projects[^<]+<\/p>/);
  assert.match(html, /<a[^>]*href="\/projects"[^>]*>View featured projects<\/a>/);
});
