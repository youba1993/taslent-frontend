const required = true;

// Fields shared by the cards of clubs, associations, projects and traditions.
const cardFields = [
  { name: 'heading', label: 'Titre', type: 'text', required },
  { name: 'text', label: 'Texte', type: 'textarea' },
  { name: 'link', label: 'Lien (facultatif)', type: 'url' },
  { name: 'images', label: 'Photos', type: 'images' },
];

/**
 * Describes what the dashboard can edit; SectionEditor builds its forms from this list.
 * - key: name of the section in Firestore (also listed in firestore.rules)
 * - titleField: field naming an item in the list
 * - fixed: the items can be edited, but not added, removed or reordered
 * - sortedByDate: the site orders the items itself, so they can't be moved by hand
 */
export const sections = [
  {
    key: 'news',
    label: 'Actualités',
    help: 'Affichées sur la page Actualités, de la plus récente à la plus ancienne.',
    titleField: 'title',
    sortedByDate: true,
    fields: [
      { name: 'title', label: 'Titre', type: 'text', required },
      { name: 'date', label: 'Date', type: 'date', required },
      { name: 'text', label: 'Texte', type: 'textarea', required },
      { name: 'images', label: 'Photos', type: 'images' },
    ],
  },
  {
    key: 'gallery',
    label: 'Galerie',
    help: 'Photos du diaporama de la page Actualités.',
    fields: [{ name: 'image', label: 'Photo', type: 'image', required }],
  },
  {
    key: 'projects',
    label: 'Projets',
    help: 'Affichés sur la page Vie locale.',
    titleField: 'heading',
    fields: cardFields,
  },
  {
    key: 'traditions',
    label: 'Traditions',
    help: 'Affichées sur la page Vie locale.',
    titleField: 'heading',
    fields: cardFields,
  },
  {
    key: 'clubs',
    label: 'Clubs',
    help: 'Affichés sur la page Clubs.',
    titleField: 'heading',
    fields: cardFields,
  },
  {
    key: 'associations',
    label: 'Associations',
    help: 'Affichées sur la page Clubs.',
    titleField: 'heading',
    fields: cardFields,
  },
  {
    key: 'socialLinks',
    label: 'Liens',
    help: 'Affichés en bas de la page Actualités. La première page Facebook est aussi en pied de page.',
    titleField: 'name',
    fields: [
      { name: 'name', label: 'Nom', type: 'text', required },
      { name: 'url', label: 'Adresse', type: 'url', required },
    ],
  },
  {
    key: 'banners',
    label: 'Bannières',
    help: 'Grande photo et titre en haut de chaque page.',
    titleField: 'header',
    fixed: true,
    fields: [
      { name: 'header', label: 'Titre', type: 'text', required },
      { name: 'text', label: 'Sous-titre', type: 'text' },
      { name: 'image', label: 'Photo', type: 'image', required },
    ],
  },
];
