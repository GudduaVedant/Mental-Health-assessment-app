# Release checklist

[Project overview](../README.md) · [Filtering notes](../REVIEW_NOTES.md)

## Before making source public

- [ ] Confirm team permission and any applicable institutional requirements. Document the origin and license of the ML code, model architecture, templates, questionnaire content and media. Exclude anything without confirmed redistribution rights.
- [ ] Have authorized owners rotate any exposed MongoDB, JWT, Flask and messaging credentials. Check the remote repository and its history separately.
- [ ] Review the exact files proposed for the first commit. Scan for secrets, contact information, private records, transcripts, archives and recordings. Ignore rules only filter untracked files.
- [ ] Link to the journal listing. Keep private reports, signed pages and raw datasets outside the repository. Review any screenshots for personal details.
- [ ] Update the README status to match the approved release. A documentation-only case study can omit application code and use original diagrams and a publication link.

## Before any functional demonstration

Use synthetic examples. Keep external transcription and messaging disabled during local tests.

| Area | Work remaining |
| --- | --- |
| React | Replace missing image imports with approved assets, configure service URLs and replace the placeholder test with questionnaire tests. |
| Express | Fix the package entry point, validate JWT and database configuration, align signup and login token IDs, protect tool creation and validate answer values. |
| Authentication | Replace plaintext passwords in both services, remove password disclosure, parameterize SQL and enforce per-user access. |
| Flask | Replace global user state and shared filenames, enforce upload limits, remove transcripts from URLs and logs, and disable debug mode. |
| Python environment | Document compatible dependency versions, the date-dependent startup condition and the origin of the required XML and model weights. Loading weights currently happens during import. |
| Data and outputs | Provide synthetic seed data, separate training from inference, remove diagnostic alerts and medication suggestions, and handle missing audio and end-of-video safely. |
| Verification | Test installation in a clean environment, exercise user isolation and failure cases, and record exactly which workflows pass. |

The filtered workspace intentionally omits original credentials. The application references `MONGODB_URI`, `JWT_SECRET` and `FLASK_SECRET_KEY`. Never place real values in documentation or Git.
