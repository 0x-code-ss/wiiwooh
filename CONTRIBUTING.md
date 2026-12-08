# Contributing to wiiwooh 🚀

Thank you for your interest in contributing to **wiiwooh**! Please read this guide carefully before starting, as **PRs not following these rules may not be reviewed or accepted**.

---

## 📌 Before You Start

- Read **README.md**, then **ARCHITECTURE.md** and **SETUP.md**.
- Check **ISSUES.md** and the **Issues** tab. Check each issue's **Needs first** line. Issues labelled `blocked` are not ready yet.
- **Claim an issue** before starting: comment "I'll take this". One assignee per issue. No activity for 5 days releases the claim.
- If something is unclear, **ask the mentors first** (Discord: https://discord.com/invite/SxBATvUPnC).

---

## 🛠️ Steps to Contribute

### 1️⃣ Fork the Repository
- Fork **wiiwooh** to your GitHub account and clone your fork:
  ```bash
  git clone https://github.com/<your-username>/wiiwooh.git
  cd wiiwooh
  ```

### 2️⃣ Create a Branch
```bash
git checkout -b <issue-number>-<short-description>
```
Example: `2-fruit-assets`. Follow the branch name in the issue if one is given.

### 3️⃣ Make Your Changes
- Write clean, readable, documented code.
- Solve **only the issue you claimed** and touch **only the files listed** in it.
- Do not add new dependencies without asking in the issue.
- Test locally before pushing (see SETUP.md).

### 4️⃣ Commit
```bash
git commit -m "Fix: <short description> (#<issue_number>)"
```

### 5️⃣ Open a Pull Request ✅
```bash
git push origin <issue-number>-<short-description>
```
Open a PR from your fork to the **main wiiwooh repository**.

#### 🔴 Mandatory PR Rules
Failure to follow these **WILL result in points not being awarded**, even if the PR is merged.

- ✅ You **must fork** the repo before contributing.
- ✅ No **merge conflicts**.
- ✅ PR title is **clear and relevant**.
- ✅ The **first line of the PR description MUST be**:
  ```
  Issue : #<issue_number>
  ```
  (The `#` is mandatory.)
- ✅ UI, game and design PRs include screenshots or a short recording.
- ✅ Assets and code are your own work or CC0/MIT-compatible, with source and license listed. **No Nintendo or Wii assets, names or logos.**

---

### 🤖 PR Validation Bot
- If your PR description starts correctly you get a **"Valid PR"** comment.
- If not, the bot warns you. Edit the **same PR**. Do **not** close and open a new one unless a mentor asks.

### 🔁 Changes After Review
- Push more commits to the **same PR**. Closing and reopening PRs causes confusion.

### ✅ Merge and Points
- Once a mentor is satisfied, your PR is merged.
- For competitive issues, points go to the first merged PR that meets the acceptance list.
- Points appear on the [Leaderboard](https://events.geekhaven.in/user/leaderboard/Opencode'26) 🎉

---

## 🗓️ Timeline

| Date | What happens |
|---|---|
| 13 Dec 2026 | Event starts, first issues open |
| **16 Jan 2027** | **Feature freeze.** After this: bug fixes, tests and docs only |
| about 27 Jan 2027 | Release and demo |

---

## 📢 Need Help?
- Ask mentors if you are confused. Be respectful and patient during reviews. Reviews usually happen within 48 hours.

Happy contributing to **wiiwooh**! 🕹️
