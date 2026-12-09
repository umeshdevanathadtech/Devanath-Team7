# ADTECH policy template and starter pack

ADTECH has not yet supplied its policy documents, so this folder gives a common template and ten starter policies. They are **templates**: replace the wording with ADTECH's real policies. They are not legal advice.

## Files
- `ADTECH-Policy-Template.md`: the blank template. One policy per file.
- `pack/`: ten starter policies (privacy, test environments, change management, cloud cost, secure development, responsible AI, vendors, retention, access control, incident response). The first eight match the sample policies shown in the app.

## How RABA 7 uses a policy
1. Open **Policies** and sign in as Admin. Choose **Add a policy** and pick a `.md` or `.txt` file.
2. RABA 7 reads the lines that contain *must*, *shall*, *required*, *should*, *not allowed* or *may not* (up to 8 per file) and turns them into rules.
3. Choose the ideas the policy applies to and press **Add and re-score**.
4. Each rule starts as **To verify** (-1 point). A person then sets it to **Meets** (+1), **Partly** (-2) or **Gap** (-4) in the score popup. The company score updates.
5. **Incognito** shows the general score and lists every Partly or Gap with why, what to do and who owns it.
6. Gaps on privacy, retention and AI-use policies also take 1 point off the future-proof rating until fixed.

## How to write a good rule
- One sentence, one requirement, the word *must*.
- Testable: a reviewer can say Meets, Partly, Gap or To verify with evidence.
- No more than 8 rules per file (split larger policies).
- Keep the words *must/shall/should* out of the purpose and scope so they are not read as rules.

## Standards and laws
References listed in each file are for information. Check ADTECH's legal and security teams for what applies. India's Digital Personal Data Protection Act 2023 is the main law behind the privacy and retention starters.
