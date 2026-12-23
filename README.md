# Osobná stránka — Ján Kučera

Jednostránková osobná prezentácia vytvorená v Next.js. Produkčný build je statický export, ktorý možno nahrať na webhosting podporujúci statické súbory.

## Vývoj

```bash
npm run dev
```

## Produkčný build

```bash
npm run build
```

Build vytvorí priečinok `out/`. Jeho obsah nahraj do webového priestoru Websupportu. Stránka je statický export, kontaktný formulár odosiela správy cez vlastný PHP skript `contact.php` v priečinku `public/`; hosting preto musí podporovať PHP a odosielanie cez `mail()`. Formulár má skryté honeypot pole a limit troch správ z jednej IP adresy za 15 minút. E-mailová adresa sa návštevníkom nezobrazuje.

## Automatické nasadenie

GitHub Actions workflow `.github/workflows/deploy.yml` spustí lint, build a FTPS upload pri každom pushi do `master`. V nastaveniach repozitára **Settings → Secrets and variables → Actions** pridaj:

- Secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`
- Variable: `FTP_SERVER_DIR` — samostatný cieľový priečinok webu, napríklad `/web/`

Použi FTPS prihlasovacie údaje z Websupportu. Nastav cieľ tak, aby smeroval do webrootu tejto stránky, nie do priečinka existujúcej stránky Zožeň. Lokálny commit sám osebe deploy nespustí; zmeny treba pushnúť do `master`.
