# Editing the building blocks and phrases

Each file in these folders is one page of the app, and `alphabet.yaml` is about the Tamil letters. You can change the words, sentences and explanations without touching any code.

- `building_blocks/` has the Building Blocks pages, such as `2-questions.yaml`.
- `phrases/` has the Phrases lessons, such as `3-wanting.yaml`.
- `alphabet.yaml` has words for each letter.

The number at the start of a file name sets the page's place in the list.

## Change something on GitHub

1. Open the file and click the pencil (**Edit this file**).
2. Change the text after a label, such as `english:`. Leave the label itself alone.
3. Click **Commit changes**.

The app updates a few minutes later. If there is a mistake in the file, the app stays as it was. To see what went wrong, open the **Actions** tab, click the run with the red cross, then **build**. The message gives the file, the line and what to fix.

## A card

```yaml
- english: Do you want coffee?
  tamil: una-kku kāpi vēnum-ā?
  meaning: to-you coffee want-?
```

| Label | What it is |
|---|---|
| `english` | The English side. |
| `tamil` | The Tamil side, in Latin letters. |
| `script` | The same Tamil, in Tamil script. Optional. |
| `meaning` | Word for word, in the Tamil order. Optional. |

**To add a card,** copy a whole card, paste it below, and change the text. Keep the dash and the spaces at the start of each line exactly the same.

**To remove a card,** delete all of its lines. In a table, every row needs one card for each column.

### The script line

- It needs one word of script for each Tamil word. The app puts each one above its word.
- A page with any `script` gets a **Script** button, which shows or hides it on every card.

### Notes

A note is a small tip under the English or the Tamil. To add one, put the side's text after `text:` and the tip after `note:`, both on their own lines under the side's label:

```yaml
- english: this ___
  tamil:
    text: inda ___
    note: inda seruppo
  script: இந்த ___
```

### The meaning line

- It needs one meaning for each Tamil word. The app puts each one under its word.
- A hyphen marks an ending, which the app shows in color: `vēnum-ā?` and `want-?`. The hyphen doesn't appear in the Tamil.
- For *-kku*, put "to" or "for" first: `una-kku` is `to-you`.
- If one Tamil word needs two English words, join them with `_`: `there_is`.

Only use hyphens in the Tamil when the card has a `meaning`.

## Phrases

A lesson is made of `parts`, and then `replies`. Each part has:

| Label | What it is |
|---|---|
| `rule` | The explanation at the top. |
| `see also` | The Building Blocks page to link to: its file name without the number and `.yaml`. |
| `table of new words`, `new words` | The words this part introduces. Both are optional. |
| `build` | A sentence built up step by step. `change` says what is new in each step. |
| `sentences` | More practice cards. |

Each of the `replies` is a question in Tamil, its English, and one or more `answers`.

## Building blocks

A building block has one or more `tables`. If there are several, each has a `title` and a `rule`. An optional list of `notes` at the end of the file goes under the last table, one paragraph for each dash. In a table:

- `columns` are the headings across the top.
- Each of the `rows` holds its `cards`, in the same order as the columns.
- In a table with three or more columns, each side of a card can have up to 22 letters and spaces. Put anything extra in a note.
- `heading` starts a new group of rows. `label` names a single row, and `hint` is a small subtitle under it.

## Alphabet

`alphabet.yaml` is a form to fill in. Every letter is already there, one to a line, in the same order as the table in the app. After the colon is a Tamil word that has that exact letter in it, how to say the word, an equals sign and what the word means:

```yaml
கா: காய் kāy = vegetable
கி: கிளி kiḷi = parrot
```

The app shows the word with the letter. Write how to say it the way a Tamil Nadu speaker would, in the same Latin letters as the table: பஸ் is *bas*, not *pas*.

A letter with the dot, such as ன், has a word for each way the dot is used:

```yaml
ன்:
  at the end of a word: மீன் mīn = fish
  doubled: இன்னும் innum = still, yet
  before another letter: நன்றி nandri = thank you
```

`doubled` means the same root comes next, as in இன்னும். `before another letter` means a different root comes next, as in நன்றி. The check tells you if a word doesn't use the letter that way.

**To find a letter,** search the page for it, such as `கீ:`. The letters and their sounds are in `src/data/alphabet.ts`, which the app and this file both follow.

**You can leave any line blank,** like `ஙௌ:`. The letter then has no example. Some letters are almost never written, so they have no real word to give.

## Spelling

Copy these letters from here if you can't type them:

**ā ē ī ō ū** are long vowels. **ḍ ṭ** mean the tongue curls back.

Use Tamil Nadu forms, such as *nāma* and *nānga*. The one exception is *ākkum*, on the "Two kinds of is" page.

## If something goes wrong

- **Spaces matter.** Lines that belong together start at the same place. Use spaces, not tabs.
- **A colon in the middle of text needs quotes** around the whole text: `note: "Two words: idu and adu."`
- **`>-` means the text is on the lines below.** Keep those lines indented.

If you have the project on your computer, `npm run check` shows any mistakes before you publish.
