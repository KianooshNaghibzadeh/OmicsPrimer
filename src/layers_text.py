# Sentence-level cited text for each layer. [[k1,k2]] marks the citations for the preceding sentence.
T = {}

T['genomics'] = dict(
plain="Genomics reads the DNA sequence each person inherited, and the changes a tumour or other clone acquires later. [[lander,stratton]] It changes very little over a lifetime, which makes it a stable anchor for the other layers. [[hasin]]",
biology="Germline variants are inherited and present in every cell, whereas somatic variants arise during life in a subset of cells, such as a tumour. [[stratton]] In tumour sequencing, the fraction of reads carrying a somatic variant (the variant allele fraction) depends on tumour purity, ploidy and clonality. [[carter]] A typical human genome differs from the reference at about 4.1 to 5.0 million sites, most of them single-nucleotide variants and short insertions or deletions. [[g1k]]",
assays=[
 ["Whole-genome sequencing (WGS)", "Short reads are sequenced across the whole genome, and an average depth of about 30x is a common target for germline variant calling. [[bentley]]"],
 ["Whole-exome and targeted panels", "Hybrid capture enriches protein-coding regions, which is cheaper than WGS but gives less uniform coverage, so WGS detects exome variants more completely. [[belkadi]]"],
 ["Long-read sequencing", "Oxford Nanopore and PacBio HiFi reads span repeats and structural variants and allow haplotype phasing. [[logsdon,wenger]]"],
 ["SNP genotyping arrays", "Arrays genotype hundreds of thousands to millions of predefined sites, and untyped variants are filled in by imputation against reference panels. [[marchini]]"]],
shape="Genotypes form a samples x variants matrix with values 0, 1 or 2 (the number of alternative alleles), or variant allele fractions between 0 and 1 for somatic data. [[danecek2011]] Most variants are rare, so the matrix is very sparse. [[gnomad]]",
noise=[
 "Reads from repeats and segmental duplications map ambiguously. [[treangen]]",
 "Alignment to a single reference genome favours reference alleles and misses sequence that is absent from the reference. [[ballouz]]",
 "PCR and optical duplicates inflate apparent support for an allele, so they are marked before variant calling. [[mckenna]]",
 "Tumour purity and ploidy distort variant allele fractions, so subclonal variants sit near the detection limit. [[carter,mutect]]",
 "Population structure confounds association tests unless it is modelled, for example with principal components. [[price]]"],
pipeline=[
 "Check read quality with FastQC and MultiQC. [[fastqc]]",
 "Align reads to GRCh38 with BWA, or with minimap2 for long reads. [[bwa,minimap2]]",
 "Mark duplicates and recalibrate base qualities with GATK. [[mckenna]]",
 "Call germline variants with GATK HaplotypeCaller or DeepVariant, and somatic variants with Mutect2. [[mckenna,poplin,mutect]]",
 "Annotate with Ensembl VEP and filter against population frequencies in gnomAD. [[vep,gnomad]]"],
cs="A VCF file is effectively a sparse, typed matrix of variants by samples, with quality fields for every genotype. [[danecek2011]] Variant calling can be treated as classification: DeepVariant, for example, turns read pileups into images and classifies them with a convolutional neural network. [[poplin]]",
)

