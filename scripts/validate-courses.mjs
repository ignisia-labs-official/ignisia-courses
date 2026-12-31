import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const EXPECTED = [
  { slug: 'offline-first-web-apps', number: 1, title: 'Offline-first web apps', research: 'research/01-offline-first-web-apps.md' },
  { slug: 'zero-cost-stack', number: 2, title: 'The zero-cost stack for a solo builder', research: 'research/02-zero-cost-stack.md' },
  { slug: 'ai-workflows-solo', number: 3, title: 'AI workflows for one-person teams', research: 'research/03-ai-workflows-solo.md' },
  { slug: 'ai-search-citations', number: 4, title: 'Getting cited by AI search', research: 'research/04-ai-search-citations.md' },
  { slug: 'payments-without-merchant-account', number: 5, title: 'Payments for small businesses without a merchant account', research: 'research/05-payments-without-merchant-account.md' },
  { slug: 'no-budget-marketing', number: 6, title: 'Marketing a small app with no budget', research: 'research/06-no-budget-marketing.md' },
  { slug: 'code-made-video-ads', number: 7, title: 'Short video ads made with code', research: 'research/07-code-made-video-ads.md' },
  { slug: 'ship-safely', number: 8, title: 'Shipping a real product safely', research: 'research/08-ship-safely.md' },
];

const BANNED = [
  { re: /\bunlock(s|ed|ing)?\b/i, label: 'unlock' },
  { re: /\bdelv(e|es|ed|ing)\b/i, label: 'delve' },
  { re: /game[- ]chang(er|ers|ing)/i, label: 'game-changer' },
  { re: /\bdive into\b/i, label: 'dive into' },
  { re: /—/i, label: 'em dash' },
  { re: /\bsupercharge/i, label: 'supercharge' },
  { re: /\bskyrocket/i, label: 'skyrocket' },
  { re: /\bseamless(ly)?\b/i, label: 'seamless' },
  { re: /\bcutting[- ]edge\b/i, label: 'cutting-edge' },
  { re: /\brevolutionary\b/i, label: 'revolutionary' },
  { re: /\beffortless(ly)?\b/i, label: 'effortless' },
  { re: /\bempower(s|ed|ing)?\b/i, label: 'empower' },
  { re: /\bin today's\b/i, label: "in today's" },
  { re: /\blook no further\b/i, label: 'look no further' },
  { re: /\bfurthermore\b/i, label: 'furthermore' },
  { re: /\bmoreover\b/i, label: 'moreover' },
  { re: /\bharness(es|ed|ing)?\b/i, label: 'harness' },
  { re: /\bleverag(e|es|ed|ing)\b/i, label: 'leverage' },
];

const errors = [];
const warnings = [];
const stats = [];

function walkStrings(value, path, out) {
  if (typeof value === 'string') out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walkStrings(v, `${path}.${k}`, out);
  }
}

function checkText(label, text) {
  for (const b of BANNED) {
    if (b.re.test(text)) errors.push(`${label}: banned wording "${b.label}"`);
  }
}

