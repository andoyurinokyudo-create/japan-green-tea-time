#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = process.cwd();
const errors = [];
const report = [];
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const parse = (file) => ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

function findVariable(source, name) {
  let found = null;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name) found = node.initializer;
    if (!found) ts.forEachChild(node, visit);
  }
  visit(source);
  return found;
}
function unwrap(node) {
  while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node))) {
    node = node.expression;
  }
  return node;
}
function properties(node) {
  node = unwrap(node);
  return node && ts.isObjectLiteralExpression(node) ? node.properties.filter(ts.isPropertyAssignment) : [];
}
function prop(node, name) {
  return properties(node).find(item => {
    const key = item.name;
    return (ts.isIdentifier(key) || ts.isStringLiteral(key) || ts.isNumericLiteral(key)) && key.text === String(name);
  })?.initializer;
}
function string(node) {
  node = unwrap(node);
  return node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : '';
}
function array(node) {
  node = unwrap(node);
  return node && ts.isArrayLiteralExpression(node) ? node.elements : [];
}
function fail(message) { errors.push(message); }

const siteSource = parse('data/site.ts');
const siteData = findVariable(siteSource, 'siteData');
const themes = array(prop(siteData, 'themes'));
if (themes.length !== 28) fail('siteData must contain exactly 28 themes; found ' + themes.length);
themes.forEach((theme, index) => {
  const day = Number(prop(theme, 'day')?.text);
  if (day !== index + 1) fail('Theme index ' + (index + 1) + ' must have day ' + (index + 1) + '; found ' + day);
});
report.push('28 ordered theme records');

const lessonSource = parse('data/interactive-lessons.ts');
const lessonMap = findVariable(lessonSource, 'interactiveLessons');
const lessons = properties(lessonMap);
const days = lessons.map(item => Number(item.name.text)).sort((a, b) => a - b);
const expectedDays = Array.from({ length: 27 }, (_, index) => index + 2);
if (JSON.stringify(days) !== JSON.stringify(expectedDays)) fail('Interactive lessons must contain each day from 2 to 28 exactly once.');
let questionTotal = 0;
for (const entry of lessons) {
  const day = Number(entry.name.text);
  const lesson = entry.initializer;
  for (const field of ['outcome','story','culture','niche','writing','speaking','listening','extension']) {
    if (!string(prop(lesson, field)).trim()) fail('Day ' + day + ' is missing ' + field + '.');
  }
  const vocabulary = array(prop(lesson, 'vocabulary'));
  if (!vocabulary.length) fail('Day ' + day + ' has no vocabulary.');
  vocabulary.forEach((word, index) => {
    for (const field of ['jp','reading','romaji','meaning']) {
      if (!string(prop(word, field)).trim()) fail('Day ' + day + ' vocabulary item ' + (index + 1) + ' is missing ' + field + '.');
    }
  });
  const grammar = prop(lesson, 'grammar');
  for (const field of ['pattern','explanation','example','translation']) {
    if (!string(prop(grammar, field)).trim()) fail('Day ' + day + ' grammar is missing ' + field + '.');
  }
  const roleplay = prop(lesson, 'roleplay');
  if (!string(prop(roleplay, 'situation')).trim() || array(prop(roleplay, 'lines')).length < 2) fail('Day ' + day + ' needs a roleplay situation and at least two dialogue lines.');
  const questions = prop(lesson, 'questions');
  for (const level of ['beginner','intermediate','advanced']) {
    const items = array(prop(questions, level));
    if (items.length !== 3) fail('Day ' + day + ' ' + level + ' must have exactly 3 quiz questions; found ' + items.length + '.');
    questionTotal += items.length;
    items.forEach((item, index) => {
      if (!ts.isCallExpression(item) || !ts.isIdentifier(item.expression) || item.expression.text !== 'q') {
        fail('Day ' + day + ' ' + level + ' question ' + (index + 1) + ' must use the q() helper.');
        return;
      }
      const args = item.arguments;
      const choices = array(args[1]);
      const answer = Number(args[2]?.text);
      if (!string(args[0]).trim()) fail('Day ' + day + ' ' + level + ' question ' + (index + 1) + ' has no prompt.');
      if (choices.length !== 3) fail('Day ' + day + ' ' + level + ' question ' + (index + 1) + ' must have exactly three choices to match the database grading contract; found ' + choices.length + '.');
      if (!Number.isInteger(answer) || answer < 0 || answer >= choices.length) fail('Day ' + day + ' ' + level + ' question ' + (index + 1) + ' has an invalid answer index.');
      if (!string(args[3]).trim()) fail('Day ' + day + ' ' + level + ' question ' + (index + 1) + ' has no explanation.');
    });
  }
  const media = array(prop(lesson, 'media'));
  if (!media.length) fail('Day ' + day + ' has no linked media.');
  media.forEach((item, index) => {
    const url = string(prop(item, 'url'));
    if (!string(prop(item, 'label')).trim()) fail('Day ' + day + ' media item ' + (index + 1) + ' has no label.');
    try {
      const parsed = new URL(url);
      if (!['https:','http:'].includes(parsed.protocol)) fail('Day ' + day + ' media item ' + (index + 1) + ' must use HTTP(S).');
    } catch { fail('Day ' + day + ' media item ' + (index + 1) + ' has an invalid URL.'); }
  });
}
if (questionTotal !== 243) fail('Days 2–28 must contain 243 questions; found ' + questionTotal + '.');
report.push('27 interactive lessons · ' + questionTotal + ' questions · 3 levels each');

