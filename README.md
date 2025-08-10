# English Trainer – Flashcards + Match + Audio Guess

Single-file web app for English vocabulary training. Works offline (PWA), supports importing word sets from local CSV/JSON **and** from URL, plus exporting your uploaded sets.

## Quick Deploy (GitHub Pages)

1. Create a new public repo and upload all files in this folder (keep the structure).
2. Go to **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / root (`/`)
3. Open: `https://<username>.github.io/<repo-name>/`

## File formats

**CSV** columns: `w,th,s,cat`
- `w`: English word
- `th`: Thai meaning
- `s`: example sentence(s); multiple sentences split by `|`
- `cat`: optional category

**JSON**: array of objects
```json
[{ "w": "happy", "th": "มีความสุข", "s": ["I am happy today.", "I feel happy."], "cat": "adj" }]
```

## Features
- Flashcards (front: word; back: Thai + multiple example sentences)
- Match (word ↔ Thai) – auto-restart after finishing
- Audio Guess (TTS → pick the word)
- Import from file **or** URL; Export all user sets; Delete database
- English voices via Web Speech API; adjustable rate
- Offline ready (service worker)
