---
name: publish-post
description: Turn a finished document into a Blog or Article post (or update an existing post) and publish it to jinchen0316.github.io. Use when the user gives a Google Docs link, a Word/Markdown file or pasted text and wants it on the site, or says things like「發佈這篇」「幫我放上部落格」「放到 article」「文件有更新，更新文章」「push 上去」.
---

# Publish a post

The site has two sections for different kinds of writing: `content/blog/` and
`content/article/`. Below, `<section>` is `blog` or `article`.

Asking to publish a document is the go-ahead to push it live; do not ask again.
Stop and ask only if it is unclear which post to update, the user has not said
which section a new post belongs in (never guess), the document looks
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

   Tables: the connector gives an empty header row and puts the real one below it
   with literal `**`. Make the real one the header, without the `**`, and
   left-align columns of text.

   ```yaml
   ---
   date: '<today>T00:00:00+08:00'
   draft: false
   title: '<document title>'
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

Hugo does not delete old output. When a post is removed or renamed, also delete
its old folder under `public/<section>/` before publishing.
