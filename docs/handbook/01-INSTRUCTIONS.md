# Instructions

How to run, use and maintain RABA 7 (Page 1 and Page 2).

## Run it
- Double-click `index.html` (Page 1) or `executive-dashboard.html` (Page 2). Both are single files that work offline.
- Or serve the folder: `python3 -m http.server 8140`, then open `http://localhost:8140/index.html`.

## How projects work (the rule)
**One project works on one idea, and nothing else.**
1. **Describe it.** A new project opens in Chat. Say the idea in a sentence or two. Everything you type in this chat is about this one idea. Other ideas, scoring questions and off-topic requests are turned back to it with one line.
2. **Make it solid.** RABA 7 asks short questions (about 3 to 7, fewer if your text already answers some): who has the problem, what goes wrong, what the solution does, which systems or data it touches, whether it handles personal or production data, how success is measured, how big it is and who owns it. Pick a suggested answer or type your own. The dashboard shows the idea as "Being shaped" with no score.
3. **Lock it.** When the brief reads solid and stable, click **Lock this version and check it**. You can keep refining first; each change makes a new version.
4. **Compare and score.** Only after the lock, RABA 7 compares the idea with the existing ideas (InnovateX 2026 and other checked projects), gives a suggestion (merge, related, some overlap, or stands alone), runs the policy, privacy, reuse and human-escalation checks, and gives a quick score. Refining later returns it to step 3.
- **InnovateX 2026** is the existing-ideas bank. It keeps its dashboard and chat, and is what new ideas are compared against.
- **Several ideas pasted at once** (or "Try the sample data") become one project each. See `knowledge/sample-data.md`.
- In the sidebar each project shows **Dashboard** and **Chat**. **Continue in chat** on the dashboard and **Open dashboard** in the chat link the two.

## Use it
1. Sign in as **Vikram (Admin, Hyderabad)**. It is the only profile.
2. Open the sidebar, choose **Projects**, and pick a project's **Dashboard** or **Chat**, or click **New Project** (it opens in Chat).
3. In a chat, add ideas to the project. Check the dashboard to see them appear.
4. On the dashboard, click **Open Idea →** on IDEA-FUSION-01, IDEA-004 or IDEA-007, read the pre-flight prompt, click **Start Evaluation →**.
5. On Page 2 work through the four steps with **Next Step**. Push the idea to a project manager, approve it, and send the Teams kickoff.
6. Sign out from the account menu at the bottom of the sidebar.

## Reset the demo
Use **Reset demo data** in the Projects tab, or clear the site data for the page in browser settings. Keys used: `raba7.ws.v2` (projects, ideas, chats), `raba7.exec` (Page 2), `raba7.session`.

## Change it
Edit sources in `archive/src-v7/`, rebuild with `docs/BUILD.md`, test, then update the README change log and push.

## House rules
- Only the eight InnovateX ideas. No placeholder text.
- Grey ink, one orange accent, no pure black. No sparklines or dot-matrix numerals.
- AI drafts, a person decides. Nothing is sent without a click.
- Pushes go to a named project manager, never a vendor.
- Microsoft Teams is the only meeting and chat channel.
