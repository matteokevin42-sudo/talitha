# TC e RM addominale

Verifica tecnica e bibliografica del 20 dicembre 2026. Volumi clinici di ricerca pubblicati con licenza [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Gli esempi servono a esplorare i piani anatomici. Non includono una diagnosi, una certificazione di normalità o una validazione clinica del visualizzatore. Non indicano il protocollo di acquisizione da usare su un paziente.

## TC torace, addome e pelvi

Jakob Wasserthal, University Hospital Basel, *Dataset with segmentations of 104 important anatomical structures in 1204 CT images*, 2022, [Zenodo v1.0](https://doi.org/10.5281/zenodo.6802614). [Licenza registrata da DataCite](https://api.datacite.org/dois/10.5281/zenodo.6802614). Pubblicazione associata di Wasserthal J et al., *TotalSegmentator: Robust Segmentation of 104 Anatomic Structures in CT Images*, Radiology: Artificial Intelligence, 2023, [doi:10.1148/ryai.230024](https://doi.org/10.1148/ryai.230024).

I tre volumi derivano da un solo esame della collezione TotalSegmentator, [copia MedOtter, s0004/ct.nii.gz](https://huggingface.co/datasets/MedOtter/totalsegmentator-organs/blob/4423ca57e177b6a84941b2c59e7288d4665f61d7/s0004/ct.nii.gz). Anche la [scheda della copia](https://huggingface.co/datasets/MedOtter/totalsegmentator-organs/blob/4423ca57e177b6a84941b2c59e7288d4665f61d7/README.md) riporta CC BY 4.0. Il distributore non specifica il numero esatto della revisione originaria per questo singolo file.

Adattamento per l'atlante. Tre ritagli parzialmente sovrapposti, ricampionamento trilineare da circa 1,5 mm a 1,6 mm isotropi con assi ortogonali RAS, arrotondamento a interi con segno e riempimento esterno a −1024 HU. Le intensità non sono state convertite in scala di grigio. Le intestazioni sono state ricreate senza campi descrittivi o estensioni, con origine locale. La ricostruzione e l'interpolazione rendono i valori inadatti alla densitometria clinica.

## RM addome

Yuanfeng Ji, *Amos: A large-scale abdominal multi-organ benchmark for versatile medical image segmentation*, 2022, [Zenodo](https://doi.org/10.5281/zenodo.7262581). [Licenza registrata da DataCite](https://api.datacite.org/dois/10.5281/zenodo.7262581). Pubblicazione associata di Ji Y et al., [*AMOS: A Large-Scale Abdominal Multi-Organ Benchmark for Versatile Medical Image Segmentation*](https://proceedings.neurips.cc/paper_files/paper/2022/hash/ee604e1bedbd069d9fc9328b7b9584be-Abstract-Datasets_and_Benchmarks.html), NeurIPS 2022. Gli autori descrivono la deidentificazione dei dati nella sezione sulla raccolta.

Singolo esame del dataset AMOS22, [copia MedOtter, amos_0507.nii.gz](https://huggingface.co/datasets/MedOtter/amos22-mri-dataset/blob/87b569ccd36feda3b9d83aeae4b655e39fff2c69/train/imagesTr/amos_0507.nii.gz). Anche la [scheda della copia](https://huggingface.co/datasets/MedOtter/amos22-mri-dataset/blob/87b569ccd36feda3b9d83aeae4b655e39fff2c69/README.md) riporta CC BY 4.0.

Adattamento per l'atlante. Volume su griglia RAS di 1,1875 × 1,1875 × 2,5 mm. I valori dei voxel sono invariati rispetto al file scaricato. Nuova intestazione con origine locale e senza campi descrittivi o estensioni. Le intensità sono relative. Non è documentata qui una sequenza specifica. La RM e la TC riguardano casi differenti e non sono allineate fra loro.

## Indicazioni per il visualizzatore

Tutti i file sono NIfTI-1 .nii.gz, int16 little-endian, fattore di scala 1, intercetta 0. Le coordinate crescono da sinistra a destra del paziente, da posteriore ad anteriore e dal basso in alto. In assiale e coronale la destra del paziente è a sinistra dello schermo. In assiale il lato anteriore è in alto. In sagittale il lato anteriore è a sinistra e quello superiore in alto. Mantenere le proporzioni fisiche delle sezioni mediante le dimensioni dei voxel, in particolare nella RM.

| Volume | Dimensioni x, y, z | Centro e ampiezza della finestra di visualizzazione | Indice assiale iniziale da zero |
|---|---|---|---|
| tc-torace.nii.gz | 252 × 179 × 187 | −550 e 1500 HU | 102 |
| tc-addome.nii.gz | 252 × 179 × 219 | 50 e 400 HU | 120 |
| tc-pelvi.nii.gz | 252 × 179 × 128 | 50 e 400 HU | 66 |
| rm-addome.nii.gz | 320 × 290 × 72 | 300 e 600 unità relative | 34 |

Le finestre iniziali sono scelte grafiche per i quattro esempi. Le impronte SHA-256 dei file scaricati sono state confrontate con quelle dichiarate dal distributore. Per le immagini elaborate si veda volumes.json. Sono stati controllati intestazioni, assi, lettura dopo salvataggio, orientamento degli organi rispetto alle maschere associate e un campione di sezioni nelle tre viste. Queste verifiche non equivalgono alla revisione di un radiologo.

## Segmentazioni e ricostruzioni affiancate

Le superfici derivano dalle maschere di ricerca dei singoli esami riportati sopra, con le stesse attribuzioni e licenze CC BY 4.0. Si usano [organs_label.nii.gz, TotalSegmentator, caso s0004](https://huggingface.co/datasets/MedOtter/totalsegmentator-organs/blob/4423ca57e177b6a84941b2c59e7288d4665f61d7/s0004/organs_label.nii.gz) e [amos_0507.nii.gz, AMOS22, labelsTr](https://huggingface.co/datasets/MedOtter/amos22-mri-dataset/blob/87b569ccd36feda3b9d83aeae4b655e39fff2c69/train/labelsTr/amos_0507.nii.gz). Identificatori secondo le rispettive schede train.jsonl di MedOtter. I canali della TC sono stati compattati in una mappa, con ricampionamento a vicino più prossimo sulla stessa griglia dei ritagli. La RM mantiene la griglia del volume di origine. Sono state selezionate strutture per ciascuna regione. Triangolazione con marching cubes a campionamento ridotto. Le superfici possono essere troncate ai bordi e perdere dettagli fini. Il contorno sulle immagini si basa sulla mappa alla risoluzione del volume, la vista tridimensionale usa la geometria semplificata. Orientamento, corrispondenza delle dimensioni e punti di riferimento verificati tecnicamente il 20 dicembre 2026. Non sono state eseguite una nuova segmentazione clinica o una revisione radiologica indipendente.

Il ritaglio pelvico dello stesso esame è stato aggiunto il 21 dicembre 2026. Canali selezionati per colon, intestino tenue e vescica. Solo le porzioni incluse nel campo di vista sono rappresentate. Il nuovo volume è ricostruibile con scripts/segmentation.py e opzione --pelvis.


I nomi dei volumi distribuiti con l'app terminano in `.vol` (NIfTI-1 compresso, prima `.nii.gz`) e `.lab` (maschere, prima `.labels.gz`).
