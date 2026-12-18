# Model review and evaluation plan

[Project overview](../README.md) · [Architecture](architecture.md)

## Text classification

The original archive contained two small word lists. These counts describe the input files before preprocessing. The text itself stays private.

| Source | Nonempty lines | Distinct lines within file |
| --- | ---: | ---: |
| POSITIVE.txt | 35 | 33 |
| NEGATIVE.txt | 34 | 33 |

Of 69 entries, 68 contain a single word. The `utils.py` splits lines on whitespace and drops tokens with fewer than three characters. The `main.py#L216` represents each example as a set of yes/no answers to “Does this vocabulary word appear?” Naive Bayes combines that evidence to select a class.

Three findings limit what we can conclude.

1. **No independent evaluation.** Training uses every entry. The unused slice `data[88:]` is empty with these files. Even with more entries, that slice would overlap training.
2. **Different input lengths.** A vocabulary built mainly from isolated words offers little evidence about performance on spoken sentences. Word presence also loses word order.
3. **Inconsistent preprocessing.** The training loader filters short tokens, while inference strips punctuation and splits the transcript. The code also uses inconsistent names for the negative finding.

## Facial-expression classification

The `facial_expression_model_structure.json` contains five convolutional layers, three pooling layers, a flattening step, three dense layers and two dropout layers. The archive included a weights file. The training dataset, original training procedure and redistribution rights remain unverified.

`supportFile.py` detects faces with a Haar cascade, converts each crop to grayscale, resizes it to 48 × 48 and divides pixel values by 255. The highest-scoring class is selected from angry, disgust, fear, happy, sad, surprise and neutral.

A shared counter increments on sad or fear predictions and resets on other expressions. It triggers after 16 qualifying detections. Multiple faces can contribute within a single frame, so the counter measures neither elapsed time nor a single person's history. No evidence here establishes a diagnostic interpretation.

## Proposed follow-up experiment

This is future work. No benchmark scores are reported.

1. Choose a licensed, non-clinical sentiment dataset. Record the source, label definitions, permitted uses and class distribution.
2. Group duplicates and related examples before splitting. Reserve a test set and record the random seed. Fit the vocabulary on training folds only.
3. Compare a majority-class baseline, binary word-presence Naive Bayes and TF-IDF logistic regression on identical splits.
4. Select settings using validation data. Evaluate once on the held-out set and report macro F1, per-class precision and recall, class counts and a confusion matrix.
5. Inspect errors involving negation and unfamiliar vocabulary. Document limitations and keep this experiment separate from the 2024 paper. Sentiment results would support claims about that dataset alone.