for (const spec of EXPECTED) {
  const jsonPath = join(root, 'src/data/courses', `${spec.slug}.json`);
  if (!existsSync(jsonPath)) {
    errors.push(`Missing course JSON: ${spec.slug}.json`);
    continue;
  }
  let c;
  try {
    c = JSON.parse(readFileSync(jsonPath, 'utf8'));
  } catch (e) {
    errors.push(`${spec.slug}.json: invalid JSON (${e.message})`);
    continue;
  }
  const e = (msg) => errors.push(`${spec.slug}: ${msg}`);

  if (c.slug !== spec.slug) e(`slug must be "${spec.slug}"`);
  if (c.number !== spec.number) e(`number must be ${spec.number}`);
  if (c.title !== spec.title) warnings.push(`${spec.slug}: title differs from spec ("${c.title}")`);
  for (const field of ['promise', 'audience', 'time']) if (!c[field]) e(`missing ${field}`);
  if (!Array.isArray(c.outcomes) || c.outcomes.length < 3) e('needs at least 3 outcomes');
  if (!Array.isArray(c.borrowed) || c.borrowed.length < 2) e('needs at least 2 borrowed course patterns');
  if (!Array.isArray(c.modules) || c.modules.length < 4) e('needs at least 4 modules');
  if (!Array.isArray(c.templates) || c.templates.length < 5) e('needs at least 5 downloadable templates');
  if (!Array.isArray(c.glossary) || c.glossary.length < 6) e('needs at least 6 glossary terms');
  if (!Array.isArray(c.recap) || c.recap.length < 3) e('needs at least 3 recap points');
  if (!Array.isArray(c.next) || c.next.length < 2) e('needs at least 2 next steps');

  const allStrings = [];
  walkStrings(c, 'course', allStrings);
  for (const [p, s] of allStrings) checkText(`${spec.slug}.json ${p}`, s);

  let lessons = 0;
  let quizzes = 0;
  let rubricPoints = 0;
  const moduleIds = new Set();
  for (const [mi, mod] of (c.modules || []).entries()) {
    if (!mod.id || moduleIds.has(mod.id)) e(`module ${mi + 1} has a missing or duplicate id`);
    moduleIds.add(mod.id);
    if (!mod.title || !mod.summary) e(`module ${mi + 1} needs title and summary`);
    if (!Array.isArray(mod.lessons) || mod.lessons.length < 2) e(`module ${mi + 1} needs at least 2 lessons`);
    for (const [li, lesson] of (mod.lessons || []).entries()) {
      lessons++;
      if (!lesson.id || !lesson.title) e(`module ${mi + 1} lesson ${li + 1} needs id and title`);
      if (!lesson.body || lesson.body.length < 180) e(`lesson ${lesson.id || `${mi + 1}.${li + 1}`} body is too short`);
      if (!lesson.do || lesson.do.length < 20) e(`lesson ${lesson.id || `${mi + 1}.${li + 1}`} needs a "do this" step`);
      if (typeof lesson.minutes !== 'number' || lesson.minutes < 2 || lesson.minutes > 8) e(`lesson ${lesson.id || `${mi + 1}.${li + 1}`} minutes must be 2 to 8`);
      if (!lesson.code || !lesson.code.source) warnings.push(`${spec.slug}: lesson ${lesson.id} has no code sample`);
    }
    if (!Array.isArray(mod.quiz) || mod.quiz.length < 1) e(`module ${mi + 1} needs at least 1 quiz question`);
    for (const [qi, q] of (mod.quiz || []).entries()) {
      quizzes++;
      if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) e(`module ${mi + 1} quiz ${qi + 1} needs 4 options`);
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) e(`module ${mi + 1} quiz ${qi + 1} answer must be 0 to 3`);
      if (!q.explain || q.explain.length < 30) e(`module ${mi + 1} quiz ${qi + 1} needs a real explanation`);
    }
    if (!mod.exercise || !mod.exercise.id || !Array.isArray(mod.exercise.items) || mod.exercise.items.length < 3) e(`module ${mi + 1} needs an exercise with at least 3 checklist items`);
    if (mod.exercise && !mod.exercise.intro) e(`module ${mi + 1} exercise needs an intro`);
  }
  if (lessons < 8) e('needs at least 8 lessons');
  if (quizzes < 4) e('needs at least 4 quiz questions');
  if (!c.finalProject || !c.finalProject.title || !c.finalProject.brief) e('needs a final project with title and brief');
  if (!Array.isArray(c.finalProject?.steps) || c.finalProject.steps.length < 3) e('final project needs at least 3 steps');
  if (!Array.isArray(c.finalProject?.deliverables) || c.finalProject.deliverables.length < 2) e('final project needs deliverables');
  if (!Array.isArray(c.finalProject?.rubric) || c.finalProject.rubric.length < 4) e('final project needs at least 4 rubric rows');
  for (const r of c.finalProject?.rubric || []) rubricPoints += Number(r.points) || 0;
  if (rubricPoints < 20) e('rubric should total at least 20 points');

  for (const t of c.templates || []) {
    if (!t.name || !t.description || !t.path) e('template entries need name, description and path');
    if (t.path && !t.path.startsWith(`/templates/${spec.slug}/`)) e(`template path must start with /templates/${spec.slug}/ (${t.path})`);
    if (t.path && !existsSync(join(root, 'public', t.path))) e(`template file missing in public: ${t.path}`);
  }
  if (existsSync(join(root, 'public/templates', spec.slug))) {
    const files = readdirSync(join(root, 'public/templates', spec.slug)).filter((f) => !f.startsWith('.'));
    const listed = new Set((c.templates || []).map((t) => t.path));
    for (const f of files) if (!listed.has(`/templates/${spec.slug}/${f}`)) warnings.push(`${spec.slug}: template file not listed on course page: ${f}`);
  }

  const rPath = join(root, spec.research);
  if (!existsSync(rPath)) {
    e(`missing research document ${spec.research}`);
  } else {
    const research = readFileSync(rPath, 'utf8');
    checkText(spec.research, research);
    const urlCount = (research.match(/https?:\/\/[^\s)\]>"']+/g) || []).length;
    const sourceEntries = (research.match(/^\s*(?:[-*]\s*)?\*{0,2}\[S\d+\]/gm) || []).length;
    if (urlCount < 10) e(`research needs at least 10 source URLs (found ${urlCount})`);
    if (sourceEntries < 10) e(`research needs at least 10 numbered source entries (found ${sourceEntries})`);
    for (const h of ['Key ideas', 'Supporting details', 'Steps', 'Sources']) if (!new RegExp(`^#+\\s+.*${h}`, 'im').test(research)) e(`research missing "${h}" section`);
    if (!/2026-12-31/.test(research)) e('research must record the date read (2026-12-31)');
    if (!/field experience|our own experience|what we built/i.test(research)) e('research must label unsourced claims as field experience or use a real case study');
    if (research.length < 5000) warnings.push(`${spec.slug}: research note is short (${research.length} chars)`);
    if (c.research?.path !== spec.research) e(`research.path must be "${spec.research}"`);
    if (c.research?.sources !== sourceEntries) warnings.push(`${spec.slug}: research.sources=${c.research?.sources} but research note has ${sourceEntries} numbered sources`);
  }

  stats.push({ slug: spec.slug, modules: c.modules?.length || 0, lessons, quizzes, templates: c.templates?.length || 0, rubricPoints });
}

// Repo-wide wording check on course-facing research notes.
for (const file of readdirSync(join(root, 'research'))) {
  if (!file.endsWith('.md')) continue;
  checkText(`research/${file}`, readFileSync(join(root, 'research', file), 'utf8'));
}

if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`Validation passed for ${stats.length} courses.`);
for (const s of stats) console.log(`  ${s.slug}: ${s.modules} modules, ${s.lessons} lessons, ${s.quizzes} quiz questions, ${s.templates} templates, rubric ${s.rubricPoints} pts`);
