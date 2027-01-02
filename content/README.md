# Editing the alphabet's words

`alphabet.yaml` has a word for each Tamil letter. You can change them without touching any code.

`building_blocks/` and `phrases/` are drafts, which the app doesn't show. The Building Blocks pages it does show are in `src/building_blocks/`.

## Change something on GitHub

1. Open the file and click the pencil (**Edit this file**).
2. Change the text after a letter, such as `கா:`. Leave the letter itself alone.
3. Click **Commit changes**.

The app updates a few minutes later. If there is a mistake in the file, the app stays as it was. To see what went wrong, open the **Actions** tab, click the run with the red cross, then **build**. The message gives the file, the line and what to fix.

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

Use Tamil Nadu forms.

## If something goes wrong

- **Spaces matter.** Lines that belong together start at the same place. Use spaces, not tabs.
- **A colon in the middle of text needs quotes** around the whole text: `"…"`.

If you have the project on your computer, `npm run check` shows any mistakes before you publish.