T['epigenomics'] = dict(
plain="Epigenomics measures the chemical marks and packaging that decide which parts of the genome a cell can use. [[allis]] Two cells with identical DNA can look completely different here. [[roadmap]]",
biology="Epigenetic state regulates which genes can be transcribed without changing the DNA sequence. [[allis]] Methylation of cytosines in CpG-rich promoters is generally associated with gene silencing. [[jones]] Accessible chromatin marks active promoters and enhancers, and histone modifications such as H3K27ac and H3K27me3 mark active and Polycomb-repressed regions. [[encode,roadmap]] Epigenomes are strongly cell-type specific. [[roadmap]]",
assays=[
 ["Methylation arrays (Illumina EPIC)", "The EPIC array measures methylation at more than 850,000 CpG sites and is widely used in cohorts and for epigenetic clocks. [[pidsley,horvath]]"],
 ["WGBS, RRBS and EM-seq", "Bisulfite or enzymatic conversion followed by sequencing gives methylation calls at single-base resolution. [[bismark,emseq]]"],
 ["Native long-read methylation", "Nanopore and PacBio reads detect 5-methylcytosine directly, without chemical conversion. [[logsdon]]"],
 ["ATAC-seq and scATAC-seq", "The Tn5 transposase inserts sequencing adapters preferentially into open chromatin. [[buenrostro]]"],
 ["ChIP-seq and CUT&Tag", "Antibodies enrich DNA bound by a histone mark or transcription factor; CUT&Tag tethers Tn5 to the antibody for low-input profiling. [[landt,kayaokur]]"],
 ["Hi-C", "Proximity ligation captures which genomic regions contact each other in three dimensions. [[lieberman]]"]],
shape="Methylation data form a samples x CpG matrix of beta values between 0 and 1. [[du2010]] Accessibility data form cells or samples x peaks (or genomic bins) count matrices. [[chen2019]]",
noise=[
 "Cell-type composition is the dominant confounder in bulk methylation data and can be estimated with reference-based deconvolution. [[houseman]]",
 "Beta values are heteroscedastic near 0 and 1, so M-values (log2 of beta divided by 1 minus beta) are preferred for linear models. [[du2010]]",
 "Array probes can cross-hybridise or overlap SNPs, which produces artefactual signal that should be masked. [[sesame]]",
 "The two probe designs on Illumina arrays (type I and type II) have different value distributions and need normalisation. [[teschendorff]]",
 "Single-cell ATAC data are extremely sparse and close to binary. [[chen2019]]",
 "ChIP-seq quality depends on antibody specificity and is assessed with metrics such as FRiP and strand cross-correlation. [[landt]]"],
pipeline=[
 "Arrays: import IDAT files and normalise with minfi or SeSAMe. [[minfi,sesame]]",
 "Bisulfite sequencing: trim adapters and align with a bisulfite-aware aligner such as Bismark. [[bismark]]",
 "ATAC and ChIP: align, remove duplicates and call peaks with MACS. [[macs]]",
 "Test for differential methylation on M-values. [[du2010]]",
 "Analyse motifs and single-cell accessibility with chromVAR, ArchR or Signac. [[chromvar,archr,signac]]"],
cs="Peaks, CpG sites and genes are all stored as intervals on genomic coordinates, for example in BED files, so interval overlap is the core join operation of the field. [[ucscbed]]",
)

T['transcriptomics'] = dict(
plain="Transcriptomics counts the RNA messages a cell is producing at the moment of sampling. [[conesa]] It is the most widely used dynamic readout, but RNA levels only partly predict protein levels. [[liu]]",
biology="Transcription converts DNA into RNA, and the amount of each RNA reflects both its synthesis and its degradation. [[yang]] RNA is the most commonly profiled dynamic layer because sequencing can measure all genes at once. [[conesa]] mRNA levels explain much, but not all, of the variation in protein levels, because translation and protein turnover are regulated separately. [[liu,li2014]]",
assays=[
 ["Bulk RNA-seq", "RNA is enriched by poly(A) selection or rRNA depletion before sequencing, and tens of millions of reads per sample are typical for gene-level differential expression. [[conesa]]"],
 ["Single-cell RNA-seq", "Droplet (10x Genomics) or plate-based (Smart-seq3) protocols use unique molecular identifiers to collapse PCR copies. [[zheng,smartseq3]]"],
 ["Spatial transcriptomics", "Sequencing-based spot arrays or imaging-based single-molecule methods measure expression in tissue sections with spatial coordinates. [[marx]]"],
 ["Long-read isoform sequencing", "Full-length transcripts sequenced on nanopore or PacBio reveal isoforms directly. [[glinos]]"]],
shape="Data form samples or cells x genes matrices of non-negative integer counts, covering about 20,000 protein-coding genes and many non-coding genes. [[frankish]] Single-cell matrices are highly sparse. [[heumos]]",
noise=[
 "Counts are overdispersed relative to a Poisson model and are usually modelled with a negative binomial distribution, Var(Y) = mu + alpha mu^2. [[deseq2,edger]]",
 "Library size and composition differ between samples, so size factors (DESeq2 median-of-ratios, edgeR TMM) are used instead of raw counts. [[deseq2,edger]]",
 "Single-cell data contain ambient RNA, doublets and low-quality cells with a high mitochondrial read fraction. [[heumos,wolock,ilicic]]",
 "Batch is often confounded with condition when samples are not randomised across processing runs. [[leek2010]]",
 "Treating cells from the same donor as independent replicates inflates false positives, and aggregating to pseudobulk per donor avoids this. [[squair]]"],
pipeline=[
 "Check read quality with FastQC and MultiQC. [[fastqc]]",
 "Quantify by alignment with STAR, or by pseudo-alignment with salmon or kallisto. [[star,salmon,kallisto]]",
 "Normalise and estimate dispersions. [[deseq2]]",
 "Test for differential expression with DESeq2, edgeR or limma-voom. [[deseq2,edger,voom]]",
 "Test gene sets, for example with GSEA and MSigDB. [[gsea,msigdb]]",
 "Single-cell: filter, normalise, select features, reduce dimensions, cluster and annotate with Scanpy, Seurat or scvi-tools. [[scanpy,seurat,scvi]]"],
cs="A single-cell dataset is a sparse count matrix plus a cell-cell nearest-neighbour graph built on a low-dimensional embedding. [[scanpy]] Clusters are hypotheses, and how many you find depends on a resolution parameter that you choose. [[heumos]]",
)