const dayOneSource = parse('app/learn/1/DayOneLesson.tsx');
const dayOneQuizzes = findVariable(dayOneSource, 'quizzes');
let dayOneTotal = 0;
for (const level of ['beginner','intermediate','advanced']) {
  const items = array(prop(dayOneQuizzes, level));
  if (items.length !== 3) fail('Day 1 ' + level + ' must have exactly 3 quiz questions; found ' + items.length + '.');
  dayOneTotal += items.length;
  items.forEach((item, index) => {
    if (!string(prop(item, 'q')).trim() || array(prop(item, 'choices')).length !== 3 || !string(prop(item, 'why')).trim()) {
      fail('Day 1 ' + level + ' question ' + (index + 1) + ' needs a prompt, exactly three choices and an explanation.');
    }
  });
}
if (dayOneTotal !== 9) fail('Day 1 must contain 9 quiz questions; found ' + dayOneTotal + '.');
report.push('Day 1 · ' + dayOneTotal + ' questions');

// Keep Day 1's SQL grading key aligned with the server-side TypeScript fallback.
// The Day 1 quiz source stores the questions separately from its answer key.
const dayOneActionSource = parse('app/actions/lesson-activities.ts');
const dayOneAnswerKeys = findVariable(dayOneActionSource, 'dayOneAnswerKeys');
const dayOneSql = read('supabase/migrations/202612140004_jgt_server_authoritative_quiz.sql');
const dayOneSqlKeys = new Map();
for (const match of dayOneSql.matchAll(/when '(beginner|intermediate|advanced)' then array\[([0-2, ]+)\]/g)) {
  dayOneSqlKeys.set(match[1], match[2].split(',').map(value => Number(value.trim())));
}
for (const level of ['beginner','intermediate','advanced']) {
  const expected = array(prop(dayOneAnswerKeys, level)).map(value => Number(value.text));
  const actual = dayOneSqlKeys.get(level);
  if (!actual || JSON.stringify(actual) !== JSON.stringify(expected)) {
    fail('Day 1 database answer key mismatch for ' + level + '.');
  }
}
if (dayOneSqlKeys.size !== 3) fail('Day 1 SQL must contain exactly three level-specific answer keys; found ' + dayOneSqlKeys.size + '.');
report.push('3 Day 1 database answer keys match the server action');

report.push('Total assessed questions: ' + (questionTotal + dayOneTotal));

// Keep the database grading answer keys identical to the lesson source.
// This prevents account-saved quiz scores from drifting from server-rendered feedback.
const gradingSql = read('supabase/migrations/202612150001_jgt_theme_quiz_grading.sql');
const sqlKeys = new Map();
for (const match of gradingSql.matchAll(/when '(\d+):(beginner|intermediate|advanced)' then array\[([0-2, ]+)\]/g)) {
  sqlKeys.set(match[1] + ':' + match[2], match[3].split(',').map(value => Number(value.trim())));
}
if (sqlKeys.size !== 81) fail('Theme quiz SQL must contain exactly 81 level-specific answer keys; found ' + sqlKeys.size + '.');
for (const entry of lessons) {
  const day = Number(entry.name.text);
  const questions = prop(entry.initializer, 'questions');
  for (const level of ['beginner','intermediate','advanced']) {
    const expected = array(prop(questions, level)).map(item => {
      const prompt = string(item.arguments[0]);
      const choices = array(item.arguments[1]);
      const original = Number(item.arguments[2]?.text);
      let hash = 5381;
      for (let index = 0; index < prompt.length; index++) hash = ((hash * 33) ^ prompt.charCodeAt(index)) >>> 0;
      const offset = hash % choices.length;
      return (original - offset + choices.length) % choices.length;
    });
    const actual = sqlKeys.get(day + ':' + level);
    if (!actual || JSON.stringify(actual) !== JSON.stringify(expected)) {
      fail('Database answer key mismatch for Day ' + day + ' ' + level + '.');
    }
  }
}
report.push('81 database quiz answer keys match the lesson source');
const answerPositionCounts = [0,0,0];
for (const entry of lessons) {
  const questions = prop(entry.initializer, 'questions');
  for (const level of ['beginner','intermediate','advanced']) {
    for (const item of array(prop(questions, level))) {
      const prompt = string(item.arguments[0]);
      const choices = array(item.arguments[1]);
      let hash = 5381;
      for (let index = 0; index < prompt.length; index++) hash = ((hash * 33) ^ prompt.charCodeAt(index)) >>> 0;
      const offset = hash % choices.length;
      answerPositionCounts[(Number(item.arguments[2]?.text) - offset + choices.length) % choices.length]++;
    }
  }
}
if (answerPositionCounts.some(count => count < 50)) fail('Correct answer positions must be distributed across all three options; found ' + answerPositionCounts.join('/'));
report.push('Correct answer positions are distributed: ' + answerPositionCounts.join(' / '));


