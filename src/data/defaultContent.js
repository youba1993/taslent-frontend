import { associations } from './associations';
import { banners } from './banners';
import { clubs } from './clubs';
import { gallery } from './gallery';
import { projects } from './projects';
import { socialLinks } from './socialLinks';
import { traditions } from './traditions';

/** Content of the editable sections until an admin publishes them from the dashboard. */
export const defaultContent = {
  news: [],
  gallery,
  projects,
  clubs,
  associations,
  traditions,
  socialLinks,
  banners,
};
