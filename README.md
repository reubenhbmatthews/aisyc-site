# AI Safety Youth Coalition website

The code and content for [aisyc.org](https://aisyc.org). Edit the site in **Pages CMS**, check it on the **preview site**, then press **Publish**.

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
| The petition text | Page text > Petition |
| Words and photos on a page | Page text |
| Our demands, expert figures, quotes and pie chart | Page text > Demands, experts and quotes |
| WhatsApp link and QR code, mailing list link, contact email, social links | Settings |
| A translation | Translations, then the language |

Your changes show on the preview site after a minute or two: `https://drafts--aisyc-site.netlify.app`

### Publish

When the preview looks right, press **Publish to live site** in Pages CMS. Everything saved so far goes live together, usually within a few minutes.

Each publish uses 15 of the 300 free Netlify credits you get a month, and visitors use some too. Saving drafts doesn't use deploy credits, so make all your edits first and publish once.

You can also publish from GitHub: **Actions > Publish drafts > Run workflow**.

### Good to know

- **Links in text** look like this: `[the words people click](https://example.com)`. For our own pages use the short address, like `(/take-action/)`.
- **Bold** looks like this: `**bold**`.
- **Events:** the homepage shows one big story and the next three newest entries. Tick **Main story** to choose the big one. Otherwise it's the newest. The sample boxes disappear once you add your first event.
- **Local groups:** the map shows the exact place you enter, so use a public meeting place, never a home address. For a group outside the UK, fill in latitude and longitude.
- **Experts:** the homepage and About us share one list. The bar is drawn from **Low value** and **High value**, so change those as well as **Figure as text**.
- **Photos:** use JPG, PNG or WebP. They are compressed for you. iPhone HEIC photos need converting first.
- **Petition:** the UK has its own last paragraph. Every other country gets the other one, with its name filled in. To share one country's version, add its two-letter code to the link: `aisyc.org/petition/?country=br`. The picture shown with shared links is a file in `public/images/share/`, so it doesn't change when you edit the title.
- **Email templates:** write `{rep}` where it should say MP. It turns into "Representative" for other countries.

## Translations

The site is in English, Spanish, Chinese (simplified), Arabic, French and Portuguese (Brazilian). The globe menu switches between them. English is at `aisyc.org`, and the others are at `aisyc.org/es/`, `/zh/`, `/ar/`, `/fr/` and `/pt/`.

- **Changing English text doesn't change the translations.** Update each language too, under **Translations**.
- Anything left empty in a translation shows in English.
- Photos, PDFs, donation amounts and Settings are shared by every language.
- Events, local groups and downloads appear as you typed them. Only the dates and buttons around them are translated.
- The emails to MPs stay in English, because MPs read them.
- Each translated expert and quote is matched to the English one by name. If you change a name in English, change **Which expert** or **Which quote** in each language too, or that entry shows in English.
- Keep words in curly brackets, such as `{place}`, exactly as they are. The site fills them in.

## See who filled in a form

In Netlify, open the site and go to **Forms**. There are up to four: `petition-young-people` (under 25), `petition-adults` (25 or over), `start-a-group` and `event-signup`. An older `petition` list holds entries from before the two were split. The event one appears after you publish your first upcoming event. Each petition signature has the person's name, email, country, UK postcode (if they gave one), the `version` they signed (UK or International) and the `language` they read it in. Download them as a CSV, and never put that file in this repository, because it's public. To get an email for each entry, set up form notifications there.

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

### 4. Point aisyc.org at Netlify

The domain is registered at GoDaddy and stays there.

1. In Netlify, open the site's domain settings and add `aisyc.org`. Netlify adds `www.aisyc.org` too.
2. In GoDaddy, open the DNS settings for `aisyc.org`.
3. Delete the existing A records for `@`. If GoDaddy won't let you, disconnect its website builder or domain forwarding first.
4. Set these two records:

   | Type | Name | Points to |
   | --- | --- | --- |
   | A | `@` | `75.2.60.5` |
   | CNAME | `www` | `aisyc-site.netlify.app` |

5. Leave the NS and SOA records alone, and any MX or TXT records if you add email later.
6. Wait for it to take effect. It's often quick but can take up to a day. Netlify then sets up the secure `https` address itself.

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
- `src/lib/i18n.ts` lists the languages. Every page in `src/pages/[...lang]/` is built once for each.
- `.pages.yml` sets up the editor. Its field names must match the content files.
- `src/lib/geo.ts` looks up places with postcodes.io. A group without coordinates is placed at build time.
- Forms only save on Netlify. On your own computer they show an error.