T['proteomics'] = dict(
plain="Proteomics identifies and quantifies the proteins themselves, the molecules that carry out most cellular functions and that most drugs act on. [[aeb2016,santos]]",
biology="Proteins are the main functional molecules of the cell, and their abundance and activity are shaped by translation, degradation and post-translational modifications such as phosphorylation. [[aeb2016,aeb2018]] Plasma protein concentrations span more than 10 orders of magnitude, from albumin to low-abundance signalling proteins, which limits how deeply plasma can be measured. [[anderson]]",
assays=[
 ["Bottom-up LC-MS/MS, DDA", "Proteins are digested with trypsin, peptides are separated by liquid chromatography, and the most intense precursor ions are selected for fragmentation. [[aeb2003,ludwig]]"],
 ["Bottom-up LC-MS/MS, DIA", "All precursors in successive m/z windows are fragmented, which gives more reproducible quantification and fewer missing values than DDA. [[ludwig]]"],
 ["Isobaric labelling (TMT)", "Isobaric tags multiplex up to 18 samples in one run, and co-isolated peptides cause ratio compression. [[tmt18,ting]]"],
 ["Affinity proteomics", "Olink (proximity extension) and SomaScan (aptamers) measure predefined proteins at high throughput in plasma. [[assarsson,gold]]"]],
shape="Data form a samples x protein groups matrix of log intensities, and deep cell-line proteomes reach about 10,000 proteins. [[bekker]] Missing values are common. [[lazar]]",
noise=[
 "Missing values are often missing not at random, because low-abundance proteins fall below detection, and the choice of imputation changes the results. [[lazar]]",
 "Peptides shared between proteins make protein inference ambiguous, so results are reported as protein groups. [[nesv]]",
 "Identification errors are controlled with a target-decoy false discovery rate, usually 1%. [[elias]]",
 "Run-order drift and sample preparation batches add technical variation that must be designed around. [[leek2010]]",
 "Affinity assays measure binding, and protein-altering variants can change binding and mimic differences in abundance. [[sun2018]]"],
pipeline=[
 "Convert raw spectra to mzML with ProteoWizard. [[pwiz]]",
 "Search and quantify with MaxQuant, FragPipe (MSFragger) or DIA-NN. [[maxquant,msfragger,diann]]",
 "Control the false discovery rate and infer proteins. [[elias,nesv]]",
 "Normalise and handle missing values according to their mechanism. [[lazar]]",
 "Test for differential abundance, for example with MSstats. [[msstats]]"],
cs="Peptide identification is a search and ranking problem: observed fragment spectra are scored against theoretical spectra from a sequence database, and decoy sequences estimate the null score distribution. [[elias]]",
)

