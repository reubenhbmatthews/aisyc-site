# AI Safety Youth Coalition website

The code and content for [aisyc.com](https://aisyc.com). Edit the site in **Pages CMS**, check it on the **preview site**, then press **Publish**.

## Edit the site

1. Go to [app.pagescms.org](https://app.pagescms.org), sign in and open this project.
2. Check that the branch menu says **drafts**. Always edit `drafts`, never `main`.
3. Pick something from the menu, change it and press **Save**.

| To change | Open |
| --- | --- |
| An event or news story | Events and news |
| A local group | Local groups |
| Posters, flyers and other downloads | Resources to download |
| The manifesto PDF | Page text > Resources page and manifesto |
| The petition PDF | Page text > Petition |
| Words and photos on a page | Page text |
| WhatsApp link and QR code, contact email, social links | Settings |

Your changes show on the preview site after a minute or two: `https://drafts--YOUR-SITE.netlify.app`

### Publish

When the preview looks right, press **Publish to live site** in Pages CMS. Everything saved so far goes live together, usually within a few minutes.

Each publish uses 15 of the 300 free Netlify credits you get a month, and visitors use some too. Saving drafts doesn't use deploy credits, so make all your edits first and publish once.

You can also publish from GitHub: **Actions > Publish drafts > Run workflow**.

### Good to know

- **Links in text** look like this: `[the words people click](https://example.com)`. For our own pages use the short address, like `(/take-action/)`.
- **Bold** looks like this: `**bold**`.
- **Events:** the homepage shows one big story and the next three newest entries. Tick **Main story** to choose the big one. Otherwise it's the newest. The sample boxes disappear once you add your first event.
- **Local groups:** the map shows the exact place you enter, so use a public meeting place, never a home address. For a group outside the UK, fill in latitude and longitude.
- **Photos:** use JPG, PNG or WebP. They are compressed for you. iPhone HEIC photos need converting first.
- **Email templates:** write `{rep}` where it should say MP. It turns into "Representative" for other countries.

## See who filled in a form

In Netlify, open the site and go to **Forms**. There are up to four: `mailing-list`, `petition`, `start-a-group` and `event-signup`. The event one appears after you publish your first upcoming event. To get an email for each entry, set up form notifications there.

## First-time setup

### 1. GitHub

Create an empty repository on GitHub, then run this in this folder with your own address:

```
git init -b main
git add .
git commit -m "First version"
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
git switch -c drafts
git push -u origin drafts
```

Then, on GitHub, go to **Settings > General > Default branch** and choose **drafts**. The Publish button uses this branch, and it helps people open the right one in the editor.

### 2. Netlify

1. Choose **Add new project > Import an existing project**, then pick the repository.
2. Set the branch to deploy to **main**. Netlify may suggest `drafts`, so check this. The other settings are filled in from `netlify.toml`.
3. Deploy, then open the settings for branches and deploy contexts. Check the production branch is `main`, and add `drafts` as a branch deploy.
4. Open **Forms** and choose **Enable form detection**. Forms don't work until you do this and deploy again (**Deploys > Trigger deploy**).

### 3. Pages CMS

1. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and give it access to this repository only.
2. Open the project on the `drafts` branch.
3. Invite other editors by email from **Collaborators**. They don't need a GitHub account.

### 4. Point aisyc.com at Netlify

The domain stays registered at Hostinger.

1. In Netlify, open the site's domain settings and add `aisyc.com`. Netlify adds `www.aisyc.com` too.
2. In Hostinger, open the DNS settings for `aisyc.com`.
3. Delete any existing A, AAAA, ALIAS or CNAME records for `@` and `www`. Leave MX and TXT records alone, because they run your email.
4. Add these two records:

   | Type | Name | Points to |
   | --- | --- | --- |
   | ALIAS | `@` | `apex-loadbalancer.netlify.com` |
   | CNAME | `www` | `YOUR-SITE.netlify.app` |

   If Hostinger doesn't offer ALIAS, add an A record for `@` that points to `75.2.60.5` instead.
5. Wait for it to take effect. It's often quick but can take up to a day. Netlify then sets up the secure `https` address itself.

If Netlify shows different values for your site, use those.

## For developers

Built with [Astro](https://astro.build). You need Node 24.

```
npm install
npm run dev      # local site at http://localhost:4321
npm run check    # type check
npm run build    # build into dist/
```

- `src/content/` holds all editable content, and `src/uploads/` and `public/files/` hold uploads.
- `.pages.yml` sets up the editor. Its field names must match the content files.
- `src/lib/geo.ts` looks up places with postcodes.io. A group without coordinates is placed at build time.
- Forms only save on Netlify. On your own computer they show an error.
