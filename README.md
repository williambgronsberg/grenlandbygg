# Grenland Bygg – designforslag

Forslag til ny nettside for Grenland Bygg AS, laget av [Grønsberg Development](https://williambgronsberg.no/).
Dette er ikke bedriftens offisielle nettside. Den finner du på [grenlandbygg.no](https://www.grenlandbygg.no/).

**Adresse:** https://williambgronsberg.no/grenlandbygg/

## Innhold

| Fil | Hva |
|---|---|
| `index.html` | Forsiden: huset du kan trykke på, gata med prosjekter, kledningen, tommestokken og banneret |
| `restaurering/` | Tjenesteside |
| `prosjekter/hesselbergs-gate/` | Prosjektside |
| `stil.css`, `skript.js` | Utseende og oppførsel, uten rammeverk eller byggesteg |
| `img/`, `font/` | Bilder i WebP og fonten Archivo |

**Ideen:** siden er bygget som et hus, og bildene fra jobbene er byggematerialene. Hver del av huset (`data-del`) er koblet til en tekst (`data-svar`) med samme navn.

Topp og bunn ligger i hver HTML-fil. Endrer du dem ett sted, må du endre alle tre.

## Se siden lokalt

```sh
python3 -m http.server 8000
```

Åpne http://localhost:8000.

## Publisering

`williambgronsberg.no` publiseres fra repoet `website-portfolio`. Produksjonsbygget der henter `main` herfra og legger det under `/grenlandbygg/`. Endringer her blir synlige ved neste produksjonsrelease av porteføljen. Dev-siden (https://williambgronsberg.github.io/website-portfolio-dev/grenlandbygg/) henter også `main`, ved hver push til porteføljen.

## Før siden kan tas i bruk

- Skjemaet er en demo og sender ingenting. Koble det til e-post eller et skjemaverktøy.
- Fjern linjen øverst om designforslag og `noindex` i alle tre HTML-filene.
- Grenland Bygg må godkjenne tekstene, særlig «Slik jobber vi» og siden om restaurering.
- Bekreft mesterbrev, sentral godkjenning og Startbank.
- Legg inn kontaktperson med navn og bilde, og gjerne før- og etterbilder.

## Rettigheter

Logo, bilder og bedriftsinformasjon tilhører Grenland Bygg AS og er hentet fra deres egen nettside for å vise forslaget. Fonten Archivo har lisensen SIL OFL 1.1 (`font/LICENSE.txt`).
