/* OmicsPrimer 2 content model. Every cited sentence ends with [[key]] markers that resolve in CITES. */

const CITES = {
 "crick": {
  "t": "Crick (1970). Nature 227:561.",
  "u": "https://doi.org/10.1038/227561a0"
 },
 "lander": {
  "t": "Lander et al. (2001). Nature 409:860.",
  "u": "https://doi.org/10.1038/35057062"
 },
 "nurk": {
  "t": "Nurk et al. (2022). Science 376:44.",
  "u": "https://doi.org/10.1126/science.abj6987"
 },
 "g1k": {
  "t": "1000 Genomes Project Consortium (2015). Nature 526:68.",
  "u": "https://doi.org/10.1038/nature15393"
 },
 "stratton": {
  "t": "Stratton et al. (2009). Nature 458:719.",
  "u": "https://doi.org/10.1038/nature07943"
 },
 "frankish": {
  "t": "Frankish et al. (2019). Nucleic Acids Res 47:D766.",
  "u": "https://doi.org/10.1093/nar/gky955"
 },
 "encode": {
  "t": "ENCODE Project Consortium (2012). Nature 489:57.",
  "u": "https://doi.org/10.1038/nature11247"
 },
 "mignone": {
  "t": "Mignone et al. (2002). Genome Biol 3:reviews0004.",
  "u": "https://doi.org/10.1186/gb-2002-3-3-reviews0004"
 },
 "pan": {
  "t": "Pan et al. (2008). Nat Genet 40:1413.",
  "u": "https://doi.org/10.1038/ng.259"
 },
 "roadmap": {
  "t": "Roadmap Epigenomics Consortium (2015). Nature 518:317.",
  "u": "https://doi.org/10.1038/nature14248"
 },
 "allis": {
  "t": "Allis & Jenuwein (2016). Nat Rev Genet 17:487.",
  "u": "https://doi.org/10.1038/nrg.2016.59"
 },
 "jones": {
  "t": "Jones (2012). Nat Rev Genet 13:484.",
  "u": "https://doi.org/10.1038/nrg3230"
 },
 "henikoff": {
  "t": "Henikoff & Shilatifard (2011). Trends Genet 27:389.",
  "u": "https://doi.org/10.1016/j.tig.2011.06.006"
 },
 "yang": {
  "t": "Yang et al. (2003). Genome Res 13:1863.",
  "u": "https://doi.org/10.1101/gr.1272403"
 },
 "tani": {
  "t": "Tani et al. (2012). Genome Res 22:947.",
  "u": "https://doi.org/10.1101/gr.130559.111"
 },
 "conesa": {
  "t": "Conesa et al. (2016). Genome Biol 17:13.",
  "u": "https://doi.org/10.1186/s13059-016-0881-8"
 },
 "aeb2016": {
  "t": "Aebersold & Mann (2016). Nature 537:347.",
  "u": "https://doi.org/10.1038/nature19949"
 },
 "aeb2018": {
  "t": "Aebersold et al. (2018). Nat Chem Biol 14:206.",
  "u": "https://doi.org/10.1038/nchembio.2576"
 },
 "aeb2003": {
  "t": "Aebersold & Mann (2003). Nature 422:198.",
  "u": "https://doi.org/10.1038/nature01511"
 },
 "santos": {
  "t": "Santos et al. (2017). Nat Rev Drug Discov 16:19.",
  "u": "https://doi.org/10.1038/nrd.2016.230"
 },
 "liu": {
  "t": "Liu, Beyer & Aebersold (2016). Cell 165:535.",
  "u": "https://doi.org/10.1016/j.cell.2016.03.014"
 },
 "li2014": {
  "t": "Li, Bickel & Biggin (2014). PeerJ 2:e270.",
  "u": "https://doi.org/10.7717/peerj.270"
 },
 "lu": {
  "t": "Lu et al. (2017). Annu Rev Biochem 86:277.",
  "u": "https://doi.org/10.1146/annurev-biochem-061516-044952"
 },
 "hmdb": {
  "t": "Wishart et al. (2022). Nucleic Acids Res 50:D622.",
  "u": "https://doi.org/10.1093/nar/gkab1062"
 },
 "fahy": {
  "t": "Fahy et al. (2005). J Lipid Res 46:839.",
  "u": "https://doi.org/10.1194/jlr.E400004-JLR200"
 },
 "vanmeer": {
  "t": "van Meer, Voelker & Feigenson (2008). Nat Rev Mol Cell Biol 9:112.",
  "u": "https://doi.org/10.1038/nrm2330"
 },
 "liebisch": {
  "t": "Liebisch et al. (2020). J Lipid Res 61:1539.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/33037133/"
 },
 "liebisch2019": {
  "t": "Liebisch et al. (2019). Nat Metab 1:745.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/32694765/"
 },
 "hasin": {
  "t": "Hasin, Seldin & Lusis (2017). Genome Biol 18:83.",
  "u": "https://doi.org/10.1186/s13059-017-1215-1"
 },
 "lazar": {
  "t": "Lazar et al. (2016). J Proteome Res 15:1116.",
  "u": "https://doi.org/10.1021/acs.jproteome.5b00981"
 },
 "deseq2": {
  "t": "Love, Huber & Anders (2014). Genome Biol 15:550.",
  "u": "https://doi.org/10.1186/s13059-014-0550-8"
 },
 "heumos": {
  "t": "Heumos et al. (2023). Nat Rev Genet 24:550.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/37002403/"
 },
 "leek2010": {
  "t": "Leek et al. (2010). Nat Rev Genet 11:733.",
  "u": "https://doi.org/10.1038/nrg2825"
 },
 "gloor": {
  "t": "Gloor et al. (2017). Front Microbiol 8:2224.",
  "u": "https://doi.org/10.3389/fmicb.2017.02224"
 },
 "anderson": {
  "t": "Anderson & Anderson (2002). Mol Cell Proteomics 1:845.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/12488461/"
 },
 "schymanski": {
  "t": "Schymanski et al. (2014). Environ Sci Technol 48:2097.",
  "u": "https://doi.org/10.1021/es5002105"
 },
 "bh": {
  "t": "Benjamini & Hochberg (1995). J R Stat Soc B 57:289.",
  "u": "https://doi.org/10.1111/j.2517-6161.1995.tb02031.x"
 },
 "argel2021": {
  "t": "Argelaguet et al. (2021). Nat Biotechnol 39:1202.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/33941931/"
 },
 "ncbigc": {
  "t": "NCBI. The Genetic Codes, standard code.",
  "u": "https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi"
 },
 "bentley": {
  "t": "Bentley et al. (2008). Nature 456:53.",
  "u": "https://doi.org/10.1038/nature07517"
 },
 "jain": {
  "t": "Jain et al. (2016). Genome Biol 17:239.",
  "u": "https://doi.org/10.1186/s13059-016-1103-0"
 },
 "wenger": {
  "t": "Wenger et al. (2019). Nat Biotechnol 37:1155.",
  "u": "https://doi.org/10.1038/s41587-019-0217-9"
 },
 "zheng": {
  "t": "Zheng et al. (2017). Nat Commun 8:14049.",
  "u": "https://doi.org/10.1038/ncomms14049"
 },
 "pidsley": {
  "t": "Pidsley et al. (2016). Genome Biol 17:208.",
  "u": "https://doi.org/10.1186/s13059-016-1066-1"
 },
 "ludwig": {
  "t": "Ludwig et al. (2018). Mol Syst Biol 14:e8126.",
  "u": "https://doi.org/10.15252/msb.20178126"
 },
 "fenn": {
  "t": "Fenn et al. (1989). Science 246:64.",
  "u": "https://doi.org/10.1126/science.2675315"
 },
 "assarsson": {
  "t": "Assarsson et al. (2014). PLoS One 9:e95192.",
  "u": "https://doi.org/10.1371/journal.pone.0095192"
 },
 "gold": {
  "t": "Gold et al. (2010). PLoS One 5:e15004.",
  "u": "https://doi.org/10.1371/journal.pone.0015004"
 },
 "emwas": {
  "t": "Emwas et al. (2019). Metabolites 9:123.",
  "u": "https://doi.org/10.3390/metabo9070123"
 },
 "dorado": {
  "t": "Oxford Nanopore Technologies. Dorado basecaller documentation.",
  "u": "https://github.com/nanoporetech/dorado"
 },
 "buenrostro": {
  "t": "Buenrostro et al. (2013). Nat Methods 10:1213.",
  "u": "https://doi.org/10.1038/nmeth.2688"
 },
 "landt": {
  "t": "Landt et al. (2012). Genome Res 22:1813.",
  "u": "https://doi.org/10.1101/gr.136184.111"
 },
 "kayaokur": {
  "t": "Kaya-Okur et al. (2019). Nat Commun 10:1930.",
  "u": "https://doi.org/10.1038/s41467-019-09982-5"
 },
 "lieberman": {
  "t": "Lieberman-Aiden et al. (2009). Science 326:289.",
  "u": "https://doi.org/10.1126/science.1181369"
 },
 "bismark": {
  "t": "Krueger & Andrews (2011). Bioinformatics 27:1571.",
  "u": "https://doi.org/10.1093/bioinformatics/btr167"
 },
 "du2010": {
  "t": "Du et al. (2010). BMC Bioinformatics 11:587.",
  "u": "https://doi.org/10.1186/1471-2105-11-587"
 },
 "houseman": {
  "t": "Houseman et al. (2012). BMC Bioinformatics 13:86.",
  "u": "https://doi.org/10.1186/1471-2105-13-86"
 },
 "macs": {
  "t": "Zhang et al. (2008). Genome Biol 9:R137.",
  "u": "https://doi.org/10.1186/gb-2008-9-9-r137"
 },
 "emseq": {
  "t": "Vaisvila et al. (2021). Genome Res 31:1280.",
  "u": "https://doi.org/10.1101/gr.266551.120"
 },
 "chen2019": {
  "t": "Chen et al. (2019). Genome Biol 20:241.",
  "u": "https://doi.org/10.1186/s13059-019-1854-5"
 },
 "mckenna": {
  "t": "McKenna et al. (2010). Genome Res 20:1297.",
  "u": "https://doi.org/10.1101/gr.107524.110"
 },
 "poplin": {
  "t": "Poplin et al. (2018). Nat Biotechnol 36:983.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/30247488/"
 },
 "bwa": {
  "t": "Li & Durbin (2009). Bioinformatics 25:1754.",
  "u": "https://doi.org/10.1093/bioinformatics/btp324"
 },
 "minimap2": {
  "t": "Li (2018). Bioinformatics 34:3094.",
  "u": "https://doi.org/10.1093/bioinformatics/bty191"
 },
 "vep": {
  "t": "McLaren et al. (2016). Genome Biol 17:122.",
  "u": "https://doi.org/10.1186/s13059-016-0974-4"
 },
 "gnomad": {
  "t": "Karczewski et al. (2020). Nature 581:434.",
  "u": "https://doi.org/10.1038/s41586-020-2308-7"
 },
 "mutect": {
  "t": "Cibulskis et al. (2013). Nat Biotechnol 31:213.",
  "u": "https://doi.org/10.1038/nbt.2514"
 },
 "price": {
  "t": "Price et al. (2006). Nat Genet 38:904.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/16862161/"
 },
 "star": {
  "t": "Dobin et al. (2013). Bioinformatics 29:15.",
  "u": "https://doi.org/10.1093/bioinformatics/bts635"
 },
 "salmon": {
  "t": "Patro et al. (2017). Nat Methods 14:417.",
  "u": "https://doi.org/10.1038/nmeth.4197"
 },
 "kallisto": {
  "t": "Bray et al. (2016). Nat Biotechnol 34:525.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/27043002/"
 },
 "edger": {
  "t": "Robinson, McCarthy & Smyth (2010). Bioinformatics 26:139.",
  "u": "https://doi.org/10.1093/bioinformatics/btp616"
 },
 "voom": {
  "t": "Law et al. (2014). Genome Biol 15:R29.",
  "u": "https://doi.org/10.1186/gb-2014-15-2-r29"
 },
 "squair": {
  "t": "Squair et al. (2021). Nat Commun 12:5692.",
  "u": "https://doi.org/10.1038/s41467-021-25960-2"
 },
 "scanpy": {
  "t": "Wolf, Angerer & Theis (2018). Genome Biol 19:15.",
  "u": "https://doi.org/10.1186/s13059-017-1382-0"
 },
 "seurat": {
  "t": "Hao et al. (2021). Cell 184:3573.",
  "u": "https://doi.org/10.1016/j.cell.2021.04.048"
 },
 "scvi": {
  "t": "Lopez et al. (2018). Nat Methods 15:1053.",
  "u": "https://doi.org/10.1038/s41592-018-0229-2"
 },
 "smartseq3": {
  "t": "Hagemann-Jensen et al. (2020). Nat Biotechnol 38:708.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/32518404/"
 },
 "marx": {
  "t": "Marx (2021). Nat Methods 18:9.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/33408395/"
 },
 "glinos": {
  "t": "Glinos et al. (2022). Nature 608:353.",
  "u": "https://doi.org/10.1038/s41586-022-05035-y"
 },
 "wolock": {
  "t": "Wolock, Lopez & Klein (2019). Cell Syst 8:281.",
  "u": "https://doi.org/10.1016/j.cels.2018.11.005"
 },
 "ilicic": {
  "t": "Ilicic et al. (2016). Genome Biol 17:29.",
  "u": "https://doi.org/10.1186/s13059-016-0888-1"
 },
 "gsea": {
  "t": "Subramanian et al. (2005). Proc Natl Acad Sci USA 102:15545.",
  "u": "https://doi.org/10.1073/pnas.0506580102"
 },
 "msigdb": {
  "t": "Liberzon et al. (2015). Cell Syst 1:417.",
  "u": "https://doi.org/10.1016/j.cels.2015.12.004"
 },
 "zhu_apeglm": {
  "t": "Zhu, Ibrahim & Love (2019). Bioinformatics 35:2084.",
  "u": "https://doi.org/10.1093/bioinformatics/bty895"
 },
 "maxquant": {
  "t": "Cox & Mann (2008). Nat Biotechnol 26:1367.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/19029910/"
 },
 "msfragger": {
  "t": "Kong et al. (2017). Nat Methods 14:513.",
  "u": "https://doi.org/10.1038/nmeth.4256"
 },
 "diann": {
  "t": "Demichev et al. (2020). Nat Methods 17:41.",
  "u": "https://doi.org/10.1038/s41592-019-0638-x"
 },
 "elias": {
  "t": "Elias & Gygi (2007). Nat Methods 4:207.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/17327847/"
 },
 "nesv": {
  "t": "Nesvizhskii & Aebersold (2005). Mol Cell Proteomics 4:1419.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/16009968/"
 },
 "ting": {
  "t": "Ting et al. (2011). Nat Methods 8:937.",
  "u": "https://doi.org/10.1038/nmeth.1714"
 },
 "tmt18": {
  "t": "Li et al. (2021). J Proteome Res 20:2964.",
  "u": "https://doi.org/10.1021/acs.jproteome.1c00168"
 },
 "bekker": {
  "t": "Bekker-Jensen et al. (2017). Cell Syst 4:587.",
  "u": "https://doi.org/10.1016/j.cels.2017.05.009"
 },
 "sun2018": {
  "t": "Sun et al. (2018). Nature 558:73.",
  "u": "https://doi.org/10.1038/s41586-018-0175-2"
 },
 "msstats": {
  "t": "Choi et al. (2014). Bioinformatics 30:2524.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/24794931/"
 },
 "pwiz": {
  "t": "Chambers et al. (2012). Nat Biotechnol 30:918.",
  "u": "https://doi.org/10.1038/nbt.2377"
 },
 "xcms": {
  "t": "Smith et al. (2006). Anal Chem 78:779.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/16448051/"
 },
 "msdial": {
  "t": "Tsugawa et al. (2015). Nat Methods 12:523.",
  "u": "https://doi.org/10.1038/nmeth.3393"
 },
 "mzmine": {
  "t": "Schmid et al. (2023). Nat Biotechnol 41:447.",
  "u": "https://doi.org/10.1038/s41587-023-01690-2"
 },
 "gnps": {
  "t": "Wang et al. (2016). Nat Biotechnol 34:828.",
  "u": "https://doi.org/10.1038/nbt.3597"
 },
 "sirius": {
  "t": "Duhrkop et al. (2019). Nat Methods 16:299.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/30886413/"
 },
 "dunn": {
  "t": "Dunn et al. (2011). Nat Protoc 6:1060.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/21720319/"
 },
 "metaboanalyst": {
  "t": "Pang et al. (2021). Nucleic Acids Res 49:W388.",
  "u": "https://doi.org/10.1093/nar/gkab382"
 },
 "annesley": {
  "t": "Annesley (2003). Clin Chem 49:1041.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/12816898/"
 },
 "vandenberg": {
  "t": "van den Berg et al. (2006). BMC Genomics 7:142.",
  "u": "https://doi.org/10.1186/1471-2164-7-142"
 },
 "mahieu": {
  "t": "Mahieu & Patti (2017). Anal Chem 89:10397.",
  "u": "https://doi.org/10.1021/acs.analchem.7b02380"
 },
 "sumner": {
  "t": "Sumner et al. (2007). Metabolomics 3:211.",
  "u": "https://doi.org/10.1007/s11306-007-0082-2"
 },
 "matyash": {
  "t": "Matyash et al. (2008). J Lipid Res 49:1137.",
  "u": "https://doi.org/10.1194/jlr.D700041-JLR200"
 },
 "han": {
  "t": "Han & Gross (2005). Mass Spectrom Rev 24:367.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/15389848/"
 },
 "goslin": {
  "t": "Kopczynski et al. (2020). Anal Chem 92:10957.",
  "u": "https://doi.org/10.1021/acs.analchem.0c01690"
 },
 "lion": {
  "t": "Molenaar et al. (2019). GigaScience 8:giz061.",
  "u": "https://doi.org/10.1093/gigascience/giz061"
 },
 "cajka": {
  "t": "Cajka & Fiehn (2014). Trends Analyt Chem 61:192.",
  "u": "https://doi.org/10.1016/j.trac.2014.04.017"
 },
 "herzog": {
  "t": "Herzog et al. (2011). Genome Biol 12:R8.",
  "u": "https://doi.org/10.1186/gb-2011-12-1-r8"
 },
 "qiime2": {
  "t": "Bolyen et al. (2019). Nat Biotechnol 37:852.",
  "u": "https://doi.org/10.1038/s41587-019-0209-9"
 },
 "dada2": {
  "t": "Callahan et al. (2016). Nat Methods 13:581.",
  "u": "https://doi.org/10.1038/nmeth.3869"
 },
 "metaphlan": {
  "t": "Blanco-Miguez et al. (2023). Nat Biotechnol 41:1633.",
  "u": "https://doi.org/10.1038/s41587-023-01688-w"
 },
 "kraken2": {
  "t": "Wood, Lu & Langmead (2019). Genome Biol 20:257.",
  "u": "https://doi.org/10.1186/s13059-019-1891-0"
 },
 "humann": {
  "t": "Beghini et al. (2021). eLife 10:e65088.",
  "u": "https://doi.org/10.7554/eLife.65088"
 },
 "decontam": {
  "t": "Davis et al. (2018). Microbiome 6:226.",
  "u": "https://doi.org/10.1186/s40168-018-0605-2"
 },
 "mcmurdie": {
  "t": "McMurdie & Holmes (2014). PLoS Comput Biol 10:e1003531.",
  "u": "https://doi.org/10.1371/journal.pcbi.1003531"
 },
 "ancombc": {
  "t": "Lin & Peddada (2020). Nat Commun 11:3514.",
  "u": "https://doi.org/10.1038/s41467-020-17041-7"
 },
 "aldex2": {
  "t": "Fernandes et al. (2014). Microbiome 2:15.",
  "u": "https://doi.org/10.1186/2049-2618-2-15"
 },
 "lynch": {
  "t": "Lynch & Pedersen (2016). N Engl J Med 375:2369.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/27974040/"
 },
 "salter": {
  "t": "Salter et al. (2014). BMC Biol 12:87.",
  "u": "https://doi.org/10.1186/s12915-014-0087-z"
 },
 "johnson16s": {
  "t": "Johnson et al. (2019). Nat Commun 10:5029.",
  "u": "https://doi.org/10.1038/s41467-019-13036-1"
 },
 "quince": {
  "t": "Quince et al. (2017). Nat Biotechnol 35:833.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/28898207/"
 },
 "cock": {
  "t": "Cock et al. (2010). Nucleic Acids Res 38:1767.",
  "u": "https://doi.org/10.1093/nar/gkp1137"
 },
 "ewing": {
  "t": "Ewing & Green (1998). Genome Res 8:186.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/9521922/"
 },
 "fritz": {
  "t": "Hsi-Yang Fritz et al. (2011). Genome Res 21:734.",
  "u": "https://doi.org/10.1101/gr.114819.110"
 },
 "samtools": {
  "t": "Li et al. (2009). Bioinformatics 25:2078.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/19505943/"
 },
 "danecek2021": {
  "t": "Danecek et al. (2021). GigaScience 10:giab008.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/33590861/"
 },
 "danecek2011": {
  "t": "Danecek et al. (2011). Bioinformatics 27:2156.",
  "u": "https://doi.org/10.1093/bioinformatics/btr330"
 },
 "samspec": {
  "t": "SAM/BAM and CRAM format specifications (GA4GH hts-specs).",
  "u": "https://samtools.github.io/hts-specs/"
 },
 "ucscbed": {
  "t": "UCSC Genome Browser. Data file formats (BED, narrowPeak).",
  "u": "https://genome.ucsc.edu/FAQ/FAQformat.html"
 },
 "anndata": {
  "t": "anndata documentation (scverse).",
  "u": "https://anndata.readthedocs.io"
 },
 "fastqc": {
  "t": "Babraham Bioinformatics. FastQC.",
  "u": "https://www.bioinformatics.babraham.ac.uk/projects/fastqc/"
 },
 "ziemann": {
  "t": "Ziemann, Eren & El-Osta (2016). Genome Biol 17:177.",
  "u": "https://doi.org/10.1186/s13059-016-1044-7"
 },
 "bruford": {
  "t": "Bruford et al. (2020). Nat Genet 52:754.",
  "u": "https://doi.org/10.1038/s41588-020-0669-3"
 },
 "bendavid": {
  "t": "Ben-David et al. (2018). Nature 560:325.",
  "u": "https://doi.org/10.1038/s41586-018-0409-3"
 },
 "mestas": {
  "t": "Mestas & Hughes (2004). J Immunol 172:2731.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/14978070/"
 },
 "marchini": {
  "t": "Marchini & Howie (2010). Nat Rev Genet 11:499.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/20517342/"
 },
 "carter": {
  "t": "Carter et al. (2012). Nat Biotechnol 30:413.",
  "u": "https://doi.org/10.1038/nbt.2203"
 },
 "ballouz": {
  "t": "Ballouz, Dobin & Gillis (2019). Genome Biol 20:159.",
  "u": "https://doi.org/10.1186/s13059-019-1774-4"
 },
 "treangen": {
  "t": "Treangen & Salzberg (2011). Nat Rev Genet 13:36.",
  "u": "https://pubmed.ncbi.nlm.nih.gov/22124482/"
 },
 "logsdon": {
  "t": "Logsdon, Vollger & Eichler (2020). Nat Rev Genet 21:597.",
  "u": "https://doi.org/10.1038/s41576-020-0236-x"
 },
 "belkadi": {
  "t": "Belkadi et al. (2015). Proc Natl Acad Sci USA 112:5473.",
  "u": "https://doi.org/10.1073/pnas.1418631112"
 },
 "sesame": {
  "t": "Zhou, Triche, Laird & Shen (2018). Nucleic Acids Res 46:e123.",
  "u": "https://doi.org/10.1093/nar/gky691"
 },
 "minfi": {
  "t": "Aryee et al. (2014). Bioinformatics 30:1363.",
  "u": "https://doi.org/10.1093/bioinformatics/btu049"
 },
 "archr": {
  "t": "Granja et al. (2021). Nat Genet 53:403.",
  "u": "https://doi.org/10.1038/s41588-021-00790-6"
 },
 "signac": {
  "t": "Stuart et al. (2021). Nat Methods 18:1333.",
  "u": "https://doi.org/10.1038/s41592-021-01282-5"
 },
 "chromvar": {
  "t": "Schep et al. (2017). Nat Methods 14:975.",
  "u": "https://doi.org/10.1038/nmeth.4401"
 },
 "teschendorff": {
  "t": "Teschendorff et al. (2013). Bioinformatics 29:189.",
  "u": "https://doi.org/10.1093/bioinformatics/bts680"
 },
 "horvath": {
  "t": "Horvath (2013). Genome Biol 14:R115.",
  "u": "https://doi.org/10.1186/gb-2013-14-10-r115"
 },
 "schw": {
  "t": "Schwanhausser et al. (2011). Nature 473:337.",
  "u": "https://doi.org/10.1038/nature10098"
 },
 "mathieson": {
  "t": "Mathieson et al. (2018). Nat Commun 9:689.",
  "u": "https://doi.org/10.1038/s41467-018-03106-1"
 },
 "uniprot": {
  "t": "UniProt Consortium. Insulin, human, entry P01308.",
  "u": "https://www.uniprot.org/uniprotkb/P01308/entry"
 },
 "saltiel": {
  "t": "Saltiel & Kahn (2001). Nature 414:799.",
  "u": "https://doi.org/10.1038/414799a"
 }
};

