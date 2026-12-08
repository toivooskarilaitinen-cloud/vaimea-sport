# VAIMEA SPORT

Pelkästään urheilusta. Pelkistetty Jekyll-julkaisu, joka toimii GitHub Pagesissa.

## Ensimmäinen käyttöönotto

1. Luo GitHubiin julkinen repository nimellä `vaimea-sport`.
2. Lisää tämän paketin tiedostot repositoryn juureen ja commitoi ne `main`-haaraan.
3. Avaa **Settings → Pages** ja valitse lähteeksi **GitHub Actions**.
4. Ensimmäinen julkaisu käynnistyy automaattisesti. Sivun osoite on muotoa `https://KÄYTTÄJÄ.github.io/vaimea-sport/`.

## Uuden tekstin julkaiseminen

1. Avaa GitHubissa kansio `_posts`.
2. Valitse **Add file → Create new file**.
3. Nimeä tiedosto muodossa `VVVV-KK-PP-otsikko.md`.
4. Lisää tiedoston alkuun:

```yaml
---
layout: post
title: "Tekstin otsikko"
description: "Lyhyt ingressi etusivulle."
date: 2026-11-27 20:00:00 +0200
categories:
  - essee
tags:
  - jääkiekko
  - kannattaminen
related: []
reading_time: "12 min"
---
```

5. Kirjoita teksti front matter -lohkon alle Markdownina.
6. Paina **Commit changes**. GitHub julkaisee uuden version automaattisesti.

Kulttuuri-osioon kuuluva teksti saa kategorian:

```yaml
categories:
  - kulttuuri
```

Valitse jokaiselle tekstille yksi pääkategoria: `essee`, `henkilo`, `historia`,
`reportaasi`, `analyysi` tai `kulttuuri`. Lisää 1–4 täsmällistä aihetunnistetta.
Aihetunniste muuttuu linkiksi, kun samasta aiheesta on julkaistu vähintään kaksi
tekstiä.

`related`-kenttään voi valita enintään kolme aiempaa tekstiä. Käytä arvona
tiedostonimen loppuosaa ilman päivämäärää ja `.md`-päätettä:

```yaml
related:
  - paikka-113
```

Jos kenttä jätetään tyhjäksi, sivusto täydentää **Lue seuraavaksi** -osion
samoihin aiheisiin liittyvillä teksteillä. Leipätekstin sisäiset linkit tehdään
Markdownilla: `[linkin teksti]({{ '/polku/' | relative_url }})`.

## Rakenne

- `index.html` – Uusimmat
- `arkisto.html` – kaikki tekstit vuosittain
- `kulttuuri.html` – kulttuuri-kategorian tekstit
- `kategoriat.html` – julkaisut tekstilajeittain
- `aiheet.html` – vähintään kahdesti esiintyvät aiheet
- `_posts/` – julkaistut tekstit
- `_drafts/esimerkkiessee.md` – kopioitava kirjoituspohja
- `_layouts/` – sivu- ja artikkelipohjat
- `assets/style.css` – koko visuaalinen ilme

## Paikallinen kehitys

```bash
bundle install
bundle exec jekyll serve
```

Sivusto avautuu osoitteeseen `http://localhost:4000/vaimea-sport/`.

