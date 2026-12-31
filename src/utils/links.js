/** True for web addresses; rejects anything else, such as "javascript:" links. */
export function isWebUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

const ICONS_BY_DOMAIN = {
  'facebook.com': 'fa-brands fa-facebook-square',
  'instagram.com': 'fa-brands fa-instagram-square',
  'youtube.com': 'fa-brands fa-youtube-square',
  'twitter.com': 'fa-brands fa-twitter-square',
  'x.com': 'fa-brands fa-twitter-square',
};

/** Font Awesome icon matching the site a link leads to. */
export function iconForLink(url) {
  const hostname = isWebUrl(url) ? new URL(url).hostname : '';
  const domain = Object.keys(ICONS_BY_DOMAIN).find(
    (name) => hostname === name || hostname.endsWith(`.${name}`),
  );
  return ICONS_BY_DOMAIN[domain] || 'fa-solid fa-globe';
}
