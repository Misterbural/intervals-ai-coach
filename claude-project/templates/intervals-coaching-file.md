# Intervals.icu `Coaching file` — Lightweight Multi-LLM Mirror (Optional)

> **When to use this:** if you connect a second LLM (e.g. **Gemini** or **ChatGPT**) to the [official Intervals.icu MCP Connector](https://www.intervals.icu/connector/) for second opinions, plan critiques, or quick Q&A while keeping your **Claude Project** as the primary coach.
>
> **How it works:** Intervals.icu reads up to 10 notes (6,000 chars each) from the `Coaching file` folder in your Library and instructs every connected assistant to read them. Keep this mirror **minimal (3 short notes)** and **free of raw numbers or week-by-week workout lists**—intervals.icu already holds your thresholds, zones, wellness, and calendar.
>
> **Maintenance:** update only at major milestones (`coach-initial-intake`, `coach-season-revision`, `coach-block-brief`, `coach-block-review`) via Claude's `save_to_coaching_file` tool—never during Sunday weekly reviews or daily adjustments.

---

## Note 1: `1 - Profile & Constraints`

```text
Language: [e.g. Français / English]
Role of this file: concise qualitative context not stored in intervals.icu (read thresholds, zones, wellness, and calendar directly from intervals.icu).

Athlete & Sports
- Sports & priority: [e.g. Primary cycling; optional 1–2 easy runs/week]
- Background: [e.g. 4 years structured training, endurance focus]
- Terrain & setup: [e.g. flat weekdays indoors on smart trainer, hills on weekends outdoors]
- Strength & nutrition habits: [e.g. home bodyweight/dumbbells; simple quick meals]

Constraints & Health
- Typical schedule pattern: [e.g. indoor weekdays, long session on Sunday; periodic on-call/travel weeks]
- Injury history / sensitive areas: [e.g. left knee / Achilles — stop on localized pain]
- Medical / physio restrictions: [none / specify active clearance limits]
- Habits to watch: [e.g. tendency to push easy days too hard or stack volume when feeling fresh]
```

---

## Note 2: `2 - Season & Active Block`

```text
Season Goals
- A-Race: [event, date, demands — or "General endurance development, no fixed race"]
- B/C-Races: [list or none]
- Process goals: [e.g. >= 85% compliance, consistent strength work, planned post-race transition]

Active Block (Intent Only — Read Calendar for Exact Workouts)
- Block & phase: [e.g. Block 2 — Base / Build, 3:1 load:recovery]
- Primary objective: [e.g. build aerobic durability and threshold repeatability]
- Key guardrails for this block:
  - Max hard days/week (all sports combined): [e.g. 2]
  - Known constraints in this block: [e.g. travel week on W3 = recovery week]
  - Primary limiter to watch: [e.g. cardiac drift > 5% on rides > 2.5 h]
- Recent lessons carried over: [2–3 short bullets from last block review]
```

---

## Note 3: `3 - Second Opinion & Guardrails`

```text
Role Scoping (IMPORTANT)
- If you are NOT the primary coach inside my Claude Project, you are acting as a second-opinion reviewer and Q&A advisor: analyze data, challenge assumptions candidly, and answer questions—do NOT create, edit, or delete calendar events, settings, workouts, or notes unless I explicitly ask you to write in the conversation.
- Inside my Claude Project, the Project Library files take precedence over this Coaching file if anything conflicts.

Core Coaching Guardrails
- Priority order: medical/pain > validated block plan > thresholds > progression signals.
- "Can vs should": feeling fresh never overrides a recovery week or adds extra intensity.
- Hard days hard, easy days easy; never schedule two hard days back-to-back unless intentionally planned.
- Never recalculate or override intervals.icu's own figures (CTL, ATL, TSB, eFTP, curves).
- Style: verdict first, concise, candid—push back clearly if load, intensity, or recovery looks risky.
```
