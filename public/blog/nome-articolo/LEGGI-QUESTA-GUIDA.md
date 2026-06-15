# Come usare questa cartella

Questa cartella è un esempio della struttura da seguire per ogni articolo.

## Struttura da replicare

Per ogni nuovo articolo, crea una cartella con lo **stesso nome del file .md**:

```
public/
└── blog/
    ├── nome-articolo/          ← questa cartella di esempio
    ├── il-mio-secondo-articolo/
    └── titolo-terzo-articolo/
```

## File da inserire in ogni cartella

| File          | Dimensioni consigliate | Uso                              |
|---------------|------------------------|----------------------------------|
| cover.jpg     | 1200 × 630 px          | Immagine di copertina (heroImage)|
| immagine-1.jpg| 800 × 450 px           | Prima immagine nel corpo         |
| immagine-2.jpg| 800 × 450 px           | Seconda immagine nel corpo       |

## Come riferirli nel file .md

Nel frontmatter:
```
heroImage: "/blog/nome-articolo/cover.jpg"
```

Nel corpo dell'articolo:
```
![Descrizione immagine](/blog/nome-articolo/immagine-1.jpg)
```

## Nota

Elimina questa cartella esempio quando non ti serve più.
Elimina questo file `.md` — è solo documentazione, non viene mostrato nel sito.
