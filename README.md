# OmicsPrimer

**Website: [kianooshnaghibzadeh.github.io/OmicsPrimer](https://kianooshnaghibzadeh.github.io/OmicsPrimer/)**

OmicsPrimer is an interactive, fully referenced introduction to omics for researchers who come to biology from computational, engineering or physical-science backgrounds. It explains how a gene becomes a function, what each omics layer measures, how the instruments produce the data, and how to read the common file formats. Every factual sentence is referenced, with the references listed at the end of each section.

## What is on the website

| Section | What it covers |
|---|---|
| Start here | Who the guide is for, what you will learn, the story of a cell in eight chapters (from gene to function, genome, gene structure, epigenome, mRNA, proteins, metabolites, lipids), and the four kinds of evidence with example experiments |
| Omics layers | Genomics, epigenomics, transcriptomics, proteomics, metabolomics, lipidomics and microbiome: biology, assays, data shape, sources of noise, standard workflow, tools and databases |
| Instruments | How sequencers, single-cell platforms, methylation arrays, mass spectrometers, affinity assays and NMR turn molecules into data |
| File formats | Annotated FASTQ, SAM/BAM, CRAM, VCF, BED and AnnData records, and a SAM FLAG decoder |
| Glossary | Searchable definitions of common terms |
| Self-check quiz | Ten questions with explanations |

## About the files in this repository

- `index.html` is the website itself. It is a single self-contained file, and it is the only file GitHub Pages needs to show the site.
- `src/` holds the editable pieces the website is made from: the text and references (`data.js`), the page layout (`shell.html`) and the interactive features (`app.js`).
- `build.py` is a small helper that combines the files in `src/` into `index.html`.

You only need `src/` and `build.py` if you want to change the content. To do that, edit the files in `src/`, run `python3 build.py`, and upload the new `index.html`.

## Author

- Kianoosh Naghibzadeh, Toronto Metropolitan University
- Email: kianoosh.naghibzadeh@torontomu.ca
- LinkedIn: [linkedin.com/in/kianooshnaghibzadeh](https://www.linkedin.com/in/kianooshnaghibzadeh/)
