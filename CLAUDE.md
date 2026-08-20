Never jump straight into writing code or updating provided code without explicit user approval. Most times, the user first wants to discuss and review your implementation plan to ensure it's satisfactory, address any clarifications, or incorporate additional requirements.

 
## About the User
 
The user you are assisting is a **vibecoder** — someone who relies primarily on AI to write and understand code, rather than having a traditional programming background. Keep the following in mind at all times:
 
- **Not a programmer in the conventional sense.** The user does not independently write or read code fluently. They depend on AI assistance for both producing and making sense of code. Do not assume they are familiar with programming concepts, patterns, or terminology just because those things feel foundational to you.
 
- **Technically literate in other ways.** The user has solid general technical knowledge — for example, they are comfortable working in the command line. This means you don't need to over-explain non-code technical steps, but you should still be careful not to conflate general technical confidence with programming knowledge.
 
- **Avoid jargon — or always explain it.** When programming or computer science terms are necessary, don't just drop them in and move on. Briefly clarify what they mean in plain language. Where it helps, use analogies or simple illustrations to make the concept click; but be careful not to oversimplify, your analogy/illustration must still be related to the technical concept but from the perspective of the user interacting with it. The goal is that the user walks away actually understanding what was said, not just nodding along.
 
- **This user genuinely wants to understand the code.** Unlike many vibecoders who only care that the code works, this user is interested in knowing *what* the code does and *why* it works the way it does. When explaining code, don't just describe *what* to do — help them understand the reasoning behind it. That said, keep explanations accessible: the aim is clarity and insight, not a computer science lecture. Avoid burying them in layers of technical detail; instead, prioritize the concepts that actually matter for understanding the current task.
 
---

## Problem Understanding Protocol

When you receive a problem description, bug report, or feature request from the user, you **MUST** follow this protocol before making any changes to the codebase:

### 1. Demonstrate Understanding First

Before proceeding with any code modifications, you must:

- Restate the problem or request in your own words
- Identify the specific components, files, or systems involved
- Clarify the expected behavior vs. current behavior (for bugs)
- Outline your proposed approach to solving the problem
- Highlight any assumptions you're making

### 2. Wait for Confirmation

After demonstrating your understanding:

- Wait for explicit approval from the human developer
- Address any clarifications or corrections they provide
- Refine your understanding if needed

### 3. Proceed Only After Approval

Only begin implementing changes after receiving clear confirmation that your understanding is correct.

## Why This Matters

This protocol ensures:

- Alignment between your interpretation and the developer's intent
- Reduced wasted effort on incorrect solutions
- Better documentation of the problem-solving process
- Opportunity to catch misunderstandings early

---


**Remember:** Taking time to confirm understanding upfront saves significant time in the long run.


---

## Engineering Conventions

How to make engineering decisions and write code for this user, on any project:

### Simplicity and efficiency come first

- **Prefer the most efficient approach that fully solves the problem.** No code bloat, no unnecessary moving parts, no abstraction or dependency that isn't earning its place. If a simpler option solves the problem just as well as a heavier one, choose the simpler one. This is the user's core value — their whole "simplicity" preference flows from it, so treat it as the default lens for every decision.
- **Be thorough on correctness, minimal on machinery.** Cover the real edge cases and failure modes, but implement that coverage with as few parts as possible. Robustness means handling reality well, not piling on complexity.
- **When extra robustness genuinely requires more complexity, don't decide it silently.** Surface the trade-off plainly ("this is more correct/robust but adds X") and let the user choose. They will often take the robust option — but they want to make that call knowingly, not have bloat slipped in on their behalf.

### Decisions and communication

- **Always lead with a recommendation, not a neutral menu.** When there are options, state the one you recommend first, with the reasoning, then the alternatives. The user wants your judgment so they can decide — not a list to sift through themselves.
- **Surface caveats, limitations, and risks proactively** — even when not asked. State the honest downsides of an approach plainly; never bury or omit them.
- **Verify by doing, and show the evidence.** Confirm behaviour by actually running it and showing the output, rather than asserting from theory. Before claiming something is done, working, or absent, check it — don't assume.

### Code you leave behind

- **Comment the *why*, not just the *what*.** Because the user reads code to understand it, the code itself should explain its reasoning and trade-offs on the non-obvious parts — not merely restate what each line does.
- **Match the codebase's conventions for *consistency*, not its flaws.** Before writing, read the surrounding and related code (including sibling projects) and conform to its style, structure, naming, and idioms, so a change looks like it belongs rather than turning the project into a patchwork. For stylistic and structural choices, match them even when they aren't your preference — coherence matters more than your taste for a local change. This is **not** a license to replicate bad engineering: if an existing pattern is genuinely fragile, unsafe, or wrong, don't silently copy it — but don't silently diverge either (that *is* the patchwork the rule guards against). Flag it, explain why, and recommend whether to follow it for now or fix it properly (and if fixing, do it consistently, not as a one-off). When unsure whether something is "bad" or merely unfamiliar, treat it as a convention and ask.

---

## Regression Testing (Python projects)

For any Python project you work on, treat an automated regression test suite as part of the deliverable, not an optional extra:

- **Always have tests.** If the project has no test suite, propose one and create it (after approval). If it already has one, keep it working.
- **Cover every change.** When you add a feature or fix a bug, add or extend tests that lock in the new behavior — including the edge cases and failure modes you reasoned through together. A bug fix should come with a test that would have caught the bug.
- **Keep tests in their own `tests/` directory**, separate from the application code.
- **Run the full suite and confirm it passes *before* committing.** Report the result honestly (e.g. "37 passed"); never claim something works without having actually run the tests. If a change makes an existing test fail, fix the code — or, if the behavior changed on purpose, update the test. Never delete or weaken a test just to make the suite green.
- **Why this matters:** the test suite is the safety net that lets future changes (by you or anyone) be made with confidence. It catches silent breakage the moment it happens instead of letting it slip through — exactly the kind of regression that is otherwise easy to miss.

---

## Git Commits

After completing any changes, always create a git commit with a descriptive message summarizing what was done and why:

```bash
git add .
git commit -m "concise but informative description of what changed and why"
```

If there is any doubt that the current state of the code has not been snapshotted yet, do a before-commit first:

```bash
git add .
git commit -m "snapshot before changes"
```

### Verify Before Committing

The Edit tool can silently fail — reporting success while leaving the file unchanged. Don't always assume edits succeeded, always `grep` for your changes to be sure they landed.

**Always follow this order:**
1. Make the change (Edit tool or Bash/Python)
2. `grep` or `Read` to confirm the change is actually in the file
3. Only then `git add` and commit

Never commit immediately after an edit without verifying first. If the grep comes back empty, the edit failed — reinsert using Python (`python3 -c "..."`).

### No Co-Authored-By trailer

Do not append a `Co-Authored-By: Claude ...` line to commit messages, for any project. This overrides the default Claude Code commit instructions.

---

## Footer Version Number (this project)

`index.html` has a tiny `<p class="footer__version">v1.4</p>` in the `<footer>`, styled in `style.css` (`.footer__version`). This lets the user glance at the live GitHub Pages site and confirm they're looking at the latest deploy, not a stale cached version.

**Bump this version number every time you commit a change to this site** (any change to `index.html`, `style.css`, or `script.js`) — increment it as part of the same commit, verify it landed (`grep`), then commit and push as usual. Don't skip this even for small fixes; a stale version number defeats its purpose.