const LAYERS = [
 {
  "id": "genomics",
  "name": "Genomics",
  "hue": "g",
  "plain": "Genomics reads the DNA sequence each person inherited, and the changes a tumour or other clone acquires later. [[lander,stratton]] It changes very little over a lifetime, which makes it a stable anchor for the other layers. [[hasin]]",
  "ask": [
   "Is this germline, somatic, or both? Is there a matched normal sample?",
   "What is the tumour purity, and how was it estimated?",
   "Which capture kit or panel was used, and which genome build were reads aligned to?"
  ],
  "molecule": "DNA sequence (nuclear and mitochondrial genome)",
  "question": "Which heritable (germline) or acquired (somatic) sequence variants does this individual or tumour carry?",
  "biology": "Germline variants are inherited and present in every cell, whereas somatic variants arise during life in a subset of cells, such as a tumour. [[stratton]] In tumour sequencing, the fraction of reads carrying a somatic variant (the variant allele fraction) depends on tumour purity, ploidy and clonality. [[carter]] A typical human genome differs from the reference at about 4.1 to 5.0 million sites, most of them single-nucleotide variants and short insertions or deletions. [[g1k]]",
  "assays": [
   [
    "Whole-genome sequencing (WGS)",
    "Short reads are sequenced across the whole genome, and an average depth of about 30x is a common target for germline variant calling. [[bentley]]"
   ],
   [
    "Whole-exome and targeted panels",
    "Hybrid capture enriches protein-coding regions, which is cheaper than WGS but gives less uniform coverage, so WGS detects exome variants more completely. [[belkadi]]"
   ],
   [
    "Long-read sequencing",
    "Oxford Nanopore and PacBio HiFi reads span repeats and structural variants and allow haplotype phasing. [[logsdon,wenger]]"
   ],
   [
    "SNP genotyping arrays",
    "Arrays genotype hundreds of thousands to millions of predefined sites, and untyped variants are filled in by imputation against reference panels. [[marchini]]"
   ]
  ],
  "shape": "Genotypes form a samples x variants matrix with values 0, 1 or 2 (the number of alternative alleles), or variant allele fractions between 0 and 1 for somatic data. [[danecek2011]] Most variants are rare, so the matrix is very sparse. [[gnomad]]",
  "noise": [
   "Reads from repeats and segmental duplications map ambiguously. [[treangen]]",
   "Alignment to a single reference genome favours reference alleles and misses sequence that is absent from the reference. [[ballouz]]",
   "PCR and optical duplicates inflate apparent support for an allele, so they are marked before variant calling. [[mckenna]]",
   "Tumour purity and ploidy distort variant allele fractions, so subclonal variants sit near the detection limit. [[carter,mutect]]",
   "Population structure confounds association tests unless it is modelled, for example with principal components. [[price]]"
  ],
  "pipeline": [
   "Check read quality with FastQC and MultiQC. [[fastqc]]",
   "Align reads to GRCh38 with BWA, or with minimap2 for long reads. [[bwa,minimap2]]",
   "Mark duplicates and recalibrate base qualities with GATK. [[mckenna]]",
   "Call germline variants with GATK HaplotypeCaller or DeepVariant, and somatic variants with Mutect2. [[mckenna,poplin,mutect]]",
   "Annotate with Ensembl VEP and filter against population frequencies in gnomAD. [[vep,gnomad]]"
  ],
  "tools": [
   [
    "GATK",
    "https://gatk.broadinstitute.org"
   ],
   [
    "DeepVariant",
    "https://github.com/google/deepvariant"
   ],
   [
    "minimap2",
    "https://github.com/lh3/minimap2"
   ],
   [
    "samtools / htslib",
    "https://www.htslib.org"
   ],
   [
    "Ensembl VEP",
    "https://www.ensembl.org/info/docs/tools/vep/index.html"
   ],
   [
    "nf-core/sarek",
    "https://nf-co.re/sarek"
   ]
  ],
  "dbs": [
   [
    "gnomAD",
    "https://gnomad.broadinstitute.org"
   ],
   [
    "ClinVar",
    "https://www.ncbi.nlm.nih.gov/clinvar/"
   ],
   [
    "dbSNP",
    "https://www.ncbi.nlm.nih.gov/snp/"
   ],
   [
    "GDC (TCGA)",
    "https://portal.gdc.cancer.gov"
   ]
  ],
  "formats": "FASTQ, BAM/CRAM, VCF/BCF, BED",
  "cs": "A VCF file is effectively a sparse, typed matrix of variants by samples, with quality fields for every genotype. [[danecek2011]] Variant calling can be treated as classification: DeepVariant, for example, turns read pileups into images and classifies them with a convolutional neural network. [[poplin]]"
 },
 {
  "id": "epigenomics",
  "name": "Epigenomics",
  "hue": "e",
  "plain": "Epigenomics measures the chemical marks and packaging that decide which parts of the genome a cell can use. [[allis]] Two cells with identical DNA can look completely different here. [[roadmap]]",
  "ask": [
   "Which tissue or cell type is this, and how pure is it?",
   "Array, bisulfite sequencing or native long-read calls?",
   "Were samples processed on the same array plates or sequencing runs as the comparison group?"
  ],
  "molecule": "Chemical marks on DNA and histones; chromatin accessibility and 3D conformation",
  "question": "Which regulatory regions are open, methylated or bound in this cell type and state?",
  "biology": "Epigenetic state regulates which genes can be transcribed without changing the DNA sequence. [[allis]] Methylation of cytosines in CpG-rich promoters is generally associated with gene silencing. [[jones]] Accessible chromatin marks active promoters and enhancers, and histone modifications such as H3K27ac and H3K27me3 mark active and Polycomb-repressed regions. [[encode,roadmap]] Epigenomes are strongly cell-type specific. [[roadmap]]",
  "assays": [
   [
    "Methylation arrays (Illumina EPIC)",
    "The EPIC array measures methylation at more than 850,000 CpG sites and is widely used in cohorts and for epigenetic clocks. [[pidsley,horvath]]"
   ],
   [
    "WGBS, RRBS and EM-seq",
    "Bisulfite or enzymatic conversion followed by sequencing gives methylation calls at single-base resolution. [[bismark,emseq]]"
   ],
   [
    "Native long-read methylation",
    "Nanopore and PacBio reads detect 5-methylcytosine directly, without chemical conversion. [[logsdon]]"
   ],
   [
    "ATAC-seq and scATAC-seq",
    "The Tn5 transposase inserts sequencing adapters preferentially into open chromatin. [[buenrostro]]"
   ],
   [
    "ChIP-seq and CUT&Tag",
    "Antibodies enrich DNA bound by a histone mark or transcription factor; CUT&Tag tethers Tn5 to the antibody for low-input profiling. [[landt,kayaokur]]"
   ],
   [
    "Hi-C",
    "Proximity ligation captures which genomic regions contact each other in three dimensions. [[lieberman]]"
   ]
  ],
  "shape": "Methylation data form a samples x CpG matrix of beta values between 0 and 1. [[du2010]] Accessibility data form cells or samples x peaks (or genomic bins) count matrices. [[chen2019]]",
  "noise": [
   "Cell-type composition is the dominant confounder in bulk methylation data and can be estimated with reference-based deconvolution. [[houseman]]",
   "Beta values are heteroscedastic near 0 and 1, so M-values (log2 of beta divided by 1 minus beta) are preferred for linear models. [[du2010]]",
   "Array probes can cross-hybridise or overlap SNPs, which produces artefactual signal that should be masked. [[sesame]]",
   "The two probe designs on Illumina arrays (type I and type II) have different value distributions and need normalisation. [[teschendorff]]",
   "Single-cell ATAC data are extremely sparse and close to binary. [[chen2019]]",
   "ChIP-seq quality depends on antibody specificity and is assessed with metrics such as FRiP and strand cross-correlation. [[landt]]"
  ],
  "pipeline": [
   "Arrays: import IDAT files and normalise with minfi or SeSAMe. [[minfi,sesame]]",
   "Bisulfite sequencing: trim adapters and align with a bisulfite-aware aligner such as Bismark. [[bismark]]",
   "ATAC and ChIP: align, remove duplicates and call peaks with MACS. [[macs]]",
   "Test for differential methylation on M-values. [[du2010]]",
   "Analyse motifs and single-cell accessibility with chromVAR, ArchR or Signac. [[chromvar,archr,signac]]"
  ],
  "tools": [
   [
    "minfi",
    "https://bioconductor.org/packages/minfi"
   ],
   [
    "SeSAMe",
    "https://bioconductor.org/packages/sesame"
   ],
   [
    "Bismark",
    "https://www.bioinformatics.babraham.ac.uk/projects/bismark/"
   ],
   [
    "MACS3",
    "https://github.com/macs3-project/MACS"
   ],
   [
    "ArchR",
    "https://www.archrproject.com"
   ],
   [
    "Signac",
    "https://stuartlab.org/signac/"
   ],
   [
    "modkit (nanopore)",
    "https://github.com/nanoporetech/modkit"
   ]
  ],
  "dbs": [
   [
    "ENCODE",
    "https://www.encodeproject.org"
   ],
   [
    "Roadmap / IHEC",
    "https://ihec-epigenomes.org"
   ],
   [
    "GEO",
    "https://www.ncbi.nlm.nih.gov/geo/"
   ]
  ],
  "formats": "IDAT, BAM, bedGraph, bigWig, narrowPeak, fragments.tsv.gz, .hic / .cool",
  "cs": "Peaks, CpG sites and genes are all stored as intervals on genomic coordinates, for example in BED files, so interval overlap is the core join operation of the field. [[ucscbed]]"
 },
 {
  "id": "transcriptomics",
  "name": "Transcriptomics",
  "hue": "t",
  "plain": "Transcriptomics counts the RNA messages a cell is producing at the moment of sampling. [[conesa]] It is the most widely used dynamic readout, but RNA levels only partly predict protein levels. [[liu]]",
  "ask": [
   "How many biological replicates per group, and how were samples assigned to batches?",
   "What were the RNA quality scores (RIN), and was it poly(A) or rRNA depletion?",
   "For single-cell: how many donors, and were cells or nuclei captured?"
  ],
  "molecule": "RNA transcripts (mRNA, lncRNA, small RNA)",
  "question": "Which genes and isoforms are being expressed, in which cells, and how does this change between conditions?",
  "biology": "Transcription converts DNA into RNA, and the amount of each RNA reflects both its synthesis and its degradation. [[yang]] RNA is the most commonly profiled dynamic layer because sequencing can measure all genes at once. [[conesa]] mRNA levels explain much, but not all, of the variation in protein levels, because translation and protein turnover are regulated separately. [[liu,li2014]]",
  "assays": [
   [
    "Bulk RNA-seq",
    "RNA is enriched by poly(A) selection or rRNA depletion before sequencing, and tens of millions of reads per sample are typical for gene-level differential expression. [[conesa]]"
   ],
   [
    "Single-cell RNA-seq",
    "Droplet (10x Genomics) or plate-based (Smart-seq3) protocols use unique molecular identifiers to collapse PCR copies. [[zheng,smartseq3]]"
   ],
   [
    "Spatial transcriptomics",
    "Sequencing-based spot arrays or imaging-based single-molecule methods measure expression in tissue sections with spatial coordinates. [[marx]]"
   ],
   [
    "Long-read isoform sequencing",
    "Full-length transcripts sequenced on nanopore or PacBio reveal isoforms directly. [[glinos]]"
   ]
  ],
  "shape": "Data form samples or cells x genes matrices of non-negative integer counts, covering about 20,000 protein-coding genes and many non-coding genes. [[frankish]] Single-cell matrices are highly sparse. [[heumos]]",
  "noise": [
   "Counts are overdispersed relative to a Poisson model and are usually modelled with a negative binomial distribution, Var(Y) = mu + alpha mu^2. [[deseq2,edger]]",
   "Library size and composition differ between samples, so size factors (DESeq2 median-of-ratios, edgeR TMM) are used instead of raw counts. [[deseq2,edger]]",
   "Single-cell data contain ambient RNA, doublets and low-quality cells with a high mitochondrial read fraction. [[heumos,wolock,ilicic]]",
   "Batch is often confounded with condition when samples are not randomised across processing runs. [[leek2010]]",
   "Treating cells from the same donor as independent replicates inflates false positives, and aggregating to pseudobulk per donor avoids this. [[squair]]"
  ],
  "pipeline": [
   "Check read quality with FastQC and MultiQC. [[fastqc]]",
   "Quantify by alignment with STAR, or by pseudo-alignment with salmon or kallisto. [[star,salmon,kallisto]]",
   "Normalise and estimate dispersions. [[deseq2]]",
   "Test for differential expression with DESeq2, edgeR or limma-voom. [[deseq2,edger,voom]]",
   "Test gene sets, for example with GSEA and MSigDB. [[gsea,msigdb]]",
   "Single-cell: filter, normalise, select features, reduce dimensions, cluster and annotate with Scanpy, Seurat or scvi-tools. [[scanpy,seurat,scvi]]"
  ],
  "tools": [
   [
    "STAR",
    "https://github.com/alexdobin/STAR"
   ],
   [
    "salmon",
    "https://combine-lab.github.io/salmon/"
   ],
   [
    "DESeq2",
    "https://bioconductor.org/packages/DESeq2"
   ],
   [
    "edgeR",
    "https://bioconductor.org/packages/edgeR"
   ],
   [
    "Scanpy",
    "https://scanpy.readthedocs.io"
   ],
   [
    "Seurat",
    "https://satijalab.org/seurat/"
   ],
   [
    "scvi-tools",
    "https://scvi-tools.org"
   ],
   [
    "nf-core/rnaseq",
    "https://nf-co.re/rnaseq"
   ]
  ],
  "dbs": [
   [
    "GEO",
    "https://www.ncbi.nlm.nih.gov/geo/"
   ],
   [
    "GTEx",
    "https://gtexportal.org"
   ],
   [
    "CELLxGENE",
    "https://cellxgene.cziscience.com"
   ],
   [
    "Human Cell Atlas",
    "https://www.humancellatlas.org"
   ]
  ],
  "formats": "FASTQ, BAM, counts matrix (TSV), Matrix Market (.mtx), .h5ad (AnnData), .rds (Seurat)",
  "cs": "A single-cell dataset is a sparse count matrix plus a cell-cell nearest-neighbour graph built on a low-dimensional embedding. [[scanpy]] Clusters are hypotheses, and how many you find depends on a resolution parameter that you choose. [[heumos]]"
 },
 {
  "id": "proteomics",
  "name": "Proteomics",
  "hue": "p",
  "plain": "Proteomics identifies and quantifies the proteins themselves, the molecules that carry out most cellular functions and that most drugs act on. [[aeb2016,santos]]",
  "ask": [
   "Was acquisition DDA, DIA or TMT, and how many runs per batch?",
   "How were missing values handled before I received the table?",
   "For plasma: was depletion of abundant proteins performed?"
  ],
  "molecule": "Proteins, peptides and their post-translational modifications (PTMs)",
  "question": "Which proteins and modified forms are present, at what abundance, and how do they change?",
  "biology": "Proteins are the main functional molecules of the cell, and their abundance and activity are shaped by translation, degradation and post-translational modifications such as phosphorylation. [[aeb2016,aeb2018]] Plasma protein concentrations span more than 10 orders of magnitude, from albumin to low-abundance signalling proteins, which limits how deeply plasma can be measured. [[anderson]]",
  "assays": [
   [
    "Bottom-up LC-MS/MS, DDA",
    "Proteins are digested with trypsin, peptides are separated by liquid chromatography, and the most intense precursor ions are selected for fragmentation. [[aeb2003,ludwig]]"
   ],
   [
    "Bottom-up LC-MS/MS, DIA",
    "All precursors in successive m/z windows are fragmented, which gives more reproducible quantification and fewer missing values than DDA. [[ludwig]]"
   ],
   [
    "Isobaric labelling (TMT)",
    "Isobaric tags multiplex up to 18 samples in one run, and co-isolated peptides cause ratio compression. [[tmt18,ting]]"
   ],
   [
    "Affinity proteomics",
    "Olink (proximity extension) and SomaScan (aptamers) measure predefined proteins at high throughput in plasma. [[assarsson,gold]]"
   ]
  ],
  "shape": "Data form a samples x protein groups matrix of log intensities, and deep cell-line proteomes reach about 10,000 proteins. [[bekker]] Missing values are common. [[lazar]]",
  "noise": [
   "Missing values are often missing not at random, because low-abundance proteins fall below detection, and the choice of imputation changes the results. [[lazar]]",
   "Peptides shared between proteins make protein inference ambiguous, so results are reported as protein groups. [[nesv]]",
   "Identification errors are controlled with a target-decoy false discovery rate, usually 1%. [[elias]]",
   "Run-order drift and sample preparation batches add technical variation that must be designed around. [[leek2010]]",
   "Affinity assays measure binding, and protein-altering variants can change binding and mimic differences in abundance. [[sun2018]]"
  ],
  "pipeline": [
   "Convert raw spectra to mzML with ProteoWizard. [[pwiz]]",
   "Search and quantify with MaxQuant, FragPipe (MSFragger) or DIA-NN. [[maxquant,msfragger,diann]]",
   "Control the false discovery rate and infer proteins. [[elias,nesv]]",
   "Normalise and handle missing values according to their mechanism. [[lazar]]",
   "Test for differential abundance, for example with MSstats. [[msstats]]"
  ],
  "tools": [
   [
    "MaxQuant",
    "https://www.maxquant.org"
   ],
   [
    "FragPipe / MSFragger",
    "https://fragpipe.nesvilab.org"
   ],
   [
    "DIA-NN",
    "https://github.com/vdemichev/DiaNN"
   ],
   [
    "MSstats",
    "https://bioconductor.org/packages/MSstats"
   ],
   [
    "ProteoWizard",
    "https://proteowizard.sourceforge.io"
   ]
  ],
  "dbs": [
   [
    "UniProt",
    "https://www.uniprot.org"
   ],
   [
    "PRIDE",
    "https://www.ebi.ac.uk/pride/"
   ],
   [
    "Human Protein Atlas",
    "https://www.proteinatlas.org"
   ],
   [
    "AlphaFold DB",
    "https://alphafold.ebi.ac.uk"
   ]
  ],
  "formats": "Vendor RAW, mzML, mzIdentML, mzTab, search-engine TSV reports",
  "cs": "Peptide identification is a search and ranking problem: observed fragment spectra are scored against theoretical spectra from a sequence database, and decoy sequences estimate the null score distribution. [[elias]]"
 },
 {
  "id": "metabolomics",
  "name": "Metabolomics",
  "hue": "m",
  "plain": "Metabolomics measures the small molecules that cells consume and produce. [[hmdb]] These molecules sit closest to the observable phenotype and respond quickly to diet, drugs and sample handling. [[hmdb,lu]]",
  "ask": [
   "How long between sample collection and freezing, and were participants fasting?",
   "Are pooled QC samples and blanks included in the run order?",
   "At which confidence level were the metabolites annotated?"
  ],
  "molecule": "Small molecules, usually below about 1,500 Da (amino acids, sugars, organic acids, nucleotides, xenobiotics)",
  "question": "What is the biochemical phenotype downstream of genes and proteins, including diet, drugs and microbial metabolism?",
  "biology": "Metabolite levels integrate enzyme activity, substrate availability, diet, drugs and microbial metabolism. [[hmdb]] Metabolites are reactive and can interconvert during sample handling, so collection, quenching and storage strongly affect the result. [[lu]]",
  "assays": [
   [
    "Untargeted LC-MS",
    "High-resolution MS detects thousands of features, many of unknown identity. [[dunn]]"
   ],
   [
    "Targeted LC-MS/MS",
    "Predefined metabolites are quantified against standards, which is accurate but limited in coverage. [[lu]]"
   ],
   [
    "GC-MS",
    "Volatile or chemically derivatised metabolites are separated by gas chromatography and identified with reproducible spectral libraries. [[lu]]"
   ],
   [
    "NMR",
    "NMR is less sensitive than MS but highly reproducible and quantitative. [[emwas]]"
   ]
  ],
  "shape": "Data form a samples x features matrix, where an untargeted feature is a pair of m/z and retention time. [[xcms]] One metabolite can give many features through isotopes, adducts and in-source fragments. [[mahieu]]",
  "noise": [
   "Annotation confidence ranges from an exact mass match to confirmation with a reference standard, and it should be reported as a confidence level. [[schymanski,sumner]]",
   "Signal drifts across long runs and is corrected with pooled quality-control samples. [[dunn]]",
   "Ion suppression from the sample matrix distorts quantification. [[annesley]]",
   "Feature redundancy inflates dimensionality and the multiple-testing burden. [[mahieu]]",
   "Intensities are right-skewed, so log transformation and scaling (for example Pareto scaling) are standard. [[vandenberg]]"
  ],
  "pipeline": [
   "Convert raw files to mzML. [[pwiz]]",
   "Pick, align and gap-fill peaks with XCMS, MS-DIAL or MZmine. [[xcms,msdial,mzmine]]",
   "Correct drift with pooled QC samples and filter features found in blanks. [[dunn]]",
   "Annotate with spectral libraries, SIRIUS or GNPS molecular networking. [[sirius,gnps]]",
   "Run statistics and pathway analysis, for example in MetaboAnalyst. [[metaboanalyst]]"
  ],
  "tools": [
   [
    "XCMS",
    "https://bioconductor.org/packages/xcms"
   ],
   [
    "MS-DIAL",
    "https://systemsomicslab.github.io/compms/msdial/main.html"
   ],
   [
    "MZmine",
    "https://mzmine.github.io"
   ],
   [
    "MetaboAnalyst",
    "https://www.metaboanalyst.ca"
   ],
   [
    "GNPS",
    "https://gnps.ucsd.edu"
   ],
   [
    "SIRIUS",
    "https://bio.informatik.uni-jena.de/software/sirius/"
   ]
  ],
  "dbs": [
   [
    "HMDB",
    "https://hmdb.ca"
   ],
   [
    "MetaboLights",
    "https://www.ebi.ac.uk/metabolights/"
   ],
   [
    "Metabolomics Workbench",
    "https://www.metabolomicsworkbench.org"
   ],
   [
    "MassBank",
    "https://massbank.eu"
   ]
  ],
  "formats": "Vendor RAW, mzML, mzTab-M, feature tables (CSV)",
  "cs": "Untargeted metabolomics is largely a two-dimensional signal-processing problem (m/z and retention time) followed by an uncertain annotation step. [[xcms,schymanski]] Unannotated features should be treated as anonymous measurements, not as named compounds. [[schymanski]]"
 },
 {
  "id": "lipidomics",
  "name": "Lipidomics",
  "hue": "l",
  "plain": "Lipidomics focuses on fats and fat-like molecules: the building blocks of membranes, energy stores and many signalling molecules. [[fahy,vanmeer]]",
  "ask": [
   "Which internal standards were used, and for which lipid classes?",
   "At which annotation level are names reported (sum composition or defined chains)?",
   "Which extraction method was used?"
  ],
  "molecule": "Lipids: glycerophospholipids, sphingolipids, glycerolipids, sterols, fatty acyls",
  "question": "How are membrane, storage and signalling lipids composed and remodelled?",
  "biology": "Lipids form membranes, store energy and act as signalling molecules. [[vanmeer,fahy]] A lipid class shares a head group, while individual species differ in fatty acyl chain length, unsaturation and position, which produces many isomers with identical mass. [[liebisch]] Lipidomics is a specialised branch of metabolomics with its own nomenclature and reporting standards. [[liebisch,liebisch2019]]",
  "assays": [
   [
    "LC-MS/MS lipidomics",
    "Reversed-phase chromatography separates lipids by their chains, while HILIC separates them by class. [[cajka]]"
   ],
   [
    "Shotgun (direct infusion) lipidomics",
    "Lipids are infused without chromatography, which gives high throughput but more isobaric overlap. [[han]]"
   ],
   [
    "Targeted panels with internal standards",
    "Class-specific internal standards allow quantification within each lipid class. [[liebisch2019]]"
   ]
  ],
  "shape": "Data form a samples x lipid species matrix, annotated at species level (PC 34:1) or molecular species level (PC 16:0_18:1). [[liebisch]]",
  "noise": [
   "The reported annotation level must match the evidence, because sum composition is a weaker claim than defined acyl chains. [[liebisch]]",
   "Isobaric and isomeric overlap and in-source fragmentation can create misannotations. [[liebisch2019]]",
   "Quantification needs class-matched internal standards because response factors differ between classes. [[liebisch2019]]",
   "Pre-analytical handling such as storage and extraction changes lipid profiles. [[liebisch2019]]"
  ],
  "pipeline": [
   "Extract lipids, for example with the MTBE method, after adding internal standards. [[matyash]]",
   "Detect and annotate peaks with MS-DIAL or LipidXplorer. [[msdial,herzog]]",
   "Normalise lipid names to LIPID MAPS shorthand with Goslin. [[goslin,liebisch]]",
   "Normalise within lipid classes and run statistics. [[liebisch2019]]",
   "Test lipid ontology enrichment with LION. [[lion]]"
  ],
  "tools": [
   [
    "MS-DIAL",
    "https://systemsomicslab.github.io/compms/msdial/main.html"
   ],
   [
    "LipidXplorer",
    "https://lifs-tools.org/lipidxplorer.html"
   ],
   [
    "Goslin",
    "https://lifs-tools.org/goslin.html"
   ],
   [
    "LION/web",
    "http://www.lipidontology.com"
   ]
  ],
  "dbs": [
   [
    "LIPID MAPS",
    "https://www.lipidmaps.org"
   ],
   [
    "SwissLipids",
    "https://www.swisslipids.org"
   ],
   [
    "MetaboLights",
    "https://www.ebi.ac.uk/metabolights/"
   ]
  ],
  "formats": "mzML, MS-DIAL alignment tables, mzTab-M",
  "cs": "Lipid names follow a structured grammar that encodes a hierarchy (category, class, species, molecular species), so parse them with a grammar-based tool such as Goslin rather than ad hoc regular expressions. [[goslin]]"
 },
 {
  "id": "microbiome",
  "name": "Microbiome / Metagenomics",
  "hue": "b",
  "plain": "Microbiome studies ask which microbes live in or on us and what they are doing. [[lynch]] The data report proportions rather than absolute amounts, which changes the maths. [[gloor]]",
  "ask": [
   "16S amplicon or shotgun metagenomics, and which region or database?",
   "Were negative extraction and PCR controls sequenced?",
   "Is absolute load available (for example qPCR or spike-ins)?"
  ],
  "molecule": "DNA and RNA of microbial communities (bacteria, archaea, fungi, viruses)",
  "question": "Which microbes are present, in what relative proportions, and what functions do they encode?",
  "biology": "Host-associated microbes metabolise dietary compounds and drugs, shape the immune system and produce metabolites such as short-chain fatty acids that enter the host. [[lynch]] Low-biomass samples such as tissue or blood are vulnerable to contamination from laboratory reagents. [[salter]]",
  "assays": [
   [
    "16S rRNA amplicon sequencing",
    "A variable region of the 16S rRNA gene is amplified, and short regions such as V4 often resolve only genus level. [[johnson16s]]"
   ],
   [
    "Shotgun metagenomics",
    "All DNA in the sample is sequenced, giving species or strain resolution and functional genes. [[quince]]"
   ],
   [
    "Metatranscriptomics",
    "Community RNA is sequenced to infer which functions are active. [[humann]]"
   ]
  ],
  "shape": "Data form samples x taxa (or gene families) count matrices with many zeros and a total constrained by sequencing depth. [[gloor]]",
  "noise": [
   "Data are compositional, so an increase in one taxon forces apparent decreases in others. [[gloor]]",
   "Zeros arise both from true absence and from undersampling. [[gloor]]",
   "Reagent contamination distorts low-biomass samples, and negative controls with tools such as decontam help remove it. [[salter,decontam]]",
   "Rarefying discards data, so compositional or model-based methods such as ANCOM-BC or ALDEx2 are preferred for differential abundance. [[mcmurdie,ancombc,aldex2]]"
  ],
  "pipeline": [
   "Amplicon data: denoise to exact sequence variants with DADA2 in QIIME 2 and assign taxonomy. [[dada2,qiime2]]",
   "Shotgun data: remove host reads and profile taxa with MetaPhlAn or Kraken 2. [[metaphlan,kraken2]]",
   "Profile functions with HUMAnN. [[humann]]",
   "Analyse diversity and apply compositional transforms such as CLR. [[gloor]]",
   "Test differential abundance with ANCOM-BC or ALDEx2. [[ancombc,aldex2]]"
  ],
  "tools": [
   [
    "QIIME 2",
    "https://qiime2.org"
   ],
   [
    "DADA2",
    "https://benjjneb.github.io/dada2/"
   ],
   [
    "MetaPhlAn",
    "https://github.com/biobakery/MetaPhlAn"
   ],
   [
    "Kraken2",
    "https://github.com/DerrickWood/kraken2"
   ],
   [
    "HUMAnN",
    "https://github.com/biobakery/humann"
   ],
   [
    "phyloseq",
    "https://bioconductor.org/packages/phyloseq"
   ]
  ],
  "dbs": [
   [
    "SILVA",
    "https://www.arb-silva.de"
   ],
   [
    "GTDB",
    "https://gtdb.ecogenomic.org"
   ],
   [
    "MGnify",
    "https://www.ebi.ac.uk/metagenomics/"
   ]
  ],
  "formats": "FASTQ, BIOM, feature tables (TSV), Newick trees",
  "cs": "Relative abundance vectors live on a simplex, so Euclidean distances and Pearson correlations on raw proportions are misleading; log-ratio transforms such as the centred log-ratio are used instead. [[gloor]]"
 }
];

