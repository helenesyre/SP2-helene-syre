import { routes } from './routes.js';
import { pageNotFound } from '../../../pages/pageNotFound.js';
import { renderNavbar } from '../components/navigation/navbar.js';
import { renderIcons } from '../utils/icons.js';
import { renderCta } from '../components/cta/cta.js';
import loader from '../utils/loader.js';

/**
 * Initializes the client-side router and listens for route changes.
 * Renders the matching view or a 404 page if no route matches.
 */
export function router() {
  async function renderRoute() {
    const hash = window.location.hash || '#/';
    const app = document.getElementById('app');

    // Find matching route
    const route = routes.find(route => route.path.test(hash));

    if (route) {
      document.title = route.title || 'Nudge';
      try {
        app.innerHTML = loader();
        const content = await route.view();
        app.innerHTML = content;
      } catch (error) {
        app.innerHTML = pageNotFound();
      }
    } else {
      app.innerHTML = pageNotFound();
    }

    renderNavbar();
    renderCta();
    renderIcons();
  }

  async function handleRoute() {
    await renderRoute();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('load', handleRoute);
  window.addEventListener('reloadRoute', renderRoute);
}