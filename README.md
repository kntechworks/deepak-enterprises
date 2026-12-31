# Deepak Enterprises

Furniture and electronics site for the shop on Main Market, Saila Khurd. The public catalog works immediately. Categories, products, shop details, photos, and enquiries are saved in Firebase once the project is connected.

## Run it

```bash
pnpm install
pnpm dev
```

Open http://localhost:3620. The shop login is at http://localhost:3620/admin and is not linked from the public pages.

Until Firebase is connected, the site shows a starter catalog. Those prices are samples and are marked indicative. Replace them with the shop's own stock.

## Connect Firebase

1. Create a project in the Firebase console and add a Web app.
2. Copy `.env.example` to `.env.local` and paste the web config.
3. Authentication → Sign-in method → enable Email/Password.
4. Authentication → Users → Add user. That email and password are the shop login. Do not turn on public sign-up.
5. Create a Firestore database and a Storage bucket.
6. Publish the rules in `firestore.rules` and `storage.rules` from the Firebase console, or with the CLI:

```bash
npx firebase-tools login
npx firebase-tools use --add
npx firebase-tools deploy --only firestore:rules,storage
```

7. Restart `pnpm dev`, open `/admin`, sign in, and choose **Publish starter catalog**.

After that, the public site reads Firebase. Edit categories, products, and shop details in the admin. Messages from the contact form appear under Enquiries. Photos can be uploaded or pasted as links.

Opening hours are left as “Call to confirm today's hours” because the shop did not provide them. Set the real hours under Shop details.

## Domain and Google Search Console

The canonical site is `https://deepakenterprise.in`. After the domain is registered and pointed at Vercel:

1. Add `deepakenterprise.in` and `www.deepakenterprise.in` on the Vercel project.
2. In Google Search Console, add a Domain property for `deepakenterprise.in`.
3. Verify with the DNS TXT record, or set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the HTML-tag token and redeploy.
4. Submit `https://deepakenterprise.in/sitemap.xml`.
5. Keep `/admin` out of the index. `robots.txt` already disallows it.
