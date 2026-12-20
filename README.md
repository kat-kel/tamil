# Learn Tamil

GitHub-deployed static site (React) for revising and learning conversational Tamil. By "conversational" I don't mean holding a conversation, I mean the following:

- Responding with a single-phrase to a question: "yes," "no," "Yes, I want [a coffee]," "No, I don't want," etc.
- Asking a question: "Whose is that?" "When are we leaving?" "What is this?"

## Development

```sh
npm install
npm run dev     # local preview with live reload
npm run check   # check the lessons and patterns for mistakes
npm run build   # check, type-check and build into dist/
```

Each lesson and pattern page is one YAML file in [`content/`](content/). Help with saying each Tamil letter is in [`content/alphabet.yaml`](content/alphabet.yaml). The letters themselves are in `src/data/alphabet.ts`.
