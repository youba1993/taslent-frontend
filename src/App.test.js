import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

test.each([
  ['/', 'Bienvenue au village de Taslent'],
  ['/village', 'Nos Valeurs'],
  ['/vielocale', 'Nos Projets'],
  ['/clubs', 'Associations'],
  ['/acctualite', /Pour découvrir nos dernières actualités/],
  ['/contact', 'Envoyez-nous vos messages'],
  ['/term', /Conditions d'utilisation de/],
  ['/privacy', /Politique de confidentialité de/],
  ['/inconnue', 'Page introuvable'],
])('%s renders its page', (path, text) => {
  renderAt(path);
  expect(screen.getByText(text)).toBeInTheDocument();
});

test('footer links to sections that exist on their page', () => {
  const { container, unmount } = renderAt('/');
  const targets = [...container.querySelectorAll('footer a[href*="#"]')].map((a) =>
    a.getAttribute('href'),
  );
  unmount();
  expect(targets).toHaveLength(6);
  targets.forEach((href) => {
    const page = renderAt(href);
    expect(document.getElementById(href.split('#')[1])).not.toBeNull();
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    page.unmount();
  });
});

describe('contact form', () => {
  const originalFetch = global.fetch;
  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  const submit = () => {
    renderAt('/contact');
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Amrane' } });
    fireEvent.change(screen.getByLabelText('Sujet'), { target: { value: 'Bonjour & merci' } });
    fireEvent.submit(document.getElementById('contact'));
  };

  test('posts the fields to Netlify and confirms', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    submit();
    expect(await screen.findByText(/bien été envoyé/)).toBeInTheDocument();
    const body = new URLSearchParams(global.fetch.mock.calls[0][1].body);
    expect(body.get('form-name')).toBe('contact');
    expect(body.get('nom')).toBe('Amrane');
    expect(body.get('sujet')).toBe('Bonjour & merci');
    expect(screen.getByLabelText('Nom')).toHaveValue('');
  });

  test('reports a server error and keeps what was typed', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 404 });
    submit();
    expect(await screen.findByText(/a échoué/)).toBeInTheDocument();
    expect(screen.getByLabelText('Nom')).toHaveValue('Amrane');
  });
});
