# Web Application for Mental Health Assessment

**2024 bachelor's capstone · Group project · Research publication**

How can a web application present questionnaire scores alongside predictions from text and video? Our team built a prototype with three independent workflows. A React interface connects to an Express questionnaire service and a Flask application that processes uploaded video.

**Portfolio status** — This is a source review of the original project. The team reported a working deployment in 2024. The filtered copy here is incomplete and has not been run or tested. It is unsuitable for clinical use or collecting personal data.

[Technical walkthrough](docs/architecture.md) · [ML evaluation and limitations](docs/model-review.md) · [Release checklist](docs/release.md)

## The application in 2024

These screenshots come from our final capstone dissertation, *Web App for Mental Health Assessment*, chapter 5, pages 26–29. Select any image to see the original resolution.

| Home page · Figure 5.4 | Screening tools · Figure 5.5 |
| --- | --- |
| [![Home page with questionnaire and ML options](docs/screenshots/home.png)](docs/screenshots/home.png) | [![Dashboard with six screening tool choices](docs/screenshots/screening-tools.png)](docs/screenshots/screening-tools.png) |
| **Login · Figure 5.2** | **Signup · Figure 5.3** |
| [![Login page with blank username and password fields](docs/screenshots/login.png)](docs/screenshots/login.png) | [![Registration form with blank account fields](docs/screenshots/signup.png)](docs/screenshots/signup.png) |

In chapter 7, section 7.1 (page 33), our team reported deploying the application and successfully using registration, login and feature navigation. The screenshots document the interface at that time. They do not establish current availability or model accuracy.

## Research publication

Dattatray Gandhmal(professor and guide), Shweta Prakash Khandagale, Pooja Suryakant Hingamire, Laxmiputra Ravindra Birajdar, Nikhil Balasaheb Neel and Vedant Vikas Joshi. **Web App for Mental Health Assessment**. *International Research Journal of Modernization in Engineering Technology and Science*, 6(6), June 2024. [Journal archive, entry 591](https://www.irjmets.com/pastvolumeissue.php?keywor=&p=73&page=12).

**Paper ID** `IRJMETS60600029695` ? **Certificate issued** 19 June 2024

## How it works

| Input | Processing | Output |
| --- | --- | --- |
| Questionnaire responses | React maps choices to 0–3. Express adds the values and applies fixed thresholds. | Score and category |
| Video frames | OpenCV locates faces. A Keras CNN processes normalized 48 × 48 grayscale crops. | One of seven expression labels per face |
| Speech from video | MoviePy extracts audio. Google speech recognition supplies a transcript. NLTK Naive Bayes uses word presence to classify text. | Text category |

The three workflows produce separate outputs. The original software also turns repeated expression labels into a depression alert. The project provides no clinical validation for that rule.

## What the archive tells us

Reviewing the original training files revealed a reproducibility issue. The text classifier trains on all 69 entries, while its proposed test slice starts at index 88. That leaves **zero held-out examples**. The report describes application functionality, but the available evidence does not establish model accuracy. [See the data review and proposed evaluation](docs/model-review.md).

## Contributions

I’m **Vedant Vikas Joshi**, a member of the capstone team and a co-author of the paper. We shared the project effort equally and used ChatGPT during development. I describe the implementation as teamwork because individual ownership of specific modules was not recorded here.

## Source map

Browse the filtered 2024 source below. Start with the Python files to follow the ML workflows.

| Directory | Start here |
| --- | --- |
| [React frontend](mental-health-india/src) | [App.jsx](mental-health-india/src/App.jsx) and [ToolQuestions.jsx](mental-health-india/src/Components/ToolQuestions.jsx) |
| [Node.js backend](server) | [app.js](server/app.js) |
| [Python and Flask](AE68_DepressionDetectionUsingDeepLearning/) | [main.py](AE68_DepressionDetectionUsingDeepLearning/main.py), [supportFile.py](AE68_DepressionDetectionUsingDeepLearning/supportFile.py) and [utils.py](AE68_DepressionDetectionUsingDeepLearning/utils.py) |

Model weights, training text, databases, recordings and selected assets are excluded. See the [release checklist](docs/release.md) for outstanding permissions and security checks.

### Third-party templates

The [templates folder](AE68_DepressionDetectionUsingDeepLearning/templates/) includes seven examples from [Start Bootstrap SB Admin 2](https://github.com/StartBootstrap/startbootstrap-sb-admin-2) under its [MIT license](AE68_DepressionDetectionUsingDeepLearning/templates/LICENSE-SB-Admin-2.txt). The 404, buttons, charts and four utilities pages are bundled design examples. They are separate from the capstone workflows shown above.
