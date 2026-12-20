# SIGMA COMMUNITY — Pro Community Starter

Responsive community site with a red SIGMA identity, redesigned SVG logo and favicon, Indonesian/English interface, Dark/Light/Device themes, Firebase Authentication, Firestore posts, likes, comments, saved posts, profile settings, and basic notification preferences.

## Files

- `index.html` — application layout and authentication dialogs
- `style.css` — responsive desktop/mobile styling and themes
- `script.js` — Firebase Auth, Firestore, language, settings, and interactions
- `logo.svg` — redesigned SIGMA brand mark
- `favicon.svg` — browser tab icon
- `manifest.webmanifest` — install metadata
- `firestore.rules` — Firestore rules for the community collections

## 1. Firebase setup

This starter uses the existing Firebase project `sigmafdailytimes` so the community can share the same Firebase Authentication identity as SIGMA F DAILY TIMES.

The Firebase web configuration is already filled in inside `script.js`. Firebase web config is intended for browser use; do not add a service-account JSON, Admin SDK key, or private server secret to this project.

In Firebase Console:

1. Open **Authentication → Sign-in method**.
2. Enable **Email/Password** and **Google** providers.
3. Open **Authentication → Settings → Authorized domains**.
4. Add the exact Cloudflare Pages hostname you deploy, for example `your-community-name.pages.dev`.
5. Confirm that Firestore Database is enabled in the same Firebase project.

## 2. Firestore security rules

Open **Firestore Database → Rules**. Merge the rules from `firestore.rules` with any rules you already use. This file preserves the existing `/users/{userId}` owner-only rule and adds community-specific collections:

- `communityProfiles`
- `communityPosts`
- `communityPosts/{postId}/comments`
- `communityPosts/{postId}/likes`
- `communityUsers/{userId}/saved`
- `communityReports`

Do not replace other application rules blindly if you have since added additional collections. Publish the merged rules before testing login, posting, comments, likes, and bookmarks.

## 3. Deploy to Cloudflare Pages

1. Create a **separate** Cloudflare Pages project for the community. Do not overwrite the SIGMA F DAILY TIMES project.
2. Upload these files to the project root, or connect a dedicated GitHub repository.
3. For a static HTML site use Framework preset **None**, leave Build command empty, and set Build output directory to `.` if using the repository root.
4. Deploy, then add the resulting `*.pages.dev` domain to Firebase Authentication's Authorized domains.

## 4. Current functionality

- Email/password sign up and sign in
- Google sign in
- Public community feed backed by Firestore
- Create, edit, and delete your own posts
- Like/unlike posts, comments, saved posts
- Public display profile with editable display name and bio
- Dark, Light, and Device Theme
- Bahasa Indonesia and English interface
- Basic notification preference toggles
- Mobile responsive layout and custom favicon

The leaderboard is currently a presentation placeholder. Browser push notifications and email delivery are not activated by the preference toggles; those require a separate notification service/worker setup.

## 5. Testing checklist

- Visit the deployed URL and confirm the page loads.
- Sign in with Google or an Email/Password account.
- Publish a short test post.
- Test like, comment, save, and delete on your own test post.
- Open Settings and switch Language to English.
- Change Theme to Light and Device.

If Firebase displays `auth/unauthorized-domain`, add the live Pages hostname under Authorized domains. If Firestore shows `Missing or insufficient permissions`, review and publish the merged `firestore.rules`.