const DOGMA = [
 {
  "id": "genomics",
  "label": "DNA",
  "sub": "Genome",
  "x": 80,
  "y": 125
 },
 {
  "id": "epigenomics",
  "label": "Chromatin",
  "sub": "Epigenome",
  "x": 190,
  "y": 35
 },
 {
  "id": "transcriptomics",
  "label": "RNA",
  "sub": "Transcriptome",
  "x": 300,
  "y": 125
 },
 {
  "id": "proteomics",
  "label": "Protein",
  "sub": "Proteome",
  "x": 520,
  "y": 125
 },
 {
  "id": "metabolomics",
  "label": "Metabolites",
  "sub": "Metabolome",
  "x": 740,
  "y": 125
 },
 {
  "id": "lipidomics",
  "label": "Lipids",
  "sub": "Lipidome",
  "x": 740,
  "y": 35
 }
];

const GLOSSARY = [
 [
  "Chromatin",
  "DNA packaged around histone proteins, together with chemical marks on DNA and histones that influence which genes can be transcribed. [[allis]]"
 ],
 [
  "Codon",
  "A group of three bases in mRNA that specifies one amino acid or a stop signal; 64 codons encode 20 standard amino acids plus stop. [[ncbigc]]"
 ],
 [
  "Electrospray ionisation (ESI)",
  "The ion source used in most LC-MS instruments, which turns molecules in solution into gas-phase ions. [[fenn]]"
 ],
 [
  "Exon",
  "A segment of a gene that remains in the mature mRNA; most exon sequence codes for protein, and the first and last exons also contain non-coding UTRs. [[lander,mignone]]"
 ],
 [
  "Flow cell",
  "The glass slide inside an Illumina sequencer where DNA fragments are amplified into clusters and imaged. [[bentley]]"
 ],
 [
  "Intron",
  "A non-coding segment of a gene that is transcribed and then removed by splicing. [[pan]]"
 ],
 [
  "Promoter",
  "Regulatory DNA just upstream of a gene where RNA polymerase and transcription factors bind to start transcription. [[encode]]"
 ],
 [
  "Retention time",
  "The time at which a molecule leaves the chromatography column; together with m/z it defines an LC-MS feature. [[xcms]]"
 ],
 [
  "UTR",
  "Untranslated region at the 5' or 3' end of an mRNA, kept in the mRNA but not translated, which regulates stability, localisation and translation. [[mignone]]"
 ],
 [
  "Allele",
  "One of the alternative sequences at a genomic position; humans carry two alleles at each autosomal site. [[g1k]]"
 ],
 [
  "Batch effect",
  "Systematic technical variation tied to a processing group (date, plate, operator, instrument) rather than to biology. [[leek2010]]"
 ],
 [
  "Beta value / M-value",
  "Beta is the methylated fraction at a CpG (0 to 1); M = log2(beta / (1 - beta)) behaves better in linear models. [[du2010]]"
 ],
 [
  "Biological vs technical replicate",
  "Independent biological units (donors, animals, cultures) versus repeated measurements of the same material; only biological replicates support conclusions about a population. [[squair]]"
 ],
 [
  "CITE-seq",
  "A single-cell method that measures RNA and surface proteins in the same cell. [[heumos]]"
 ],
 [
  "CLR transform",
  "Centred log-ratio: the log of each component divided by the geometric mean of the composition, used for compositional data. [[gloor]]"
 ],
 [
  "Coverage / depth",
  "The average number of reads covering each base; 30x means each base is covered by about 30 reads. [[bentley]]"
 ],
 [
  "CpG",
  "A cytosine followed by a guanine on the same strand, the main context for DNA methylation in mammals. [[jones]]"
 ],
 [
  "Deconvolution",
  "Estimating cell-type proportions from a bulk mixture. [[houseman]]"
 ],
 [
  "Dispersion",
  "In the negative binomial model, the extra-Poisson variance parameter alpha in Var = mu + alpha mu^2. [[deseq2]]"
 ],
 [
  "Doublet",
  "Two cells captured in one droplet in single-cell sequencing, giving a hybrid profile. [[wolock]]"
 ],
 [
  "eQTL / pQTL / mQTL",
  "Genetic variants associated with expression, protein or methylation levels. [[hasin,sun2018]]"
 ],
 [
  "FDR",
  "False discovery rate, the expected proportion of false positives among the rejected hypotheses; the Benjamini-Hochberg procedure controls it. [[bh]]"
 ],
 [
  "FASTQ",
  "A text format storing read sequences with a Phred quality score for each base. [[cock]]"
 ],
 [
  "Fold change (log2FC)",
  "The ratio of mean abundances between conditions on the log2 scale, which should be shrunk for genes with low counts. [[zhu_apeglm]]"
 ],
 [
  "Gene vs transcript vs isoform",
  "One gene can produce several transcripts (isoforms) through alternative splicing and alternative start or end sites. [[frankish,pan]]"
 ],
 [
  "GRCh38 / hg38",
  "The current primary human reference assembly, whose coordinates differ from GRCh37/hg19, so builds must never be mixed. [[frankish]]"
 ],
 [
  "Germline vs somatic",
  "Inherited variants present in all cells versus variants acquired in a subset of cells, for example a tumour. [[stratton]]"
 ],
 [
  "HVG",
  "Highly variable genes, selected before dimensionality reduction in single-cell analysis. [[heumos]]"
 ],
 [
  "Imputation",
  "Filling missing values; in proteomics the missingness mechanism determines which method is defensible. [[lazar]]"
 ],
 [
  "Library size",
  "The total number of reads or UMIs per sample or cell, a technical factor that must be normalised out. [[deseq2]]"
 ],
 [
  "MNAR",
  "Missing not at random: the chance that a value is missing depends on the value itself, for example low abundance below detection. [[lazar]]"
 ],
 [
  "m/z",
  "Mass-to-charge ratio, the quantity a mass spectrometer measures. [[aeb2003]]"
 ],
 [
  "Multiome",
  "Joint single-cell RNA and ATAC measurement from the same nucleus. [[heumos]]"
 ],
 [
  "Peak",
  "A genomic interval with enriched signal in ATAC or ChIP data, or a chromatographic feature in MS data. [[macs,xcms]]"
 ],
 [
  "Phred score",
  "Q = -10 log10(P_error), so Q30 means a 1 in 1,000 chance that the base call is wrong. [[ewing]]"
 ],
 [
  "Pseudobulk",
  "Summing single-cell counts per sample and cell type to run statistics at the sample level. [[squair]]"
 ],
 [
  "PSM",
  "Peptide-spectrum match, the basic identification unit in MS proteomics. [[elias]]"
 ],
 [
  "Reference genome",
  "A representative assembly used for alignment, which causes reference bias for divergent haplotypes. [[ballouz]]"
 ],
 [
  "Size factor",
  "A per-sample scaling factor used to normalise counts, for example DESeq2 median-of-ratios. [[deseq2]]"
 ],
 [
  "Splicing",
  "Removal of introns from pre-mRNA; alternative splicing creates isoforms. [[pan]]"
 ],
 [
  "UMI",
  "Unique molecular identifier, a random barcode attached before amplification so that PCR copies can be collapsed. [[zheng]]"
 ],
 [
  "VAF",
  "Variant allele fraction, the proportion of reads supporting the alternative allele. [[carter]]"
 ],
 [
  "Vertical / horizontal / diagonal integration",
  "Integration across layers on the same samples, across batches of the same layer, or across different layers on different samples. [[argel2021]]"
 ]
];

