import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import Dashboard from './Dashboard';
import { isAdmin, onUserChange } from '../services/authService';
import { ConflictError, fetchSection, publishSection } from '../services/contentService';
import { uploadImage } from '../services/uploadService';

jest.mock('../services/authService', () => ({
  isAdmin: jest.fn(),
  onUserChange: jest.fn(),
  signInWithGoogle: jest.fn(),
  signOut: jest.fn(),
}));
jest.mock('../services/contentService', () => ({
  ConflictError: class ConflictError extends Error {},
  fetchSection: jest.fn(),
  publishSection: jest.fn(),
}));
jest.mock('../services/uploadService', () => ({ uploadImage: jest.fn() }));

const user = { email: 'admin@example.com' };
const article = { title: 'Fête', date: '2026-01-02', text: 'Bienvenue', images: [] };

const openDashboard = ({ signedInUser = user, admin = true } = {}) => {
  onUserChange.mockImplementation((callback) => {
    callback(signedInUser);
    return () => {};
  });
  isAdmin.mockResolvedValue(admin);
  fetchSection.mockResolvedValue({ items: [article], version: 4 });
  render(<Dashboard />);
};

const type = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

beforeEach(() => {
  window.confirm = jest.fn(() => true);
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

test('asks visitors to sign in', () => {
  openDashboard({ signedInUser: null });
  expect(screen.getByText('Se connecter avec Google')).toBeInTheDocument();
});

test('refuses accounts that are not in the list', async () => {
  openDashboard({ admin: false });
  expect(await screen.findByText(/pas autorisé/)).toBeInTheDocument();
  expect(fetchSection).not.toHaveBeenCalled();
});

test('edits and publishes an item', async () => {
  openDashboard();
  fireEvent.click(await screen.findByLabelText('Modifier Fête'));
  expect(screen.getByText('Publier')).toBeDisabled();
  type('Titre', 'Grande fête');
  publishSection.mockResolvedValue(5);
  fireEvent.click(screen.getByText('Publier'));

  expect(await screen.findByText(/Modifications publiées/)).toBeInTheDocument();
  expect(publishSection).toHaveBeenCalledWith(
    'news',
    [{ ...article, title: 'Grande fête' }],
    4,
    user.email,
  );
  expect(screen.getByText('Publier')).toBeDisabled();
});

test('does not publish an incomplete item', async () => {
  openDashboard();
  fireEvent.click(await screen.findByText('Ajouter'));
  fireEvent.click(screen.getByText('Publier'));
  expect(screen.getByRole('alert')).toHaveTextContent('« Titre » est obligatoire.');
  expect(publishSection).not.toHaveBeenCalled();
});

test('keeps the work when somebody else has published', async () => {
  openDashboard();
  fireEvent.click(await screen.findByLabelText('Modifier Fête'));
  type('Titre', 'Grande fête');
  publishSection.mockRejectedValue(new ConflictError());
  fireEvent.click(screen.getByText('Publier'));
  expect(await screen.findByText(/Une autre personne/)).toBeInTheDocument();
  expect(screen.getByLabelText('Titre')).toHaveValue('Grande fête');
});

test('waits for photos before publishing', async () => {
  openDashboard();
  fireEvent.click(await screen.findByLabelText('Modifier Fête'));
  let finishUpload;
  uploadImage.mockReturnValue(new Promise((resolve) => (finishUpload = resolve)));
  type('Texte', 'Nouveau texte');
  fireEvent.change(screen.getByLabelText('Ajouter des photos'), {
    target: { files: [new File(['x'], 'photo.jpg', { type: 'image/jpeg' })] },
  });
  expect(screen.getByText('Publier')).toBeDisabled();

  await act(async () => finishUpload('https://ik.imagekit.io/x/photo.jpg'));
  await waitFor(() => expect(screen.getByText('Publier')).toBeEnabled());
  publishSection.mockResolvedValue(5);
  fireEvent.click(screen.getByText('Publier'));
  await screen.findByText(/Modifications publiées/);
  expect(publishSection.mock.calls[0][1]).toEqual([
    { ...article, text: 'Nouveau texte', images: ['https://ik.imagekit.io/x/photo.jpg'] },
  ]);
});
