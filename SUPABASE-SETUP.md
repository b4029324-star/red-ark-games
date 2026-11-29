# Making the Admin panel publish for everyone (Supabase)

Right now the Admin panel saves games and ads to `localStorage`, so only the
browser that added them can see them. After this setup they live in a real
Postgres database, every visitor on every device reads them, and only your
signed-in account can change them.

The site already contains all the code. You only paste two public values and
run one SQL file.

---

## 1. Create the project (free)

1. Go to <https://supabase.com> and sign in.
2. **New project** → name it `red-ark-games`, pick the region closest to your
   players, set a database password (keep it in your password manager).
3. Wait about two minutes for the project to finish provisioning.

## 2. Create the tables and security rules

1. In the left sidebar open **SQL Editor** → **New query**.
2. Open `supabase/schema.sql.txt` from this folder (it is plain text; any editor
   will do), copy **all** of it, paste it in, press **Run**. You should see “Success. No rows returned”.
3. That one script creates `games`, `ads`, `admins`, the `is_admin()` helper and
   every Row Level Security policy. It is safe to run twice.

   The game cards also store a **genre**, a **controls** line and a **cover
   image URL**. `schema.sql.txt` now creates those three columns
   (`genre`, `controls`, `cover`) and also adds them to a `games` table that was
   created by an earlier version of the script, so if you already ran it once,
   just run the whole file again — you do not need to delete anything.

What the rules do:

| Table   | Anyone (anon key) | Your account |
|---------|-------------------|--------------|
| `games` | read              | read, add, edit, delete |
| `ads`   | read              | read, add, edit, delete |
| `admins`| nothing           | nothing (SQL editor only) |

Because `admins` is the only place your account is listed, a stranger who
somehow created an account still cannot write: `is_admin()` returns false.

## 3. Create your account and mark it as the admin

1. **Authentication → Users → Add user → Create new user**.
   Enter your email and a strong password, tick **Auto Confirm User**.
2. Copy that user's **UID** (the UUID in the row).
3. Back in **SQL Editor**, run this with your own values:

```sql
insert into public.admins (user_id, email)
values ('PASTE-YOUR-USER-UID-HERE', 'you@example.com')
on conflict (user_id) do nothing;
```

4. **Authentication → Providers → Email**: turn **Allow new users to sign up**
   **off**. Without this, anyone can create an account (they still cannot write,
   but there is no reason to let them try).

## 4. Paste your two public keys

1. **Project Settings → API**.
2. Copy **Project URL** and the **anon public** key.
3. Open `cloud-config.js` in this folder and fill them in:

```js
window.REDARK_CLOUD = {
  url: "https://your-project-ref.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9....",
  gamesTable: "games",
  adsTable: "ads"
};
```

4. Save, upload the folder to Cloudflare Pages again (or drag the new ZIP in).

Both values are **public by design** — they ship to every browser and are only
as powerful as the policies above. Never paste the **service_role** key into any
file in this folder: that key bypasses every rule.

## 5. Use it

1. Open the site, click **ADMIN**.
2. Sign in with the email and password from step 3.
3. Add a game (`GAME LINK` accepts `./games/mygame/index.html` or
   `https://someone-else.com/game/`), or an ad.
4. Reload in a private window or on your phone: the card is there.

New games are stored with an id and their card links to
`play.html?game=<id>`, so the in-site player opens them exactly like the 14
built-in games. Games whose files live in this folder load inside the player.
Games on another host load in the same frame, but that host can refuse to be
framed (`X-Frame-Options`); if the player says “Could not load”, host the files
in this folder instead.

## 6. Check it works without breaking anything

- Public pages never need a login: they read `games` and `ads` with the anon key.
- Open the browser console while signed out and run
  `await RedArkCloud.addGame({name:'x',url:'./x'})` → it must fail with
  “Sign in first.” (the client blocks it) or a 401/403 from Postgres.
- Signed in but not an admin: the insert fails with a policy error. That is the
  database refusing, not the UI.
- `cloud-config.js` left empty → the site runs exactly as before (local mode);
  the admin panel says so instead of pretending to publish.

## 7. Troubleshooting

