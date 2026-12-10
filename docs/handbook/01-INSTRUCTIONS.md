# Instructions

How to run, use and maintain RABA 7 (Page 1 and Page 2).

## Run it
- Double-click `index.html` (Page 1) or `executive-dashboard.html` (Page 2). Both are single files that work offline.
- Or serve the folder: `python3 -m http.server 8140`, then open `http://localhost:8140/index.html`.

## How projects work (the rule)
Every project has **two views**, and they are linked:
- **Chat** is where work starts. A **new project opens in Chat first**. In the chat you start ideas from scratch, explore the eight InnovateX ideas, ask questions and attach files.
- **Dashboard** is built from the chats. Each idea you add to the project in a chat appears on that project's dashboard (counts, topics, merged ideas, ranking). A new project's dashboard is empty until its first idea is added, and it says so.
- **InnovateX 2026** is the sample project and already has its dashboard filled in.
- In the sidebar (Projects tab) each project shows **Dashboard** and **Chat**, with its chats listed under Chat. Inside a chat, **Open dashboard** jumps to the dashboard; on an empty dashboard, **Open chat** jumps back.

- **Paste data:** in any chat, paste several ideas (or click **Try the sample data**). RABA 7 checks each one and offers **Create a new project with these N**. That project opens on a dashboard built from them. See `knowledge/sample-data.md`.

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
