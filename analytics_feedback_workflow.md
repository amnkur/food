# YouTube Shorts Analytics Feedback Loop Workflow

Use this workflow to ingest post-upload performance metrics from your published YouTube Shorts, evaluate retention and swipe-away dynamics, generate optimization guidelines for future episodes, and update the matrix variables state ledger.

## Required Inputs

1. The current contents of `food_series_config.json`.
2. Performance metrics for the analyzed episode:
   *   **Episode Index & Title**
   *   **Combination Code Used** (e.g., `8+D+Y+S2+C1`)
   *   **Views & Subscriptions Gained**
   *   **View vs. Swipe-away rate** (Percentage of viewers who chose to watch vs swiped away)
   *   **Average View Duration (AVD)** (Percentage and absolute seconds)
   *   **Retention Graph Drop-offs** (Specific timestamps and visual actions during drop-off)
   *   **Comment Sentiment & Engagement Hooks** (What viewers responded to, answers to comment triggers)

---

## Analysis & Quality Gates

### 1. Hook Gate (0-4 seconds)
*   **Target:** View Rate (Stayed to Watch) $\ge$ 70% (Swipe-away rate $\le$ 30%).
*   **Evaluation:**
    *   If Swipe-away is $\le$ 30%: The Hook-Ahead flash + harvesting hook succeeded. Retain this hook template/style for future episodes in this series.
    *   If Swipe-away is $> 30\%$: The hook failed to stop the scroll. Check the frame-1 overlay readability, character action, and Hybrid Style visual contrast.
*   **Action:** If a combination of a specific **Story Template** or **Hook Type** fails this gate in two episodes, update its status to `"under_review"` or `"archived"` in the config state.

### 2. Retention Spine Gate (3s to end)
*   **Target:** Average View Duration (AVD) $\ge$ 70%.
*   **Evaluation:** Map the retention drop-offs to the 5-Beat story spine:
    *   **Drop-off at 0-4s:** Sourcing hook pacing was too slow. Recommend speeding up harvesting cuts to under 0.8s.
    *   **Drop-off at 4-12s:** The transition to the kitchen felt like a scenic drag. Instruct future scripts to merge the transition and early prep into the same cuts.
    *   **Drop-off at 12-25s (Obstacle/Pattern Interrupt):** The mid-video obstacle was weak, or the 18-22s comment overlay was too invasive. Recommend smaller text overlays or higher-impact interrupts (e.g., spice spill, sudden thunder).
    *   **Drop-off at 25-45s (Cooking Climax):** Pacing lacked visual contrast or the ASMR sounds weren't satisfying. Recommend louder sizzling, color-change transformations, or steam reveals.
    *   **Drop-off at Plating/Serving:** The loop-back device was too abrupt, or the video felt "finished" too early, triggering a swipe-away. Adjust the Action-Loop in future episodes.

### 3. Engagement & Comment Gate
*   **Evaluation:** Analyze comments. If comment volume is low, the ending visual comment trigger (e.g., "Ghee vs No Ghee") or the mid-video choice overlay failed to provoke a response.
*   **Action:** Flag the comment trigger and recommend more polarizing or nostalgia-driven visual choices for the next script.

---

## State Update Rules

1. Parse the input analytics report.
2. In the `post_upload_analytics` array of `food_series_config.json`, append a new object structured as follows:
   ```json
   {
     "timestamp": "[Current ISO Timestamp]",
     "episode_index": [Episode Index],
     "combination_used": "[Combination Code]",
     "views": [Views Count],
     "subscriptions": [Subs Count],
     "viewed_vs_swiped_away_percent": [Watch Rate %],
     "average_view_duration_percent": [AVD %],
     "average_view_duration_seconds": [AVD Seconds],
     "major_dropoffs": ["[Timestamp] - [Action description]"],
     "comment_sentiment": "[Positive/Neutral/Negative]",
     "engagement_trigger_replies": "[High/Medium/Low response to comment triggers]"
   }
   ```
3. Evaluate if any matrix variable (Dish, Weather, Utensil, Story Template, Character) has contributed to a failed Hook Gate or Retention Spine Gate in at least **two** episodes:
   *   If yes, change its status in `matrix_variables` from `"available"` or `"active"` to `"archived"` (for consistently poor performance) or `"under_review"` (for inconsistent performance).
4. Save the updated configuration.

---

## Required Output Structure

Your output response must contain exactly two execution blocks. Do not add introductory or conversational text outside these modules.

### BLOCK 1: ANALYTICS PERFORMANCE & OPTIMIZATION REPORT
*   **Episode Performance Summary:** [Short recap of views, watch rate, and AVD against channel benchmarks]
*   **Hook Gate Evaluation:** [Detailed analysis of the 0-4s segment, swipe-away rate, and frame-1 effectiveness]
*   **Retention Spine Diagnostics:** [Beat-by-beat drop-off analysis. Identify exactly where viewers left and why]
*   **Foley & ASMR Feedback:** [Audience response to scene-locked sounds and the minimal Hindi VO if used]
*   **Engagement Audit:** [Comment count, responses to visual overlays, and how to improve the next comment trigger]
*   **Actionable Script Adjustments:** [Concrete instructions for the next script generator run (e.g., "shift pattern-interrupt to 11s", "increase cut density in cooking")]
*   **Matrix Variable Status Changes:** [List any dishes, templates, or characters whose statuses are being changed, and why]

### BLOCK 2: UPDATED CONFIGURATION STATE
```json
[Generate the entire, updated JSON block here reflecting the appended analytics payload under "post_upload_analytics", and any status adjustments in the "matrix_variables" arrays. It must be valid JSON ready to overwrite food_series_config.json.]
```
