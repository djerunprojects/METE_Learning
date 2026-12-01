# Setting up "Sync across devices" (Firebase)

Sync is built in but switched off until the app has a Firebase config. Setup takes about 10 minutes and the free
(Spark) plan is enough.

1. **Create a project.** Go to <https://console.firebase.google.com>, choose **Create a project**, name it (for example
   `mete-learning`). Google Analytics is not needed.
2. **Turn on Google sign-in.** In the project: **Build → Authentication → Get started → Sign-in method → Google →
   Enable**, pick your support email, **Save**.
3. **Allow the site's address.** **Authentication → Settings → Authorized domains → Add domain**:
   `djerunprojects.github.io`.
4. **Create the database.** **Build → Firestore Database → Create database**, choose a location near you (for example
   a European one), start in **production mode**. Then open the **Rules** tab, replace everything with the contents of
   [`firestore.rules`](../firestore.rules) and click **Publish**.
5. **Register the web app.** **Project settings (gear icon) → General → Your apps → Web (`</>`)**, name it
   `METE Learning` (Firebase Hosting is not needed) and copy the `firebaseConfig` values shown.
6. **Switch sync on.** Put those values in [`src/sync/config.ts`](../src/sync/config.ts) (replace `null` with the
   object). They are not secrets: they identify the project, and the rules above control access.

What is stored: one document per user, `users/{uid}`, with the progress as JSON text, a timestamp and a version number.
The rules let each signed-in person read, write and delete only their own document.