| Symptom | Cause / fix |
|---|---|
| “Could not read the database: Failed to fetch” | Wrong `url` in `cloud-config.js`, or the project is paused (free tier pauses after a week idle: open the dashboard to wake it). |
| “Sign-in failed: Email not confirmed” | Re-create the user with **Auto Confirm User**, or confirm it under Authentication → Users. |
| “Sign-in failed: Invalid login credentials” | Wrong email/password, or signups were disabled before the user existed. |
| Sign-in works, adding fails with `new row violates row-level security` | The `insert into public.admins …` step was skipped or used the wrong UID. |
| Cards show but nothing saves | You are in local mode: `cloud-config.js` still has empty strings. |
| Everything works on desktop but not on the phone | You edited the file locally only — re-upload the folder / new ZIP to Cloudflare Pages. |

## 7a. The studio desk tables (patch notes, labs, poll, champions)

Everything above also carries the studio desk, added at the bottom of
`supabase/schema.sql.txt`. If you already ran the file once, run it again: the
new block only creates what is missing and never touches your games or ads.

| Table | Holds | Who writes |
|---|---|---|
| `studio_settings` | the studio email, the panic key, the hero spotlight, the weekly bounty | you, in **ADMIN → STUDIO** |
| `patch_notes` | the ticker entries (`title`, `body`, `published_on`) | you |
| `labs` | RED ARK LABS prototypes (`name`, `genre`, `percent`, `features`, `url`, `badge`, `sort`) | you |
| `polls` | the current poll question and its options (`options` is a JSON array of strings) | you |
| `poll_votes` | one row per vote (`poll_id`, `option`, `voter_key`) | visitors, anonymously |
| `champions` | the Wall of Champions (`name`, `badge`, `note`) | you |

Notes:

- **Voting is the one public write.** The policy allows an anonymous insert
  into `poll_votes` and nothing else; a unique index on
  `(poll_id, voter_key)` stops a second vote from the same browser, and the
  site also remembers the vote in `localStorage`.
- **The studio email is stored in the database**, so every device opens Gmail
  with the same address. Until you set it, the site shows a warning above the
  submission cards and the compose links point at the placeholder.
- **Studio email vs. Gmail links.** Submissions never pass through Supabase:
  the button opens `mail.google.com/mail/?view=cm…` with the subject and body
  already filled in. Nothing is stored until you press Send in Gmail.
- **Editing in bulk.** Each ADMIN → STUDIO field takes one item per line:
  patch notes as `YYYY-MM-DD | Title | Body`, labs as
  `Name | Genre | 65 | Feature one; Feature two | play.html?game=id | ALPHA`,
  champions as `Name | Badge | Note`. Blank lines are ignored.

## 8. What changed in the code

| File | Change |
|---|---|
| `cloud-config.js` | **new** — your two public values (empty = local mode). |
| `redark-cloud.js` | **new** — ~200 lines of `fetch` against Supabase: reads for everyone, sign-in/refresh/sign-out, add/update/delete for admins. No SDK, so visitors download almost nothing extra. |
| `index.html`, `games.html` | Admin login is email + password; the panel reads and writes the database, merges database games with the 14 built-in ones, and falls back to `localStorage` only when the cloud is not configured. |
| `play.html` | `?game=<id>` now resolves ids that are not built in by asking the database, and plays cross-host games by pointing the frame at their URL instead of fetching them. |
| `supabase/schema.sql.txt` | **new** — tables, constraints, RLS policies, `is_admin()`, plus the studio desk tables and the public vote insert. |
| `studio.js` | **new** — patch-notes ticker, RED ARK LABS, the poll, the Gmail pitch/bounty/bug forms, the hero spotlight and the Wall of Champions; reads Supabase when configured, this browser otherwise. |
| `theme.js` | **new** — the accent pill (Crimson, Electric, Toxic, Mono), saved in `localStorage`, driving `--accent`. |
| `playtools.js` | **new** — the in-player speedrun timer and the MOVES / CONTROLS drawer. |
| `cloak.js` | the panic hotkey (default `` ` ``) now also fires while focus is inside a game frame. |

The 14 built-in games stay hardcoded in `index.html`, `games.html` and
`play.html`, so nothing depends on the database being up.