T['metabolomics'] = dict(
plain="Metabolomics measures the small molecules that cells consume and produce. [[hmdb]] These molecules sit closest to the observable phenotype and respond quickly to diet, drugs and sample handling. [[hmdb,lu]]",
biology="Metabolite levels integrate enzyme activity, substrate availability, diet, drugs and microbial metabolism. [[hmdb]] Metabolites are reactive and can interconvert during sample handling, so collection, quenching and storage strongly affect the result. [[lu]]",
assays=[
 ["Untargeted LC-MS", "High-resolution MS detects thousands of features, many of unknown identity. [[dunn]]"],
 ["Targeted LC-MS/MS", "Predefined metabolites are quantified against standards, which is accurate but limited in coverage. [[lu]]"],
 ["GC-MS", "Volatile or chemically derivatised metabolites are separated by gas chromatography and identified with reproducible spectral libraries. [[lu]]"],
 ["NMR", "NMR is less sensitive than MS but highly reproducible and quantitative. [[emwas]]"]],
shape="Data form a samples x features matrix, where an untargeted feature is a pair of m/z and retention time. [[xcms]] One metabolite can give many features through isotopes, adducts and in-source fragments. [[mahieu]]",
noise=[
 "Annotation confidence ranges from an exact mass match to confirmation with a reference standard, and it should be reported as a confidence level. [[schymanski,sumner]]",
 "Signal drifts across long runs and is corrected with pooled quality-control samples. [[dunn]]",
 "Ion suppression from the sample matrix distorts quantification. [[annesley]]",
 "Feature redundancy inflates dimensionality and the multiple-testing burden. [[mahieu]]",
 "Intensities are right-skewed, so log transformation and scaling (for example Pareto scaling) are standard. [[vandenberg]]"],
pipeline=[
 "Convert raw files to mzML. [[pwiz]]",
 "Pick, align and gap-fill peaks with XCMS, MS-DIAL or MZmine. [[xcms,msdial,mzmine]]",
 "Correct drift with pooled QC samples and filter features found in blanks. [[dunn]]",
 "Annotate with spectral libraries, SIRIUS or GNPS molecular networking. [[sirius,gnps]]",
 "Run statistics and pathway analysis, for example in MetaboAnalyst. [[metaboanalyst]]"],
cs="Untargeted metabolomics is largely a two-dimensional signal-processing problem (m/z and retention time) followed by an uncertain annotation step. [[xcms,schymanski]] Unannotated features should be treated as anonymous measurements, not as named compounds. [[schymanski]]",
)

T['lipidomics'] = dict(
plain="Lipidomics focuses on fats and fat-like molecules: the building blocks of membranes, energy stores and many signalling molecules. [[fahy,vanmeer]]",
biology="Lipids form membranes, store energy and act as signalling molecules. [[vanmeer,fahy]] A lipid class shares a head group, while individual species differ in fatty acyl chain length, unsaturation and position, which produces many isomers with identical mass. [[liebisch]] Lipidomics is a specialised branch of metabolomics with its own nomenclature and reporting standards. [[liebisch,liebisch2019]]",
assays=[
 ["LC-MS/MS lipidomics", "Reversed-phase chromatography separates lipids by their chains, while HILIC separates them by class. [[cajka]]"],
 ["Shotgun (direct infusion) lipidomics", "Lipids are infused without chromatography, which gives high throughput but more isobaric overlap. [[han]]"],
 ["Targeted panels with internal standards", "Class-specific internal standards allow quantification within each lipid class. [[liebisch2019]]"]],
shape="Data form a samples x lipid species matrix, annotated at species level (PC 34:1) or molecular species level (PC 16:0_18:1). [[liebisch]]",
noise=[
 "The reported annotation level must match the evidence, because sum composition is a weaker claim than defined acyl chains. [[liebisch]]",
 "Isobaric and isomeric overlap and in-source fragmentation can create misannotations. [[liebisch2019]]",
 "Quantification needs class-matched internal standards because response factors differ between classes. [[liebisch2019]]",
 "Pre-analytical handling such as storage and extraction changes lipid profiles. [[liebisch2019]]"],
pipeline=[
 "Extract lipids, for example with the MTBE method, after adding internal standards. [[matyash]]",
 "Detect and annotate peaks with MS-DIAL or LipidXplorer. [[msdial,herzog]]",
 "Normalise lipid names to LIPID MAPS shorthand with Goslin. [[goslin,liebisch]]",
 "Normalise within lipid classes and run statistics. [[liebisch2019]]",
 "Test lipid ontology enrichment with LION. [[lion]]"],
cs="Lipid names follow a structured grammar that encodes a hierarchy (category, class, species, molecular species), so parse them with a grammar-based tool such as Goslin rather than ad hoc regular expressions. [[goslin]]",
)

