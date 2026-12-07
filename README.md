# OmicsPrimer

An interactive introduction to omics for computational researchers: how a gene becomes a function, what each omics layer measures, how the instruments produce the data, and how to read the common file formats. Written for the QuantOmics NSERC CREATE program (https://quantomics.netlify.app/) by Kianoosh Naghibzadeh. Every factual sentence is referenced, with the references listed at the end of each section.

## Contents

| Section | What it covers |
|---|---|
| 00 Start here | Who the guide is for, learning outcomes, suggested path, the story of a cell in eight chapters (big picture from gene to function, genome, gene structure with exons, introns and UTRs, epigenome, mRNA, proteins, metabolites, lipids) with numbered references, evidence levels |
| 01 Omics layers | Genomics, epigenomics, transcriptomics, proteomics, metabolomics, lipidomics, microbiome: biology, assays, data shape, noise, workflow, tools, databases |
| 02 Instruments | How short-read, nanopore and HiFi sequencing, droplet single-cell, methylation arrays, LC-MS/MS, affinity proteomics and NMR produce data |
| 03 File formats | Annotated FASTQ, SAM/BAM, CRAM, VCF, BED and AnnData records; SAM FLAG decoder |
| 04 Glossary | Searchable glossary |
| 05 Quiz | 10 questions with explanations |

## Repository layout

```
index.html        # built, self-contained page (deploy this file)
src/shell.html    # markup and CSS, with /*DATA*/ and /*APP*/ placeholders
src/data.js       # all content: REFS, LAYERS, METHODS, GLOSSARY, ROADMAP, QUIZ, FORMATS
src/app.js        # routing and interactive components (no dependencies)
build.py          # inlines src/data.js and src/app.js into index.html
```

To edit content, change `src/data.js`, then rebuild:

```bash
python3 build.py
```

## Deploy

GitHub Pages: push to a repository, then Settings > Pages > Deploy from branch (root). Netlify: drag the folder into the Netlify dashboard, or connect the repository with no build command and publish directory `.`.

The page has no external dependencies apart from Google Fonts, and falls back to system fonts offline.

## Maintenance

Tool versions, database URLs and kit specifications (for example array probe counts) change. Review `src/data.js` each term and update the "Content current to" line in `src/shell.html`.
