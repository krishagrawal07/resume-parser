# Resume Parser

A dependency-free, local-first resume parsing workspace for HR teams. It extracts structured candidate details, builds a review profile, scores profile completeness, and exports candidate data as JSON.

## Run locally

```powershell
node server.js
```

Then open `http://localhost:4173`.

## Supported files

The app handles pasted text and `.txt`, `.md`, `.rtf`, `.html`, `.csv`, and text-based `.pdf` files. For image-only PDFs or DOCX files, paste the resume text into the intake area.
