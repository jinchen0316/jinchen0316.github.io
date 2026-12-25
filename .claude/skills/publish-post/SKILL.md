---
name: publish-post
description: Turn a finished document into a Newsletter or Article post (or update an existing post) and publish it to jinchen0316.github.io. Use when the user gives a Google Docs link, a Word/Markdown file or pasted text and wants it on the site, or says things like「發佈這篇」「放到 newsletter」「放到 article」「放到行為學」「文件有更新，更新文章」「push 上去」.
---

# Publish a post

Writing goes in `content/article/`, sorted by category. Each article has exactly
one `categories` entry: 技術, 行為學, 個股, 產業, 總經, 生態系, 人生準則, 人物觀察, 生活, 政府機構 or 學研機構 (`categoryOrder` in
`content/article/_index.md` is the current list and sets the tab order). For a new
category, add its name there and create `content/categories/<name>/_index.md` with
just a `title`.
`content/newsletter/` (formerly Blog) is a separate section the user keeps for other posts; use it only
when they say newsletter or blog. Posts there get no category. Below, `<section>` is `article`
or `newsletter`.

`content/roadmap/<topic>.md` files are learning maps, not posts: all content is in the
`stages` front matter (format explained at the top of `kubernetes.md`). The build fails
on a duplicate id, a missing field or an unknown article. Check that new links work.
Files with `atlas` instead are area maps (one per 母領域, format explained in
`science-and-technology.md`); `_index.md` is the overview that links them. Add a new roadmap or
article to the matching area's `topics` (reuse an unwritten topic if it is the same thing).

Asking to publish a document is the go-ahead to push it live; do not ask again.
Stop and ask only if it is unclear which post to update, the user has not said
which category (or newsletter) a new post belongs in (never guess), the document looks
unfinished, or it contains something that seems private (the site and its
repository are both public).

1. **Read the document.** Google Docs link: the Google Drive connector's
   `read_file_content`. Otherwise read the file or the pasted text.
2. **Find the post.** Look up the document's ID in
   `.claude/post-sources.local.json` (document ID -> `<section>/<filename>`), else
   match the title in both sections. Found: update it, keeping its filename
   (it is the URL) and `date`. Not found: create
   `content/<section>/<short-english-slug>.md`.
3. **Write the post.** Copy the author's words exactly; never rewrite, trim or
   "fix" them. Mention suspected typos in the reply instead.

   Plain-text formulas (`H_out = ...`) become LaTeX: `\( ... \)` inline, `$$ ... $$`
   on its own line. Change only the notation. When updating a post, keep the LaTeX
   it already has; a formula that differs from the document only in notation has
   not changed.

   `{{< ... >}}` lines (such as `{{< protein-3d >}}`) are interactive figures that are
   not in the document. Keep them, in place, when updating a post.

   Tables: the connector gives an empty header row and puts the real one below it
   with literal `**`. Make the real one the header, without the `**`, and
   left-align columns of text.

   ```yaml
   ---
   date: '<a few minutes ago>'   # e.g. 2026-12-15T15:57:02+08:00; future dates are not built
   draft: false
   title: '<document title>'
   categories: ['<category>']   # articles only
   ---
   ```

   For a new Google Docs post, add its ID to `.claude/post-sources.local.json`.
   That file is git-ignored on purpose: never put document IDs or links in the
   post or a commit, because the repository is public.

   The title comes from front matter, so drop it from the body. Shift headings so
   the top level in the body is `##`. The connector's text leaves out images: if
   the document has any, ask the user for the files, put them in
   `static/images/<slug>/` and link them as `/images/<slug>/<file>`.
4. **Check.** `git diff` should show only what changed in the document.
5. **Publish** from the repository root:

   ```
   powershell -ExecutionPolicy Bypass -File scripts/publish.ps1 -Message "Add post: <slug>"
   ```

   It builds, then commits and pushes `content/`, `static/` and `data/` (branch `source`)
   and the generated site in `public/` (branch `master`). On `FAILED`, fix the
   cause; never force-push. Add the attribution lines the session asks for to the
   message.
6. **Confirm it is live.** Poll the post's URL until it shows the new text
   (usually under two minutes), then reply with the link.

Hugo does not delete old output. When a post is removed, also delete its folder
under `public/<section>/` before publishing. When it is moved or renamed, add its
old path to `aliases` in the front matter instead, so old links redirect. When a
category is renamed or emptied, delete its old folder under `public/categories/`.
