# Instructions

How to run, use and maintain RABA 7 (Page 1 and Page 2).

## Run it
- Double-click `raba7-page1.html` (Page 1) or `executive-dashboard.html` (Page 2). Both are single files that work offline.
- Or serve the folder: `python3 -m http.server 8140`, then open `http://localhost:8140/raba7-page1.html`.

## Use it
1. Choose your account: **Admin: Vikramaditya Nair** or **User: Ananya Sharma**.
2. On Page 1, scan the six active ideas. Filter by topic. Switch on **Rank Top 3 Ideas** to see #1 to #3.
3. Click **Open Idea →** on IDEA-FUSION-01, IDEA-004 or IDEA-007. Read the pre-flight prompt, click **Start Evaluation →**.
4. On Page 2 work through the four steps with **Next Step**.
5. As Admin, push the idea to a project manager, approve it, and send the Teams kickoff.

## Who can do what
| Action | Admin | User |
|---|---|---|
| Read everything, open ideas | Yes | Yes |
| Edit, switch, add improvisations | Yes | Yes |
| Confirm pod members, change the pod | Yes | Yes |
| Push idea to a project manager | Yes | No |
| Approve, Needs Revision, Park | Yes | No |
| Send the Teams kickoff | Yes | Yes, after approval |

## Reset the demo
Clear the site data for the page (browser settings), or run `localStorage.clear()` in the console. Keys used: `raba7.exec`, `raba7.role`.

## Change it
Edit sources in `archive/src-v7/`, rebuild with `docs/BUILD.md`, test, then update the README change log and push.

## House rules
- Only the eight InnovateX ideas. No placeholder text.
- Grey ink, one orange accent, no pure black. No sparklines or dot-matrix numerals.
- AI drafts, a person decides. Nothing is sent without a click.
- Pushes go to a named project manager, never a vendor.
- Microsoft Teams is the only meeting and chat channel.
