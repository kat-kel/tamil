# Editing the lessons and patterns

Each file in these folders is one page of the app, and `alphabet.yaml` is about the Tamil letters. You can change the words, sentences and explanations without touching any code.

- `lessons/` has the lessons, such as `3-wanting.yaml`.
- `patterns/` has the Patterns pages.
- `alphabet.yaml` has help with saying each letter.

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
  note: Any extra tip goes here.
```

| Label | What it is |
|---|---|
| `english` | The English side. |
| `tamil` | The Tamil side. |
| `meaning` | Word for word, in the Tamil order. Optional. |
| `note` | A small tip under the Tamil. Optional. |

**To add a card,** copy a whole card, paste it below, and change the text. Keep the dash and the spaces at the start of each line exactly the same.

**To remove a card,** delete all of its lines. In a table, every row needs one card for each column.

### The meaning line

- It needs one meaning for each Tamil word. The app puts each one under its word.
- A hyphen marks an ending, which the app shows in color: `vēnum-ā?` and `want-?`. The hyphen doesn't appear in the Tamil.
- For *-kku*, put "to" or "for" first: `una-kku` is `to-you`.
- If one Tamil word needs two English words, join them with `_`: `there_is`.

Only use hyphens in the Tamil when the card has a `meaning`.

## Lessons

A lesson is made of `parts`, and then `replies`. Each part has:

| Label | What it is |
|---|---|
| `rule` | The explanation at the top. |
| `see also` | The Patterns page to link to: its file name without the number and `.yaml`. |
| `table of new words`, `new words` | The words this part introduces. Both are optional. |
| `build` | A sentence built up step by step. `change` says what is new in each step. |
| `sentences` | More practice cards. |

Each of the `replies` is a question in Tamil, its English, and one or more `answers`.

## Patterns

A pattern has `how it works` (the explanations) and one or more `tables`. In a table:

- `columns` are the headings across the top.
- Each of the `rows` holds its `cards`, in the same order as the columns.
- `heading` starts a new group of rows. `label` and `hint` name a single row.

## Alphabet

`alphabet.yaml` is a form to fill in. Every letter is already there, in the same order as the table in the app, with a line for everything you can add. To add something, find its line and type after the colon:

```yaml
row க் k:
  how to say it: as in “skate”, with no puff of air
  at the start of a word:
  inside a word: g or h
  a word that uses:
    க் k:
    க ka: கடை = shop
    கா kā: காய் = vegetable
```

The vowels come first. After them, each `row` is one row of the table: a letter such as க் *k*, joined with every vowel. The lines at the top of a row are about the sound that the whole row shares, here *k*.

**To find a letter,** search the page for its sound, such as `kī`.

**To add an example,** look under `a word that uses`. Each line there starts with a letter, such as `கீ kī:`. After the colon, type a Tamil word that has that exact letter in it, an equals sign and the meaning: `கீழே = below`. The app works out how to say it.

**You can leave any line blank.** The app then leaves that part out.

| Label | What to write |
|---|---|
| `how to say it` | A hint, such as `as in “machine”`. |
| `at the start of a word` | Only if it usually sounds different there. Just the sound: `s`. |
| `inside a word` | Only if it can sound different there. Just the sounds, with "or" between them: `g or h`. |

## Spelling

Copy these letters from here if you can't type them:

**ā ē ī ō ū** are long vowels. **ḍ ṭ** mean the tongue curls back.

Use Tamil Nadu forms, such as *nāma* and *nānga*. The one exception is *ākkum*, on the "Two kinds of is" page.

## If something goes wrong

- **Spaces matter.** Lines that belong together start at the same place. Use spaces, not tabs.
- **A colon in the middle of text needs quotes** around the whole text: `note: "Two words: idu and adu."`
- **`>-` means the text is on the lines below.** Keep those lines indented.

If you have the project on your computer, `npm run check` shows any mistakes before you publish.