T['microbiome'] = dict(
plain="Microbiome studies ask which microbes live in or on us and what they are doing. [[lynch]] The data report proportions rather than absolute amounts, which changes the maths. [[gloor]]",
biology="Host-associated microbes metabolise dietary compounds and drugs, shape the immune system and produce metabolites such as short-chain fatty acids that enter the host. [[lynch]] Low-biomass samples such as tissue or blood are vulnerable to contamination from laboratory reagents. [[salter]]",
assays=[
 ["16S rRNA amplicon sequencing", "A variable region of the 16S rRNA gene is amplified, and short regions such as V4 often resolve only genus level. [[johnson16s]]"],
 ["Shotgun metagenomics", "All DNA in the sample is sequenced, giving species or strain resolution and functional genes. [[quince]]"],
 ["Metatranscriptomics", "Community RNA is sequenced to infer which functions are active. [[humann]]"]],
shape="Data form samples x taxa (or gene families) count matrices with many zeros and a total constrained by sequencing depth. [[gloor]]",
noise=[
 "Data are compositional, so an increase in one taxon forces apparent decreases in others. [[gloor]]",
 "Zeros arise both from true absence and from undersampling. [[gloor]]",
 "Reagent contamination distorts low-biomass samples, and negative controls with tools such as decontam help remove it. [[salter,decontam]]",
 "Rarefying discards data, so compositional or model-based methods such as ANCOM-BC or ALDEx2 are preferred for differential abundance. [[mcmurdie,ancombc,aldex2]]"],
pipeline=[
 "Amplicon data: denoise to exact sequence variants with DADA2 in QIIME 2 and assign taxonomy. [[dada2,qiime2]]",
 "Shotgun data: remove host reads and profile taxa with MetaPhlAn or Kraken 2. [[metaphlan,kraken2]]",
 "Profile functions with HUMAnN. [[humann]]",
 "Analyse diversity and apply compositional transforms such as CLR. [[gloor]]",
 "Test differential abundance with ANCOM-BC or ALDEx2. [[ancombc,aldex2]]"],
cs="Relative abundance vectors live on a simplex, so Euclidean distances and Pearson correlations on raw proportions are misleading; log-ratio transforms such as the centred log-ratio are used instead. [[gloor]]",
)