// Guard the premium boundary, account ownership and trial-expiry contracts.
const accessSource = read('lib/jgt/access.ts');
for (const fragment of ["membership_status==='active'", ".is('revoked_at',null)", ".lte('starts_at',now)", ".gt('ends_at',now)"]) {
  if (!accessSource.includes(fragment)) fail('JGT access helper is missing required membership/entitlement check: ' + fragment);
}
const themePageSource = read('app/learn/[day]/page.tsx');
if (!themePageSource.includes('if(!access.allowed)')) fail('Days 2–28 must enforce server-side learning entitlement before rendering.');
if (!themePageSource.includes("map(({answer,...question})=>question)")) fail('Days 2–28 must strip answer keys before passing quiz data to the browser.');
const dayOnePageSource = read('app/learn/1/page.tsx');
if (!dayOnePageSource.includes('if(!access.allowed)')) fail('Day 1 must enforce server-side learning entitlement before rendering.');
const themeQuizAction = read('app/actions/theme-quiz.ts');
if (!themeQuizAction.includes('getJgtLearningAccess') || !themeQuizAction.includes('question.answer')) fail('Theme quiz grading must verify account access and grade against server-side answers.');
const dayOneAction = read('app/actions/lesson-activities.ts');
if (!dayOneAction.includes("rpc('jgt_submit_day_one_quiz'")) fail('Day 1 quiz must use the server-authoritative grading RPC.');
const allocationSql = read('supabase/migrations/202612140005_jgt_atomic_pilot_allocation.sql');
if (!allocationSql.includes("interval '30 days'") || !allocationSql.includes("auth.jwt() -> 'app_metadata' ->> 'role'")) fail('Founding Student allocation must enforce a 30-day term and trusted admin role.');
const pilotAction = read('app/actions/pilot.ts');
if (!pilotAction.includes("JGT_PILOT_APPLICATIONS_OPEN!=='true'")) fail('Founding Student applications must remain closed unless explicitly enabled.');
const writingMigration = read('supabase/migrations/202612150002_jgt_writing_drafts.sql');
for (const fragment of ['enable row level security','auth.uid() = user_id','unique(user_id, theme_day, learning_level)']) {
  if (!writingMigration.toLowerCase().includes(fragment.toLowerCase())) fail('Writing draft migration is missing account isolation: ' + fragment);
}
const writingAction = read('app/actions/learning.ts');
if (!writingAction.includes("from('jgt_writing_drafts').upsert") || !writingAction.includes('getJgtLearningAccess')) fail('Writing draft sync must save only for an entitled learner.');
report.push('Premium lesson gates, answer-key isolation and account access checks');
report.push('Founding Student 30-day expiry, admin-only allocation and closed intake');
report.push('Writing drafts are account-scoped with row-level security');
const progressMigration = read('supabase/migrations/202612150003_jgt_progress_uniqueness.sql');
if (!progressMigration.includes('unique index') || !progressMigration.includes('user_id, theme_day, learning_level')) fail('Lesson progress must have a unique account/day/level key for cross-device writes.');
const progressAction = read('app/actions/learning.ts');
if (!progressAction.includes(".upsert({") || !progressAction.includes("onConflict:'user_id,theme_day,learning_level'")) fail('Lesson completion must use an atomic account/day/level upsert.');
report.push('Lesson completion uses an atomic cross-device upsert');

if (errors.length) {
  console.error('JGT content audit failed:');
  errors.forEach(error => console.error(' - ' + error));
  process.exit(1);
}
console.log('JGT content audit passed:');
report.forEach(item => console.log(' ✓ ' + item));
