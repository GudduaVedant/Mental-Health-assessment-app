# Architecture and data flow

[Project overview](../README.md) · [Model review](model-review.md)

The diagram follows the original source. Arrows trace requests or data transfers. A browser redirect moves users between two applications with separate accounts and storage.

```mermaid
flowchart TD
    UI["React interface"] -->|JSON requests| API["Express API"]
    API -->|Mongoose| DB[("MongoDB")]
    UI -->|Browser redirect| Upload["Flask video upload"]
    Upload --> Frames["OpenCV face crops"]
    Frames --> CNN["Keras expression classifier"]
    CNN --> Rule["Expression counter"]
    Upload --> Audio["MoviePy audio extraction"]
    Audio --> Speech["Google speech recognition"]
    Speech --> NLP["NLTK Naive Bayes"]
    Rule --> SQL[("SQLite")]
    NLP --> SQL
    NLP -->|Browser redirect| UI
```

## Follow one questionnaire

1. `Dashboard.jsx` links to a questionnaire by tool name.
2. `ToolQuestions.jsx` fetches questions from `GET /tools/:toolName/questions`. It arranges answers in question order and sends a bearer token with `POST /tools/:toolName/submit`.
3. `app.js` verifies the token, checks the answer count, adds the values and stores a date, score and category in MongoDB. The active Mongoose schemas are in this file. The separate model files are empty.

For example, the synthetic choices `[0, 1, 2, 3]` sum to 6. The current UI also turns a skipped answer into zero, making a skipped item indistinguishable from an explicit zero. A revision should require complete answers, validate each value on the server and save the tool identifier and scoring version with each result.

## Follow one video

`Home.jsx` redirects to Flask on port 5000. The upload handler writes a shared video file. Two paths read that file.

- **Frames** — The stream handler draws expression labels on frames and records threshold events in SQLite.
- **Audio** — The text handler extracts a WAV file, calls an external transcription service and trains a text classifier during the request. The `textmining.html` redirects to React with the transcript and label in the URL.

The Node token does not establish a Flask session. Shared filenames and global variables can mix users’ records. URLs can retain transcripts in browser history. The [release checklist](release.md) covers these issues.