GLOSS = {
 "Chromatin": "DNA packaged around histone proteins, together with chemical marks on DNA and histones that influence which genes can be transcribed. [[allis]]",
 "Codon": "A group of three bases in mRNA that specifies one amino acid or a stop signal; 64 codons encode 20 standard amino acids plus stop. [[ncbigc]]",
 "Electrospray ionisation (ESI)": "The ion source used in most LC-MS instruments, which turns molecules in solution into gas-phase ions. [[fenn]]",
 "Exon": "A segment of a gene that remains in the mature mRNA; most exon sequence codes for protein, and the first and last exons also contain non-coding UTRs. [[lander,mignone]]",
 "Flow cell": "The glass slide inside an Illumina sequencer where DNA fragments are amplified into clusters and imaged. [[bentley]]",
 "Intron": "A non-coding segment of a gene that is transcribed and then removed by splicing. [[pan]]",
 "Promoter": "Regulatory DNA just upstream of a gene where RNA polymerase and transcription factors bind to start transcription. [[encode]]",
 "Retention time": "The time at which a molecule leaves the chromatography column; together with m/z it defines an LC-MS feature. [[xcms]]",
 "UTR": "Untranslated region at the 5' or 3' end of an mRNA, kept in the mRNA but not translated, which regulates stability, localisation and translation. [[mignone]]",
 "Allele": "One of the alternative sequences at a genomic position; humans carry two alleles at each autosomal site. [[g1k]]",
 "Batch effect": "Systematic technical variation tied to a processing group (date, plate, operator, instrument) rather than to biology. [[leek2010]]",
 "Beta value / M-value": "Beta is the methylated fraction at a CpG (0 to 1); M = log2(beta / (1 - beta)) behaves better in linear models. [[du2010]]",
 "Biological vs technical replicate": "Independent biological units (donors, animals, cultures) versus repeated measurements of the same material; only biological replicates support conclusions about a population. [[squair]]",
 "CITE-seq": "A single-cell method that measures RNA and surface proteins in the same cell. [[heumos]]",
 "CLR transform": "Centred log-ratio: the log of each component divided by the geometric mean of the composition, used for compositional data. [[gloor]]",
 "Coverage / depth": "The average number of reads covering each base; 30x means each base is covered by about 30 reads. [[bentley]]",
 "CpG": "A cytosine followed by a guanine on the same strand, the main context for DNA methylation in mammals. [[jones]]",
 "Deconvolution": "Estimating cell-type proportions from a bulk mixture. [[houseman]]",
 "Dispersion": "In the negative binomial model, the extra-Poisson variance parameter alpha in Var = mu + alpha mu^2. [[deseq2]]",
 "Doublet": "Two cells captured in one droplet in single-cell sequencing, giving a hybrid profile. [[wolock]]",
 "eQTL / pQTL / mQTL": "Genetic variants associated with expression, protein or methylation levels. [[hasin,sun2018]]",
 "FDR": "False discovery rate, the expected proportion of false positives among the rejected hypotheses; the Benjamini-Hochberg procedure controls it. [[bh]]",
 "FASTQ": "A text format storing read sequences with a Phred quality score for each base. [[cock]]",
 "Fold change (log2FC)": "The ratio of mean abundances between conditions on the log2 scale, which should be shrunk for genes with low counts. [[zhu_apeglm]]",
 "Gene vs transcript vs isoform": "One gene can produce several transcripts (isoforms) through alternative splicing and alternative start or end sites. [[frankish,pan]]",
 "GRCh38 / hg38": "The current primary human reference assembly, whose coordinates differ from GRCh37/hg19, so builds must never be mixed. [[frankish]]",
 "Germline vs somatic": "Inherited variants present in all cells versus variants acquired in a subset of cells, for example a tumour. [[stratton]]",
 "HVG": "Highly variable genes, selected before dimensionality reduction in single-cell analysis. [[heumos]]",
 "Imputation": "Filling missing values; in proteomics the missingness mechanism determines which method is defensible. [[lazar]]",
 "Library size": "The total number of reads or UMIs per sample or cell, a technical factor that must be normalised out. [[deseq2]]",
 "MNAR": "Missing not at random: the chance that a value is missing depends on the value itself, for example low abundance below detection. [[lazar]]",
 "m/z": "Mass-to-charge ratio, the quantity a mass spectrometer measures. [[aeb2003]]",
 "Multiome": "Joint single-cell RNA and ATAC measurement from the same nucleus. [[heumos]]",
 "Peak": "A genomic interval with enriched signal in ATAC or ChIP data, or a chromatographic feature in MS data. [[macs,xcms]]",
 "Phred score": "Q = -10 log10(P_error), so Q30 means a 1 in 1,000 chance that the base call is wrong. [[ewing]]",
 "Pseudobulk": "Summing single-cell counts per sample and cell type to run statistics at the sample level. [[squair]]",
 "PSM": "Peptide-spectrum match, the basic identification unit in MS proteomics. [[elias]]",
 "Reference genome": "A representative assembly used for alignment, which causes reference bias for divergent haplotypes. [[ballouz]]",
 "Size factor": "A per-sample scaling factor used to normalise counts, for example DESeq2 median-of-ratios. [[deseq2]]",
 "Splicing": "Removal of introns from pre-mRNA; alternative splicing creates isoforms. [[pan]]",
 "UMI": "Unique molecular identifier, a random barcode attached before amplification so that PCR copies can be collapsed. [[zheng]]",
 "VAF": "Variant allele fraction, the proportion of reads supporting the alternative allele. [[carter]]",
 "Vertical / horizontal / diagonal integration": "Integration across layers on the same samples, across batches of the same layer, or across different layers on different samples. [[argel2021]]",
}

