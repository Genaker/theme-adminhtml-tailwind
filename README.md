# Genaker Tailwind Admin Theme (`adminhtml/Genaker/tailwind`)

Child theme of **`Magento/backend`** that layers **Tailwind CSS v4**, **DaisyUI 5**, and merged **SCSS** on top of Magento’s compiled admin **`styles.css`**. The parent theme is **required**: it ships the full LESS bundle, icons, grids, and component baseline. This package only **adds** `tailwind.css` and optional template overrides.

---

## Architecture

```mermaid
flowchart TB
  subgraph magento["Magento admin (unlayered CSS)"]
    BE["Magento/backend styles.css"]
  end
  subgraph theme["Genaker theme package"]
    IN["web/tailwind/input.css"]
    MERGE["merge-scss → _merged.scss → _merged.css"]
    TW["@tailwindcss/cli → web/css/tailwind.css"]
    LAYOUT["Magento_Backend/layout/default.xml"]
  end
  subgraph pub["pub/static (deployed)"]
    PS["e.g. …/en_US/css/tailwind.css"]
  end
  BE --> BROWSER["Browser cascade: backend first, then tailwind"]
  IN --> MERGE --> TW
  LAYOUT -->|"&lt;css src=&quot;css/tailwind.css&quot; order=&quot;100&quot;/&gt;"| BROWSER
  TW --> PS
```

**Load order in the document**

1. **`styles.css`** (parent `Magento/backend`) — unlayered, full admin UI.
2. **`tailwind.css`** — Tailwind theme/utilities layers + imported **`_merged.css`** (compiled SCSS partials).

**Why this matters**

- Magento’s **`styles.css`** is **unlayered**. Rules inside Tailwind’s **`@layer components { … }`** can lose to unlayered core rules for the same property. Overrides that must win are kept **unlayered** in merged SCSS (or use higher specificity / `!important` only when necessary).
- **DaisyUI** components (e.g. `.select`, `.checkbox`) share class names with Magento in places (`select`, `checkbox`). Prefer **markup-level** DaisyUI classes from **plugins** or **theme templates**, and avoid double-styling native controls.

---

## Repository layout

| Path | Role |
|------|------|
| **`theme.xml`** | Parent: `Magento/backend`. |
| **`registration.php`** | Registers theme id `adminhtml/Genaker/tailwind`. |
| **`Magento_Backend/layout/default.xml`** | Adds **`css/tailwind.css`** with **`order="100"`** so it loads after core. |
| **`web/tailwind/input.css`** | Tailwind v4 entry: `@layer` setup, DaisyUI plugin, `@import "./_merged.css"`. **Preflight is off** so Magento/base styles are not reset globally. |
| **`web/tailwind/sources.cjs`** | **Adminhtml** merge globs (`view/adminhtml/web/tailwind`), content paths for Tailwind scanning, default **`pub/static/adminhtml/Genaker/tailwind/en_US`**. |
| **`web/tailwind/modules/*.scss`** | Theme partials merged into **`_merged.scss`** (e.g. `admin-base`, `admin-menu`, `admin-dashboard`). |
| **`web/tailwind/extensions/*.scss`** | Optional late partials (same merge pipeline). |
| **`Magento_*/web/templates/**/*.html`** | Knockout / UI template overrides (e.g. grid search) — ship DaisyUI classes in markup where core allows. |
| **`Magento_*/templates/**/*.phtml`** | PHP template overrides when present. |
| **`scripts/sync-admin-pub-static.cjs`** | Copies **`pub/static/adminhtml/Magento/backend/en_US`** → **`…/Genaker/tailwind/en_US`**, then overwrites **`css/tailwind.css`** from **`web/css/tailwind.css`**. |

The SCSS merge implementation lives in **`../theme-frontend-win-luna/scripts/merge-scss.cjs`** (shared with the frontend theme). Deeper docs: **`packages/theme-frontend-win-luna/docs/CSS_MERGE.md`**.

---

## Build and publish

From **this package directory** (`packages/theme-adminhtml-tailwind`):

| Command | What it does |
|---------|----------------|
| **`npm install`** | Installs Tailwind CLI, Sass, DaisyUI, etc. |
| **`npm run build:tailwind`** | Runs **`build:tilewindscss`** (merge + Sass → **`_merged.css`**) then **`@tailwindcss/cli`** → **`web/css/tailwind.css`**. |
| **`npm run sync:pub`** | Syncs parent backend static into **`pub/static/adminhtml/Genaker/tailwind/en_US`** and copies **`tailwind.css`** into that tree. **Requires** existing **`pub/static/adminhtml/Magento/backend/en_US`** (from a prior static deploy or copy). |
| **`npm run build:tailwind:pub`** | **`build:tailwind`** then **`sync:pub`** (typical local workflow). |

**Production (`MAGE_MODE=production`)**

- Browsers and **full page cache** may serve **versioned** static URLs. After changing CSS or templates, run:
  - `bin/magento setup:static-content:deploy` (with your locales / areas as needed),
  - `bin/magento cache:flush` (and clear **Varnish**/CDN if used).
- **`sync:pub`** only updates **`en_US`** under the Genaker admin path; other locales need deploy or an extended sync script.

**“Still seeing old CSS”**

- Confirm **`tailwind.css`** in **`pub/static/adminhtml/Genaker/tailwind/en_US/css/`** has a recent timestamp.
- Hard-refresh or disable cache in DevTools.
- Ensure the **admin** design uses theme **`Genaker/tailwind`** (Configuration / scope for admin, depending on your Magento version).

---

## Optional Genaker PHP modules

Some behaviors are easier with small **`app/code/Genaker/*`** modules (DI plugins) than with CSS alone, for example:

- **System config** inherit checkbox / select markup (core builds HTML in PHP, not a single phtml).
- **Label `for=`** fixes for accessibility audits.

Enable any such module with **`bin/magento module:enable …`**, **`setup:upgrade`**, and **`cache:flush`**. This theme README does not list every module; see each module’s **`etc/module.xml`**.

---

## Conventions

- **Do not remove** parent **`styles.css`** from layout — the admin UI depends on it.
- Prefer **additive** DaisyUI classes on **theme templates** where Magento provides **`Magento_Ui/web/templates/...`** overrides.
- Keep **merged SCSS** readable: one concern per file under **`web/tailwind/modules/`**, optional numeric prefixes for order (`10-foo.scss`).

---

## Requirements

- **Node.js ≥ 20**
- Magento instance with this theme registered (Composer path or `app/code` symlink as your project uses)
- Write access to **`pub/static`** for **`sync:pub`**

---

## License

Follow Magento and your project’s license for theme assets; Genaker-specific files follow your repository policy.
