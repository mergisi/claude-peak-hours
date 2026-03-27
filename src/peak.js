/**
 * Claude Code Peak Hours Engine
 *
 * Peak hours: Weekdays 5:00 AM - 11:00 AM Pacific Time
 * Source: Anthropic official announcement (March 2026)
 */

const PEAK_START_HOUR = 5;  // 5 AM PT
const PEAK_END_HOUR = 11;   // 11 AM PT

function getPacificTime() {
  const now = new Date();
  const pt = new Date(now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
  return {
    hour: pt.getHours(),
    minute: pt.getMinutes(),
    day: pt.getDay(), // 0 = Sunday, 6 = Saturday
    formatted: pt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
    dateFormatted: pt.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
  };
}

function getLocalTime() {
  const now = new Date();
  return {
    formatted: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };
}

function isPeakHours() {
  const pt = getPacificTime();
  const isWeekday = pt.day >= 1 && pt.day <= 5;
  const isInWindow = pt.hour >= PEAK_START_HOUR && pt.hour < PEAK_END_HOUR;
  return isWeekday && isInWindow;
}

function getStatus() {
  const pt = getPacificTime();
  const local = getLocalTime();
  const peak = isPeakHours();
  const isWeekday = pt.day >= 1 && pt.day <= 5;

  let minutesUntilChange;
  let nextEvent;

  if (peak) {
    // Currently peak → calculate minutes until peak ends
    minutesUntilChange = (PEAK_END_HOUR - pt.hour - 1) * 60 + (60 - pt.minute);
    nextEvent = 'off-peak';
  } else if (isWeekday && pt.hour < PEAK_START_HOUR) {
    // Before peak today
    minutesUntilChange = (PEAK_START_HOUR - pt.hour - 1) * 60 + (60 - pt.minute);
    nextEvent = 'peak';
  } else if (isWeekday && pt.hour >= PEAK_END_HOUR) {
    // After peak today → next peak is tomorrow (or Monday)
    const hoursUntilMidnight = 24 - pt.hour;
    if (pt.day === 5) {
      // Friday after peak → next peak Monday
      minutesUntilChange = (hoursUntilMidnight + 48 + PEAK_START_HOUR) * 60 - pt.minute;
    } else {
      minutesUntilChange = (hoursUntilMidnight + PEAK_START_HOUR) * 60 - pt.minute;
    }
    nextEvent = 'peak';
  } else {
    // Weekend → next peak is Monday
    const daysUntilMonday = pt.day === 0 ? 1 : (8 - pt.day);
    const hoursUntilMidnight = 24 - pt.hour;
    minutesUntilChange = ((daysUntilMonday - 1) * 24 + hoursUntilMidnight + PEAK_START_HOUR) * 60 - pt.minute;
    nextEvent = 'peak';
  }

  const hoursLeft = Math.floor(minutesUntilChange / 60);
  const minsLeft = minutesUntilChange % 60;

  return {
    isPeak: peak,
    pacificTime: pt.formatted,
    pacificDate: pt.dateFormatted,
    localTime: local.formatted,
    localTimezone: local.timezone,
    nextEvent,
    timeUntilChange: { hours: hoursLeft, minutes: minsLeft },
    recommendations: getRecommendations(peak)
  };
}

function getRecommendations(isPeak) {
  if (isPeak) {
    return {
      summary: 'Peak hours active. Your session limits drain faster right now.',
      do: [
        'Use /model sonnet or /model haiku for lighter tasks',
        'Keep conversations short — start fresh chats per topic',
        'Front-load full context in your first message',
        'Do code reviews, planning, and reading instead',
        'Queue heavy agentic work for after peak'
      ],
      avoid: [
        'Long multi-turn agentic sessions',
        'Running multiple parallel agents',
        'Bulk operations (batch blogs, mass refactors)',
        'Starting new complex projects'
      ]
    };
  }

  return {
    summary: 'Off-peak. Full speed ahead — your limits drain at normal rate.',
    do: [
      'Run heavy agentic workflows now',
      'Do bulk operations and batch jobs',
      'Start complex multi-file refactors',
      'Use Opus for deep reasoning tasks',
      'Run parallel agents freely'
    ],
    avoid: [
      'Nothing — this is your best window. Use it.'
    ]
  };
}

module.exports = { getStatus, isPeakHours, getPacificTime, getLocalTime };