FORMATS_TXT = {
 'fastq': ["Header line: instrument, run, flowcell, lane, tile and cluster coordinates, then read number, filter flag and sample index. [[cock]]",
           "The base calls (A, C, G, T or N). [[cock]]",
           "A separator line, which may repeat the header. [[cock]]",
           "The quality string, one character per base; Phred = ASCII code minus 33, so I = 40 and F = 37. [[cock,ewing]]"],
 'bam': ["Header line with the format version and sort order; most tools expect coordinate-sorted files for indexing and variant calling. [[samspec]]",
         "One line per reference sequence with its name and length (here chromosome 17 of GRCh38); these must match your reference FASTA. [[samspec]]",
         "Read group: which sample, library and platform the reads came from, which GATK requires for merging and tracking samples. [[samspec,mckenna]]",
         "Program line recording the exact command that produced the file. [[samspec]]",
         "One alignment: 11 mandatory tab-separated fields (QNAME, FLAG, RNAME, 1-based POS, MAPQ, CIGAR, RNEXT, PNEXT, TLEN, SEQ, QUAL) followed by optional tags such as NM (edit distance), MD (mismatch positions) and RG (read group). [[samspec,samtools]]",
         "BAM stores the same content as SAM in compressed binary blocks, so it is viewed through samtools; after sorting, samtools index creates a .bai index for random access by region. [[samtools,danecek2021]]"],
 'cram': ["CRAM stores each read as differences from a reference genome, so files are considerably smaller than BAM. [[fritz]]",
          "The M5 tag is a checksum of each reference sequence, and decoding requires exactly the same reference that was used to write the file. [[samspec]]",
          "Reading a region needs the reference FASTA (-T); the index file is .crai instead of .bai. [[danecek2021]]",
          "samtools quickcheck tests file integrity and samtools flagstat summarises mapped, paired and duplicate reads. [[danecek2021]]"],
 'vcf': ["The header row names the fixed columns and the sample columns. [[danecek2011]]",
         "Chromosome and 1-based position, dbSNP ID, reference and alternative alleles, Phred-scaled quality, filter status, site-level INFO fields, then per-sample fields: genotype 0/1 (heterozygous), allelic depths (31 reference and 33 alternative reads) and total depth 64. Values are illustrative. [[danecek2011,samspec]]"],
 'bed': ["Chromosome, start (0-based), end (exclusive), name, score, strand, signal value, -log10 p, -log10 q and summit offset; BED is 0-based half-open, whereas VCF and GTF are 1-based closed. [[ucscbed]]"],
 'h5ad': ["The main matrix, cells x genes, usually stored as a sparse CSR matrix. [[anndata]]",
          "Per-cell metadata: sample, donor, batch, QC metrics and cluster labels. [[anndata]]",
          "Per-gene metadata: Ensembl IDs, gene symbols and highly variable gene flags. [[anndata]]",
          "Raw counts kept in a layer before normalisation, which many models require. [[anndata,scvi]]",
          "Embeddings such as PCA and UMAP coordinates, aligned to cells. [[anndata,scanpy]]",
          "The k-nearest-neighbour graph stored as a sparse cell x cell matrix. [[anndata,scanpy]]"],
}

QUIZ_REFS = [['crick'], ['pan','lander'], ['mignone'], ['jones','allis'], ['pan','glinos'], ['schw_dummy'], ['aeb2003'], ['lazar'], ['fritz','samspec'], ['bentley']]