const QUIZ = [
 {
  "q": "Which sequence describes the main flow of genetic information in a cell?",
  "a": [
   "Protein to RNA to DNA",
   "DNA to RNA to protein",
   "RNA to DNA to metabolite",
   "DNA to protein to RNA"
  ],
  "c": 1,
  "e": "Information stored in DNA is transcribed into RNA, and messenger RNA is translated into protein (the central dogma). Proteins then carry out functions such as catalysing metabolic reactions.",
  "r": [
   "crick"
  ]
 },
 {
  "q": "Which parts of a protein-coding gene are removed by splicing before the mRNA is translated?",
  "a": [
   "Exons",
   "Introns",
   "The 5' UTR",
   "The 3' UTR"
  ],
  "c": 1,
  "e": "Introns are transcribed but spliced out. Exons, including the UTR portions of the first and last exons, remain in the mature mRNA.",
  "r": [
   "pan",
   "lander"
  ]
 },
 {
  "q": "The 5' untranslated region (5' UTR) of an mRNA is best described as:",
  "a": [
   "Removed by splicing",
   "Kept in the mRNA and translated into protein",
   "Kept in the mRNA but not translated into protein",
   "Part of the promoter and never transcribed"
  ],
  "c": 2,
  "e": "UTRs are part of exons, so they stay in the mature mRNA, but they lie outside the coding sequence. They regulate mRNA stability, localisation and translation.",
  "r": [
   "mignone"
  ]
 },
 {
  "q": "Methylation of CpG sites in a gene's promoter usually:",
  "a": [
   "Changes the DNA sequence of the gene",
   "Is associated with silencing of the gene",
   "Increases the number of exons",
   "Converts the gene into RNA"
  ],
  "c": 1,
  "e": "DNA methylation is a chemical mark on cytosines. It does not change the sequence, but promoter methylation is generally associated with stable gene silencing.",
  "r": [
   "jones",
   "allis"
  ]
 },
 {
  "q": "An RNA-seq experiment counts reads per gene. Which biological event can this gene-level count hide?",
  "a": [
   "A switch between isoforms of the same gene",
   "A change in library size",
   "A sequencing adapter",
   "The genome build"
  ],
  "c": 0,
  "e": "When a gene switches from one isoform to another, the total count can stay the same while the protein product changes. Isoform-level quantification or long reads are needed to see it.",
  "r": [
   "pan",
   "glinos"
  ]
 },
 {
  "q": "Why can mRNA and protein levels for the same gene disagree, even in a perfect experiment?",
  "a": [
   "Proteins are never made from mRNA",
   "mRNA and protein are synthesised and degraded at different rates",
   "Mass spectrometers cannot detect proteins",
   "Genes do not have promoters"
  ],
  "c": 1,
  "e": "Translation rate and protein degradation are regulated separately from transcription and mRNA decay, and proteins usually turn over more slowly than mRNAs.",
  "r": [
   "liu",
   "li2014"
  ]
 },
 {
  "q": "In an LC-MS dataset, protein A has intensity 1e8 and protein B has 1e6 in the same sample. What can you conclude?",
  "a": [
   "A is exactly 100 times more abundant than B",
   "Nothing reliable about their relative abundance, because molecules ionise with different efficiencies",
   "B is missing",
   "A is a contaminant"
  ],
  "c": 1,
  "e": "MS intensities are comparable for the same molecule across samples. Comparing different molecules needs calibration standards or specialised absolute quantification.",
  "r": [
   "aeb2003"
  ]
 },
 {
  "q": "A low-abundance protein is missing in most samples of one group. How should these missing values be treated?",
  "a": [
   "Replace them with the mean of the observed values",
   "As probably missing not at random (below detection), so mean imputation would bias the result",
   "As zeros, then take the log",
   "Delete all samples with any missing value"
  ],
  "c": 1,
  "e": "Abundance-dependent missingness is MNAR. Mean imputation inflates low values and log(0) is undefined. Choose a method that matches the missingness mechanism.",
  "r": [
   "lazar"
  ]
 },
 {
  "q": "What do you need to read the sequences stored in a CRAM file?",
  "a": [
   "Nothing; CRAM is plain text",
   "The same reference genome that was used to create it",
   "The original FASTQ files",
   "A VCF file"
  ],
  "c": 1,
  "e": "CRAM stores reads as differences from a reference sequence. Without the identical reference (checked with the M5 checksum), the bases cannot be reconstructed.",
  "r": [
   "fritz",
   "samspec"
  ]
 },
 {
  "q": "How does an Illumina sequencer read DNA?",
  "a": [
   "By measuring ionic current through a protein pore",
   "By imaging fluorescent reversible-terminator nucleotides added one cycle at a time",
   "By measuring the mass-to-charge ratio of fragments",
   "By hybridising DNA to a microarray"
  ],
  "c": 1,
  "e": "Illumina sequencing by synthesis adds one fluorescently labelled, reversibly terminated nucleotide per cycle to amplified clusters and images the flow cell. The nanopore option describes Oxford Nanopore sequencing.",
  "r": [
   "bentley"
  ]
 }
];

