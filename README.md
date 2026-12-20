# Amar Almari (আমার আলমারি)

Nijer personal file storage. Gmail diye sign in, folder, search, preview, download. English ar Bangla duita-i ache.

- Frontend: shudhu HTML, CSS, JS. Kono build step nai, Netlify te sorasori deploy hoy.
- Login ar storage: [Supabase](https://supabase.com) free plan (card lage na): 1 GB storage, protita file max 50 MB.

## Setup (ekbar korlei hobe)

### 1. Supabase project baano
1. supabase.com e sign up kore **New project** dian (region: Sydney bhalo).
2. **SQL Editor > New query** te `supabase-setup.sql` er puro lekha paste kore **Run** korun. Eta table, privacy rule ar private storage bucket baniye dey.
3. **Project Settings > API** theke **Project URL** ar **anon / publishable key** copy korun.
4. `js/config.js` khule duita jinish boshan (`YOUR-PROJECT-ID` ar `YOUR-ANON-OR-PUBLISHABLE-KEY` er jaygay). Secret / service_role key kokhono boshaben na.

### 2. Google login chalu korun
1. [Google Cloud Console](https://console.cloud.google.com) e ekta project baan.
2. **APIs & Services > OAuth consent screen**: User type **External**, app name (jemon "Amar Almari"), apnar email dian. Save korun. Pore **Publish app** dile test user add korte hoy na (shudhu basic email/profile scope lagche, tai verification lage na).
3. **Credentials > Create credentials > OAuth client ID > Web application**.
4. **Authorized redirect URIs** e boshan: `https://<apnar-project-id>.supabase.co/auth/v1/callback` (Supabase er Google provider page e ei URL ta dekhay, shekhane theke copy korun).
5. Create korle **Client ID** ar **Client secret** pabena.
6. Supabase: **Authentication > Sign In / Providers > Google** > Enable kore Client ID ar Client secret boshiye Save.

### 3. GitHub e upload
1. github.com e notun repository baan (private rakhte paren).
2. Ei folder er shob file (`index.html`, `css/`, `js/`, `favicon.svg`, `netlify.toml`, `supabase-setup.sql`, `README.md`) upload korun. Config bosano `js/config.js` shoho.

### 4. Netlify te live
1. app.netlify.com > **Add new site > Import an existing project > GitHub** > repository ta bachun.
2. Build command **khali**, Publish directory `.` (netlify.toml ei dey). **Deploy** dian.
3. Deploy hole Netlify ekta URL dey (jemon `https://something.netlify.app`). Chaile **Domain management** theke nijer domain o boshate paren.

### 5. Shesh step: Supabase ke Netlify URL ta jananu
Supabase > **Authentication > URL Configuration**:
- **Site URL**: apnar Netlify URL
- **Redirect URLs** e add korun: `https://apnar-site.netlify.app/**` (ar domain boshale seta-o)

Ebar site e giye **Continue with Google** diye sign in korun, tarpor file upload korun.

## Shudhu nijer jonno rakhte chaile
Prothom ekbar sign in kora hoye gele Supabase > **Authentication > Sign In / Providers** (ba Settings) e **Allow new users to sign up** off kore din. Tahole onno keu Google diye dukte parbe na. (Jara dukbe tader file ager moto-i alada ar private, RLS er karone keu keu r file dekhte pare na.)

## Jene rakhun
- Supabase free project 1 shoptaho kono activity na thakle pause hoye jete pare. Dashboard theke "Restore" dile abar chole ashe.
- Free plan e 1 GB storage ar protita file 50 MB porjonto.
- Download e file er proti link 2 minute valid thake, preview link 1 ghonta.
- File ke nijer computer e backup rakhar obhyash rakhun, shob jinish ekta jaygay rakha thik na.

## Folder structure
```
index.html          page
css/style.css       design
js/config.js        Supabase URL ar key (apni boshaben)
js/app.js           shob logic
supabase-setup.sql  database + private storage rules
netlify.toml        Netlify settings
favicon.svg         icon
```
