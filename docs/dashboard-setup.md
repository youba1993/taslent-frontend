# Dashboard setup

The dashboard is at `/admin`. Until these steps are done it shows "pas encore configuré", and the
public site uses the built-in content of `src/data`.

## 1. Firebase project

In the [Firebase console](https://console.firebase.google.com):

1. Create a project (Google Analytics is not needed).
2. **Authentication > Sign-in method:** enable **Google**.
3. **Authentication > Settings > Authorized domains:** add `taslent.org`, `www.taslent.org` and
   `taslent.netlify.app`. To sign in on a deploy preview, add its domain too.
4. **Firestore Database:** create the default database in **production mode**, in a European region.
5. **Firestore Database > Rules:** replace everything with the content of
   [`firestore.rules`](../firestore.rules), then publish. Do it again whenever that file changes.
6. **Project settings > Your apps:** add a **Web** app and note the `firebaseConfig` values.

## 2. Admins

In **Firestore Database > Data**, create the collection `admins` with one document per person:

- **Document ID:** the Google email, **in lower case**;
- **Fields:** any, for example `name`.

Delete the document to remove the access. This list can only be changed in the console.

## 3. Netlify variables

In **Project configuration > Environment variables**, add:

| Variable                         | Value                                                 |
| -------------------------------- | ----------------------------------------------------- |
| `REACT_APP_FIREBASE_API_KEY`     | `apiKey` of `firebaseConfig`                          |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | `authDomain`                                          |
| `REACT_APP_FIREBASE_PROJECT_ID`  | `projectId`                                           |
| `REACT_APP_FIREBASE_APP_ID`      | `appId`                                               |
| `IMAGEKIT_PUBLIC_KEY`            | Public key, in the developer options of ImageKit      |
| `IMAGEKIT_PRIVATE_KEY`           | Private key: mark it as **secret** and never share it |

The Firebase values are public identifiers; the site is protected by `firestore.rules`.
Then start a new deploy, because the variables are read during the build.

## 4. Check

1. Open `/admin`, sign in, add a news item with a photo and publish it.
2. Check that it appears on the Actualités page, then delete it.
3. Sign in with an account that is not in `admins`: access must be refused.

## Good to know

- "Publier" sends the whole section. If two people edit the same section, the second one gets a
  warning instead of overwriting the first one's work.
- Photos go to the `Taslent/Dashboard` folder of ImageKit. Removing a photo from the site does not
  delete the file there.
- After the first publication of a section, its content comes from Firestore: changing the matching
  file in `src/data` no longer has any effect on the site.
