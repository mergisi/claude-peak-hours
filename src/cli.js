#!/usr/bin/env node

const { getStatus } = require('./peak.js');

const BOLD = '\x1b[1m';
const DIM = '\x1b[2m';
const RESET = '\x1b[0m';
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const CYAN = '\x1b[36m';
const WHITE = '\x1b[37m';
const BG_RED = '\x1b[41m';
const BG_GREEN = '\x1b[42m';

function formatDuration(hours, minutes) {
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

function render() {
  const s = getStatus();
  const duration = formatDuration(s.timeUntilChange.hours, s.timeUntilChange.minutes);

  console.log('');

  if (s.isPeak) {
    console.log(`  ${BG_RED}${WHITE}${BOLD}  PEAK HOURS  ${RESET}  ${RED}Session limits drain faster right now${RESET}`);
  } else {
    console.log(`  ${BG_GREEN}${WHITE}${BOLD}  OFF-PEAK  ${RESET}  ${GREEN}Normal rate — full speed ahead${RESET}`);
  }

  console.log('');
  console.log(`  ${DIM}Pacific Time${RESET}   ${BOLD}${s.pacificTime}${RESET}  ${DIM}${s.pacificDate}${RESET}`);
  console.log(`  ${DIM}Your Time${RESET}      ${BOLD}${s.localTime}${RESET}  ${DIM}${s.localTimezone}${RESET}`);
  console.log(`  ${DIM}Peak Window${RESET}    ${BOLD}5:00 AM — 11:00 AM PT${RESET}  ${DIM}weekdays only${RESET}`);
  console.log('');

  if (s.isPeak) {
    console.log(`  ${YELLOW}${BOLD}${duration}${RESET}${YELLOW} until off-peak${RESET}`);
  } else {
    console.log(`  ${CYAN}${BOLD}${duration}${RESET}${CYAN} until next peak window${RESET}`);
  }

  console.log('');
  console.log(`  ${BOLD}${s.isPeak ? RED : GREEN}${s.recommendations.summary}${RESET}`);
  console.log('');

  console.log(`  ${GREEN}${BOLD}DO:${RESET}`);
  s.recommendations.do.forEach(r => {
    console.log(`  ${GREEN}  +${RESET} ${r}`);
  });

  console.log('');
  console.log(`  ${RED}${BOLD}AVOID:${RESET}`);
  s.recommendations.avoid.forEach(r => {
    console.log(`  ${RED}  -${RESET} ${r}`);
  });

  console.log('');
  console.log(`  ${DIM}Source: Anthropic official announcement, March 2026${RESET}`);
  console.log(`  ${DIM}GitHub: github.com/mergisi/claude-peak-hours${RESET}`);
  console.log('');
}

// Handle --json flag
if (process.argv.includes('--json')) {
  const s = getStatus();
  console.log(JSON.stringify(s, null, 2));
} else {
  render();
}
