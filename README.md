# Learn Tamil

GitHub-deployed static site (React) for revising and learning conversational Tamil. By "conversational" I don't mean holding a conversation, I mean the following:

- Responding with a single-phrase to a question: "yes," "no," "Yes, I want [a coffee]," "No, I don't want," etc.
- Asking a question: "Whose is that?" "When are we leaving?" "What is this?"

## Development

```sh
npm install
npm run dev     # local preview with live reload
npm run check   # check the building blocks and phrases for mistakes
npm test        # try the phone-only parts in a browser (first: npx playwright install chromium)
npm run build   # check, type-check and build into dist/
```

Each Building Blocks and Phrases page is one YAML file in [`content/`](content/). A word for each Tamil letter is in [`content/alphabet.yaml`](content/alphabet.yaml). The letters themselves are in `src/data/alphabet.ts`.

The sketch of the Kaveri at the top of the home pages is drawn from OpenStreetMap by [`tools/kaveri.py`](tools/kaveri.py), which says how to run it.