const FORMATS = {
 "fastq": {
  "title": "FASTQ record (Illumina)",
  "lines": [
   [
    "@A00123:45:HXXYYDSX2:1:1101:1234:1000 1:N:0:ACGTACGT",
    "Header line: instrument, run, flowcell, lane, tile and cluster coordinates, then read number, filter flag and sample index. [[cock]]"
   ],
   [
    "GATTTGGGGTTCAAAGCAGTATCGATCAAATAGTAAATCCATTTGTTCAACTCACAGTTT",
    "The base calls (A, C, G, T or N). [[cock]]"
   ],
   [
    "+",
    "A separator line, which may repeat the header. [[cock]]"
   ],
   [
    "IIIIIIIIIIFFFFFFFFFFFFF:FFFFFFFFFFFFFFFFFFFFFFFFF,FFFFFFFFFF",
    "The quality string, one character per base; Phred = ASCII code minus 33, so I = 40 and F = 37. [[cock,ewing]]"
   ]
  ]
 },
 "bam": {
  "title": "SAM/BAM alignment (SAM v1.6)",
  "lines": [
   [
    "@HD  VN:1.6  SO:coordinate",
    "Header line with the format version and sort order; most tools expect coordinate-sorted files for indexing and variant calling. [[samspec]]"
   ],
   [
    "@SQ  SN:chr17  LN:83257441",
    "One line per reference sequence with its name and length (here chromosome 17 of GRCh38); these must match your reference FASTA. [[samspec]]"
   ],
   [
    "@RG  ID:S1  SM:patient01  LB:lib1  PL:ILLUMINA",
    "Read group: which sample, library and platform the reads came from, which GATK requires for merging and tracking samples. [[samspec,mckenna]]"
   ],
   [
    "@PG  ID:bwa-mem2  PN:bwa-mem2  CL:bwa-mem2 mem GRCh38.fa R1.fq.gz R2.fq.gz",
    "Program line recording the exact command that produced the file. [[samspec]]"
   ],
   [
    "read_001  99  chr17  7674180  60  20M  =  7674350  190  ACGTTGCAAGCTTGACCTGA  FFFFFFFFFF:FFFFFFFFF  NM:i:1  MD:Z:9C10  RG:Z:S1",
    "One alignment: 11 mandatory tab-separated fields (QNAME, FLAG, RNAME, 1-based POS, MAPQ, CIGAR, RNEXT, PNEXT, TLEN, SEQ, QUAL) followed by optional tags such as NM (edit distance), MD (mismatch positions) and RG (read group). [[samspec,samtools]]"
   ],
   [
    "samtools view -h sample.bam | head",
    "BAM stores the same content as SAM in compressed binary blocks, so it is viewed through samtools; after sorting, samtools index creates a .bai index for random access by region. [[samtools,danecek2021]]"
   ]
  ]
 },
 "cram": {
  "title": "CRAM (reference-based compression)",
  "lines": [
   [
    "samtools view -C -T GRCh38.fa -o sample.cram sample.bam",
    "CRAM stores each read as differences from a reference genome, so files are considerably smaller than BAM. [[fritz]]"
   ],
   [
    "@SQ  SN:chr17  LN:83257441  M5:<md5 of the chr17 sequence>",
    "The M5 tag is a checksum of each reference sequence, and decoding requires exactly the same reference that was used to write the file. [[samspec]]"
   ],
   [
    "samtools view -T GRCh38.fa sample.cram chr17:7600000-7700000",
    "Reading a region needs the reference FASTA (-T); the index file is .crai instead of .bai. [[danecek2021]]"
   ],
   [
    "samtools quickcheck sample.cram && samtools flagstat sample.cram",
    "samtools quickcheck tests file integrity and samtools flagstat summarises mapped, paired and duplicate reads. [[danecek2021]]"
   ]
  ]
 },
 "vcf": {
  "title": "VCF data line (VCF 4.x)",
  "lines": [
   [
    "#CHROM  POS       ID         REF  ALT  QUAL  FILTER  INFO          FORMAT    SAMPLE1",
    "The header row names the fixed columns and the sample columns. [[danecek2011]]"
   ],
   [
    "chr17   7674220   rs11540652  C    T    812   PASS    DP=64;AF=0.5  GT:AD:DP  0/1:31,33:64",
    "Chromosome and 1-based position, dbSNP ID, reference and alternative alleles, Phred-scaled quality, filter status, site-level INFO fields, then per-sample fields: genotype 0/1 (heterozygous), allelic depths (31 reference and 33 alternative reads) and total depth 64. Values are illustrative. [[danecek2011,samspec]]"
   ]
  ]
 },
 "bed": {
  "title": "BED interval (narrowPeak style)",
  "lines": [
   [
    "chr1  1000  1500  peak_1  850  .  12.4  9.1  7.6  250",
    "Chromosome, start (0-based), end (exclusive), name, score, strand, signal value, -log10 p, -log10 q and summit offset; BED is 0-based half-open, whereas VCF and GTF are 1-based closed. [[ucscbed]]"
   ]
  ]
 },
 "h5ad": {
  "title": "AnnData (.h5ad) layout",
  "lines": [
   [
    "adata.X",
    "The main matrix, cells x genes, usually stored as a sparse CSR matrix. [[anndata]]"
   ],
   [
    "adata.obs",
    "Per-cell metadata: sample, donor, batch, QC metrics and cluster labels. [[anndata]]"
   ],
   [
    "adata.var",
    "Per-gene metadata: Ensembl IDs, gene symbols and highly variable gene flags. [[anndata]]"
   ],
   [
    "adata.layers['counts']",
    "Raw counts kept in a layer before normalisation, which many models require. [[anndata,scvi]]"
   ],
   [
    "adata.obsm['X_pca'], ['X_umap']",
    "Embeddings such as PCA and UMAP coordinates, aligned to cells. [[anndata,scanpy]]"
   ],
   [
    "adata.obsp['connectivities']",
    "The k-nearest-neighbour graph stored as a sparse cell x cell matrix. [[anndata,scanpy]]"
   ]
  ]
 }
};
