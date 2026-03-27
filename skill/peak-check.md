---
name: peak-check
description: Check if Claude Code is currently in peak hours and get usage recommendations
---

# Claude Code Peak Hours Check

Check the current time against Claude Code's peak hours and advise accordingly.

## Peak Hours (Official - Anthropic, March 2026)
- **When:** Weekdays 5:00 AM - 11:00 AM Pacific Time
- **Effect:** 5-hour session limits drain faster during this window
- **Weekly total:** Unchanged — same amount, redistributed

## Instructions

1. Get the current time in Pacific Time
2. Determine if it's currently within peak hours (weekday + 5-11 AM PT)
3. Report the status clearly

## If PEAK hours:

Tell the user:
- Current time (PT + their local)
- How long until off-peak
- **DO:** Use lighter models (/model sonnet, /model haiku), keep chats short, front-load context, do planning/reviews instead
- **AVOID:** Long agentic sessions, parallel agents, bulk operations, starting complex projects

## If OFF-PEAK hours:

Tell the user:
- Current time (PT + their local)
- How long until next peak window
- **DO:** Run heavy agentic work, bulk operations, complex refactors, use Opus freely, parallel agents
- **AVOID:** Nothing — this is the best window, use it fully

## Key Facts
- ~7% of users hit limits they wouldn't have before (Anthropic's estimate)
- Pro tier ($20/mo) most affected
- Long conversations cost exponentially more — each message carries full context
- Cached input tokens don't count toward ITPM limits
- Weekends are always off-peak
