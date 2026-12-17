/* =========================================================================
   speaking.js - Luyen noi & cham diem theo tieu chi IELTS Speaking
   - Ghi am bang Web Speech API (Chrome / Edge), hoac go/dan van ban.
   - 4 tieu chi chinh thuc: Fluency & Coherence, Lexical Resource,
     Grammatical Range & Accuracy, Pronunciation.
   - Them tieu chi "Dung trong tam" (Relevance) de chan diem khi lac de.
   LUU Y: day la bo cham tu dong theo quy tac, chi mang tinh uoc luong.
   ========================================================================= */

(function injectSpeakingStyles() {
  const css = `
    .spk-card { background: var(--card-subtle); border: 2px dashed var(--pink-border); border-radius: 22px; padding: 20px 22px; }
    .spk-card.tech { border-color: var(--sasuke-border); background: var(--sasuke-soft); }
    .spk-q { font-size: 1.22rem; font-weight: 800; margin: 6px 0 8px; line-height: 1.4; user-select: text; }
    .spk-bullets { margin: 6px 0 0; padding-left: 20px; font-size: 0.93rem; color: var(--muted); user-select: text; }
    .spk-meta { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 0.78rem; font-weight: 800; }
    .spk-chip { background: var(--pink-pill); color: var(--pink-deep); padding: 3px 11px; border-radius: 999px; }
    .spk-live { min-height: 92px; background: var(--card-white); border: 1.5px solid var(--border); border-radius: 18px; padding: 14px 16px; font-size: 1rem; line-height: 1.7; user-select: text; }
    .spk-live .interim { color: var(--muted); font-style: italic; }
    .spk-rec-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #f43f5e; margin-right: 7px; animation: spkPulse 1s ease-in-out infinite; vertical-align: 0; }
    @keyframes spkPulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.7); } }
    .spk-timer { font-family: Consolas, Monaco, monospace; font-weight: 900; font-size: 1.15rem; color: var(--pink-deep); min-width: 64px; }
    .spk-overall { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; background: var(--pink-soft); border: 1.5px solid var(--pink-border); border-radius: 24px; padding: 18px 22px; }
    .spk-ring { width: 108px; height: 108px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--card-white); border: 7px solid var(--pink-main); flex-shrink: 0; }
    .spk-ring b { font-size: 2.05rem; line-height: 1; color: var(--pink-deep); }
    .spk-ring span { font-size: 0.68rem; font-weight: 800; color: var(--muted); letter-spacing: 1px; }
    .spk-crit { display: grid; grid-template-columns: 1fr; gap: 12px; margin-top: 14px; }
    .spk-crit-row { background: var(--card-subtle); border: 1.5px solid var(--border); border-radius: 18px; padding: 13px 16px; }
    .spk-crit-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; flex-wrap: wrap; }
    .spk-crit-name { font-weight: 900; font-size: 0.95rem; }
    .spk-crit-name small { font-weight: 700; color: var(--muted); margin-left: 6px; }
    .spk-crit-band { font-weight: 900; font-size: 1.15rem; color: var(--pink-main); }
    .spk-bar { height: 9px; background: rgba(236,72,153,0.14); border-radius: 999px; overflow: hidden; margin: 8px 0; }
    .spk-bar i { display: block; height: 100%; background: linear-gradient(90deg, #f472b6, #ec4899, #10b981); border-radius: 999px; }
    .spk-crit ul { margin: 4px 0 0; padding-left: 18px; font-size: 0.86rem; color: var(--text); display: grid; gap: 3px; }
    .spk-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 9px; margin-top: 14px; }
    .spk-stat { background: var(--card-white); border: 1.5px solid var(--border); border-radius: 14px; padding: 9px 12px; }
    .spk-stat b { display: block; font-size: 1.12rem; color: var(--pink-deep); }
    .spk-stat span { font-size: 0.74rem; color: var(--muted); font-weight: 700; }
    mark.spk-err { background: rgba(244, 63, 94, 0.16); color: inherit; border-bottom: 2px wavy #f43f5e; padding: 0 1px; border-radius: 3px; cursor: help; }
    .spk-err-item { background: var(--card-white); border: 1.5px solid var(--border); border-left: 5px solid #f43f5e; border-radius: 12px; padding: 8px 12px; font-size: 0.86rem; margin-bottom: 7px; }
    .spk-hist { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 9px 14px; border-radius: 14px; border: 1.5px solid var(--border); background: var(--card-subtle); margin-bottom: 7px; font-size: 0.84rem; }
    .spk-note { font-size: 0.78rem; color: var(--muted); background: var(--card-subtle); border: 1px dashed var(--border); border-radius: 12px; padding: 8px 12px; margin-top: 12px; }
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
})();

/* ------------------------------ QUESTION BANK ------------------------------ */
const SPK_BANK = {
  life: [
    { part: 1, topic: "Hometown", q: "Where is your hometown, and what do you like most about it?", min: 35,
      kw: ["hometown", "city", "town", "village", "live", "born", "grow", "people", "food", "weather", "quiet", "busy", "beautiful", "famous", "traffic", "family", "place", "like", "love", "country"],
      useful: ["I'm from ...", "What I like most about it is ...", "It's well known for ..."] },
    { part: 1, topic: "Daily routine", q: "Can you describe your typical day?", min: 35,
      kw: ["morning", "afternoon", "evening", "wake", "get up", "breakfast", "lunch", "dinner", "work", "study", "usually", "then", "after", "before", "sleep", "go", "home", "routine", "day"],
      useful: ["I usually get up at ...", "After that, I ...", "In the evening, I tend to ..."] },
    { part: 1, topic: "Free time", q: "What do you usually do in your free time?", min: 35,
      kw: ["free", "time", "weekend", "friends", "family", "watch", "movies", "music", "read", "books", "play", "games", "sport", "walk", "cook", "relax", "hobby", "enjoy", "usually"],
      useful: ["In my spare time, I ...", "I'm really into ...", "It helps me to relax because ..."] },
    { part: 1, topic: "Food", q: "What kind of food do you enjoy eating, and why?", min: 35,
      kw: ["food", "eat", "rice", "noodles", "soup", "spicy", "sweet", "fresh", "taste", "delicious", "cook", "restaurant", "favourite", "favorite", "healthy", "family", "dish", "enjoy", "because"],
      useful: ["My all-time favourite dish is ...", "It tastes ...", "I love it because ..."] },
    { part: 2, topic: "A person who helped you", q: "Describe a person who has helped you in your life.", min: 120,
      bullets: ["who this person is", "how you know this person", "how this person helped you", "and explain why this help was important to you"],
      kw: ["person", "friend", "teacher", "mother", "father", "brother", "sister", "help", "support", "know", "met", "important", "because", "thank", "learn", "advice", "family", "time", "remember", "feel"],
      useful: ["The person I'd like to talk about is ...", "I first met ... when ...", "I'll never forget the time when ..."] },
    { part: 2, topic: "A place you visited", q: "Describe a place you visited that you really enjoyed.", min: 120,
      bullets: ["where it is", "when you went there", "what you did there", "and explain why you enjoyed it"],
      kw: ["place", "visit", "went", "trip", "travel", "beach", "mountain", "city", "hotel", "friends", "family", "beautiful", "enjoy", "food", "weather", "photos", "remember", "fun", "because", "last"],
      useful: ["I'd like to describe a trip to ...", "What impressed me most was ...", "All in all, it was a memorable experience."] },
    { part: 3, topic: "Free time & society", q: "Do you think people today have enough free time? Why or why not?", min: 55,
      kw: ["people", "time", "free", "busy", "work", "job", "phone", "social", "media", "family", "balance", "stress", "technology", "hours", "weekend", "because", "think", "today", "modern", "life", "enough"],
      useful: ["In my opinion, ...", "On the one hand ..., but on the other hand ...", "It largely depends on ..."] },
    { part: 3, topic: "Technology & communication", q: "How has technology changed the way people communicate?", min: 55,
      kw: ["technology", "phone", "internet", "social", "message", "call", "video", "email", "communicate", "communication", "people", "faster", "easier", "distance", "family", "friends", "change", "online", "because", "younger", "older", "generation"],
      useful: ["One major change is that ...", "As a result, ...", "The downside is that ..."] }
  ],
  it: [
    { part: 1, topic: "Work / study in IT", q: "Tell me about your job or your studies in the technology field.", min: 35,
      kw: ["job", "work", "study", "student", "software", "developer", "engineer", "code", "coding", "programming", "company", "team", "project", "computer", "technology", "learn", "because", "interesting", "responsible"],
      useful: ["I'm currently working as ...", "My main responsibility is ...", "What I enjoy most is ..."] },
    { part: 1, topic: "Why IT", q: "Why did you choose to work or study in IT?", min: 35,
      kw: ["choose", "chose", "because", "interest", "interested", "computer", "technology", "future", "job", "salary", "opportunity", "problem", "solve", "create", "build", "coding", "passion", "career", "software", "enjoy"],
      useful: ["I've always been interested in ...", "What attracted me was ...", "It offers great career opportunities."] },
    { part: 1, topic: "Tools", q: "What programming language or tool do you use most often?", min: 35,
      kw: ["language", "python", "javascript", "java", "tool", "use", "framework", "editor", "git", "code", "often", "because", "easy", "popular", "project", "develop", "database", "web", "frontend", "backend", "simple", "powerful"],
      useful: ["I mostly use ... for ...", "The main reason is that ...", "It's quite easy to ... and ..."] },
    { part: 1, topic: "Debugging", q: "How do you usually solve a problem when your code does not work?", min: 35,
      kw: ["problem", "bug", "debug", "error", "code", "solve", "fix", "search", "google", "documentation", "log", "test", "ask", "colleague", "team", "first", "then", "check", "step", "reproduce", "message"],
      useful: ["The first thing I do is ...", "If that doesn't work, I ...", "Once I find the root cause, I ..."] },
    { part: 2, topic: "A project you are proud of", q: "Describe a project you worked on that you are proud of.", min: 120,
      bullets: ["what the project was", "who you worked with", "what your role was", "and explain why you are proud of it"],
      kw: ["project", "work", "worked", "team", "role", "developer", "responsible", "feature", "deploy", "users", "customers", "app", "website", "system", "proud", "because", "challenge", "deadline", "learn", "result", "finish", "completed", "code"],
      useful: ["The project I'd like to talk about is ...", "I was in charge of ...", "We managed to deliver it on time."] },
    { part: 2, topic: "A difficult bug", q: "Describe a time when you had to fix a difficult bug.", min: 120,
      bullets: ["when it happened", "what the problem was", "how you solved it", "and explain how you felt afterwards"],
      kw: ["bug", "problem", "error", "fix", "fixed", "solve", "solved", "production", "users", "server", "code", "logs", "test", "team", "deadline", "stress", "stressful", "reproduce", "cause", "found", "finally", "felt", "learn", "because", "time"],
      useful: ["It happened about ... ago when ...", "After digging into the logs, I realised ...", "In the end, I managed to ..."] },
    { part: 3, topic: "AI & jobs", q: "Do you think artificial intelligence will replace software developers in the future? Why?", min: 55,
      kw: ["ai", "artificial", "intelligence", "replace", "developers", "programmers", "job", "future", "tools", "help", "faster", "productivity", "creative", "problem", "human", "think", "because", "code", "automate", "skills", "learn", "companies", "still", "need"],
      useful: ["I don't think it will completely replace ...", "It can automate ..., but humans are still needed for ...", "In the long run, ..."] },
    { part: 3, topic: "Skills for engineers", q: "What skills are most important for a successful software engineer?", min: 55,
      kw: ["skills", "important", "communication", "teamwork", "problem", "solving", "learn", "learning", "technical", "knowledge", "english", "logic", "patience", "collaborate", "code", "engineer", "because", "team", "customers", "adapt", "new", "technologies", "deadline", "time", "management"],
      useful: ["In my view, the most crucial skill is ...", "Apart from technical skills, ...", "This is particularly important because ..."] }
  ]
};

/* ------------------------------ LEXICONS ------------------------------ */
const SPK_FILLERS = /\b(um+|uh+|er+|erm|ah+|hmm+|you know|i mean|kind of|sort of)\b/gi;
const SPK_CONNECTORS = ["however", "although", "though", "because", "firstly", "secondly", "finally", "moreover", "besides", "furthermore", "for example", "for instance", "in addition", "as a result", "therefore", "on the other hand", "in fact", "anyway", "while", "whereas", "after that", "at first", "in the end", "such as", "in my opinion", "to be honest", "apart from", "as well as", "in order to", "otherwise", "for this reason", "that's why", "since", "unless", "even though", "what's more", "overall", "all in all"];
const SPK_BASIC_CONN = ["and", "but", "so", "then", "also"];
const SPK_ADV_WORDS = ["significant", "essential", "efficient", "challenging", "motivated", "fluent", "approach", "benefit", "environment", "opportunity", "improve", "experience", "particularly", "definitely", "communicate", "collaborate", "responsibility", "deadline", "deploy", "debug", "scalable", "maintainable", "refactor", "requirement", "architecture", "algorithm", "performance", "reliable", "concentrate", "demanding", "rewarding", "comfortable", "convenient", "atmosphere", "tradition", "reputation", "commute", "routine", "hectic", "overwhelmed", "enthusiastic", "curious", "adapt", "emphasise", "emphasize", "consider", "apparently", "basically", "eventually", "obviously", "relatively", "considerably", "crucial", "vital", "beneficial", "drawback", "downside", "genuinely", "impressive", "memorable", "valuable", "flexible", "productive", "productivity", "automate", "innovative", "complicated", "straightforward", "stressful", "supportive", "meaningful", "accomplish", "achieve", "achievement", "resolve", "identify", "investigate", "implement", "maintain", "contribute", "capable", "competitive", "diverse", "remarkable", "encounter", "overcome", "tackle", "reasonable", "mainly", "especially", "generally", "exactly"];
const SPK_IDIOMS = ["a piece of cake", "once in a blue moon", "on the other hand", "to be honest", "as far as i'm concerned", "in my opinion", "the thing is", "it depends", "come to think of it", "i'd say", "the main reason", "keep in touch", "make up my mind", "in the long run", "under pressure", "get along with", "look forward to", "figure out", "come up with", "deal with", "take care of", "turn out", "end up", "i'm really into", "all in all", "at the end of the day", "root cause", "on time", "up to date", "break down", "work out"];
const SPK_BASIC_WORDS = ["good", "very", "nice", "thing", "things", "really", "big", "bad", "many", "stuff", "lot"];

const SPK_ED_OK = new Set(["speed", "proceed", "succeed", "exceed", "indeed", "seed", "weed", "hundred", "kindred", "breed", "bleed"]);
const SPK_ING_OK = new Set(["bring", "sing", "ring", "swing", "spring", "string", "cling", "fling", "sting", "ping", "wing", "thing", "king", "bring"]);
const SPK_AN_OK = new Set(["hour", "hours", "honest", "honor", "honour", "heir", "mba", "sql", "html", "hr", "api", "fbi", "mri", "ssh", "sdk", "ssd", "mvp", "ml", "nda", "faq", "xml", "rss", "sms", "sos", "svg", "lcd", "led", "fax", "nlp", "ngo", "rpc", "x", "l", "m", "n", "r", "s", "f", "h"]);

function spkThird(v) {
  v = v.toLowerCase();
  if (v === "have") return "has";
  if (v === "go") return "goes";
  if (v === "do") return "does";
  if (/(s|sh|ch|x|z)$/.test(v)) return v + "es";
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies";
  return v + "s";
}

const SPK_RULES = [
  { re: /\b(he|she|it)\s+(go|have|do|work|like|want|need|make|use|think|know|say|get|take|come|see|look|play|live|study|love|feel|help|try|become|give|find|speak|run)\b/gi,
    msg: "Chủ ngữ ngôi thứ 3 số ít (he/she/it) cần động từ thêm -s/-es",
    fix: m => `${m[1]} ${spkThird(m[2])}`,
    ok: (t, m) => !/\b(can|could|should|would|will|must|may|might|does|did|do|doesn't|didn't|don't|won't|to|let|let's|make|made|makes)\s*$/i.test(t.slice(Math.max(0, m.index - 14), m.index)) },
  { re: /\b(i|you|we|they)\s+(is|has|does|doesn't)\b/gi,
    msg: "Chủ ngữ I/you/we/they không đi với is/has/does",
    fix: m => `${m[1]} ${({ is: "am/are", has: "have", does: "do", "doesn't": "don't" })[m[2].toLowerCase()]}` },
  { re: /\b(people|children|students|friends|colleagues|developers)\s+(is|was|has)\b/gi,
    msg: "Danh từ số nhiều cần are/were/have",
    fix: m => `${m[1]} ${({ is: "are", was: "were", has: "have" })[m[2].toLowerCase()]}` },
  { re: /\b(he|she|it)\s+(don't|dont)\b/gi, msg: "He/she/it dùng doesn't", fix: m => `${m[1]} doesn't` },
  { re: /\b(i|you|we|they)\s+(doesn't|doesnt)\b/gi, msg: "I/you/we/they dùng don't", fix: m => `${m[1]} don't` },
  { re: /\bi(?:\s+am|'m|\s+is)\s+(agree|like|love|want|know|think)\b/gi, msg: "Không dùng 'am' trước động từ thường", fix: m => `I ${m[1]}` },
  { re: /\b(am|is|are)\s+(go|come|work|study|play|do|make|have|use|learn|want)\b/gi, msg: "Sau am/is/are cần V-ing hoặc quá khứ phân từ, không dùng động từ nguyên mẫu", fix: m => `${m[1]} ${m[2]}ing` },
  { re: /\b(did|didn't|didnt|does|doesn't|doesnt|do|don't|dont|can|could|should|will|would|must|might|may|can't|cannot|won't)\s+(?:not\s+)?(went|came|saw|took|made|had|got|gave|found|knew|thought|told|ate|bought|wrote|spoke|\w{3,}ed)\b/gi,
    msg: "Sau trợ động từ / modal phải dùng động từ nguyên mẫu (không chia quá khứ)",
    ok: (t, m) => !SPK_ED_OK.has(m[2].toLowerCase()) },
  { re: /\b(can|could|should|must|will|would|may|might)\s+(\w{2,}ing)\b/gi,
    msg: "Sau modal dùng động từ nguyên mẫu, không dùng V-ing",
    ok: (t, m) => !SPK_ING_OK.has(m[2].toLowerCase()) },
  { re: /\b(can|could|should|must|will|would|may|might)\s+to\b/gi, msg: "Sau modal không dùng 'to'", fix: m => m[1] },
  { re: /\b(have|has|had)\s+(go|do|see|eat|make|take|come|give|know|become|write|speak)\b/gi, msg: "Sau have/has/had cần quá khứ phân từ (V3)" },
  { re: /\b(i|he|she|it)\s+were\b/gi, msg: "I/he/she/it đi với was (trừ câu giả định)",
    fix: m => `${m[1]} was`,
    ok: (t, m) => !/\b(if|wish|though|as)\s*$/i.test(t.slice(Math.max(0, m.index - 8), m.index)) },
  { re: /\b(you|we|they)\s+was\b/gi, msg: "You/we/they đi với were", fix: m => `${m[1]} were` },
  { re: /\ba\s+([aeiou]\w*)/gi, msg: "Trước nguyên âm dùng 'an'", fix: m => `an ${m[1]}`,
    ok: (t, m) => !/^(uni|use|usu|uti|eu|one|once|ubiq|usb|url|ui|ux|uk)/i.test(m[1]) },
  { re: /\ban\s+([bcdfgjklmnpqrstvwxyz]\w*)/gi, msg: "Trước phụ âm dùng 'a'", fix: m => `a ${m[1]}`,
    ok: (t, m) => !SPK_AN_OK.has(m[1].toLowerCase()) && !/^h(our|onest|onor|onour|eir)/i.test(m[1]) },
  { re: /\b(informations|advices|knowledges|equipments|furnitures|peoples|feedbacks|softwares|hardwares|homeworks)\b/gi, msg: "Danh từ không đếm được (hoặc đã là số nhiều) không thêm -s" },
  { re: /\bmuch\s+(people|friends|things|books|problems|colleagues|projects|tasks|bugs|features|users|times)\b/gi, msg: "Danh từ đếm được dùng 'many', không dùng 'much'", fix: m => `many ${m[1]}` },
  { re: /\bmany\s+(water|information|advice|time|money|traffic|homework|work|equipment|knowledge|software|feedback)\b/gi, msg: "Danh từ không đếm được dùng 'much', không dùng 'many'", fix: m => `much ${m[1]}` },
  { re: /\bi\s+very\s+(like|love|enjoy|want|need|hate)\b/gi, msg: "Không đặt 'very' trước động từ", fix: m => `I really ${m[1]}` },
  { re: /\bthere\s+is\s+(many|several|a few|two|three|four|five|six|seven|eight|nine|ten)\b/gi, msg: "Danh từ số nhiều dùng 'there are'", fix: m => `there are ${m[1]}` },
  { re: /\bthere\s+are\s+(a|an|one)\s+\w+/gi, msg: "Danh từ số ít dùng 'there is'" },
  { re: /\b(more|most)\s+(better|bigger|faster|slower|smaller|larger|easier|harder|cheaper|higher|lower|older|younger|newer|taller|longer|stronger|quieter|happier|safer|simpler|cleaner|good|best|biggest|fastest)\b/gi, msg: "Không dùng 'more/most' với tính từ đã ở dạng so sánh" },
  { re: /\b(yesterday|last\s+(?:night|week|month|year|summer|weekend)|\d+\s+(?:days?|weeks?|months?|years?)\s+ago|a\s+(?:week|month|year)\s+ago)\b(?:\s+\w+){0,5}?\s+(i|we|they|he|she)\s+(go|have|do|am|is|are|see|eat|make|buy|work|play|study|meet|visit|start|finish|join|learn)\b/gi,
    msg: "Có mốc thời gian quá khứ nên động từ phải chia thì quá khứ" },
  { re: /\b(discuss|discussed|discussing|mention|mentioned|mentioning)\s+about\b/gi, msg: "'discuss' / 'mention' không đi với 'about'", fix: m => m[1] },
  { re: /\b(return|reply)\s+back\b/gi, msg: "Thừa 'back' (return / reply đã có nghĩa quay lại)", fix: m => m[1] },
  { re: /\bdepends?\s+(of|from)\b/gi, msg: "Dùng 'depend on'", fix: () => "depend on" },
  { re: /\binterested\s+(about|on|at)\b/gi, msg: "Dùng 'interested in'", fix: () => "interested in" }
];

/* ------------------------------ HELPERS ------------------------------ */
const spkClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const spkHalf = v => Math.round(v * 2) / 2;
const spkEsc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
function spkWords(text) { return (text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []); }
function spkEscRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function spkFindGrammarErrors(text) {
  const errs = [];
  SPK_RULES.forEach(rule => {
    rule.re.lastIndex = 0;
    let m;
    while ((m = rule.re.exec(text)) !== null) {
      if (m[0].length === 0) { rule.re.lastIndex++; continue; }
      if (rule.ok && !rule.ok(text, m)) continue;
      errs.push({ start: m.index, end: m.index + m[0].length, found: m[0], msg: rule.msg, fix: rule.fix ? rule.fix(m) : "" });
    }
  });
  errs.sort((a, b) => a.start - b.start || b.end - a.end);
  const out = [];
  let lastEnd = -1;
  errs.forEach(e => { if (e.start >= lastEnd) { out.push(e); lastEnd = e.end; } });
  return out;
}

function spkCountMatches(text, re) { const m = text.match(re); return m ? m.length : 0; }

function spkBandLabel(b) {
  if (b >= 8) return "Rất tốt";
  if (b >= 7) return "Tốt";
  if (b >= 6) return "Khá";
  if (b >= 5) return "Trung bình";
  if (b >= 4) return "Hạn chế";
  return "Còn yếu";
}

/* ------------------------------ CORE SCORING ------------------------------ */
// meta: { typed: bool, segs: [{text, conf, start, end}] }
function spkAnalyze(text, meta, q) {
  text = (text || "").trim();
  const tokens = spkWords(text);
  const N = tokens.length;
  const lower = " " + tokens.join(" ") + " ";
  const typed = !!meta.typed;
  const segs = meta.segs || [];
  const minWords = q.min || 35;

  /* ---------- Fluency & Coherence ---------- */
  let wpm = null, talkSec = null, pauses = 0, pausesPerMin = 0;
  if (!typed && segs.length) {
    const first = segs[0].start, last = segs[segs.length - 1].end;
    talkSec = Math.max(1, (last - first) / 1000 - 0.8);
    wpm = N / (talkSec / 60);
    for (let i = 1; i < segs.length; i++) {
      if ((segs[i].start - segs[i - 1].end) / 1000 >= 1.5) pauses++;
    }
    pausesPerMin = pauses / (talkSec / 60);
  }
  const fillerCount = spkCountMatches(text, SPK_FILLERS);
  const fillerRatio = N ? fillerCount / N : 0;
  let repeats = 0;
  for (let i = 0; i < N - 1; i++) {
    if (tokens[i] === tokens[i + 1] && !["that", "had", "very", "so"].includes(tokens[i])) repeats++;
    if (i < N - 3 && tokens[i] === tokens[i + 2] && tokens[i + 1] === tokens[i + 3]) repeats++;
  }
  const repPer100 = N ? repeats / N * 100 : 0;
  const connUsed = SPK_CONNECTORS.filter(c => lower.includes(" " + c + " "));
  const basicUsed = SPK_BASIC_CONN.filter(c => lower.includes(" " + c + " "));

  let fc = 6.0;
  if (wpm !== null) {
    if (wpm >= 110 && wpm <= 170) fc = 8.0;
    else if ((wpm >= 90 && wpm < 110) || (wpm > 170 && wpm <= 190)) fc = 7.0;
    else if (wpm >= 70 && wpm < 90) fc = 6.0;
    else if (wpm >= 50 && wpm < 70) fc = 5.0;
    else if (wpm > 190) fc = 6.5;
    else fc = 4.0;
    if (pausesPerMin > 4) fc -= 1.5; else if (pausesPerMin > 2) fc -= 0.8; else if (pausesPerMin > 1) fc -= 0.4;
  }
  if (fillerRatio > 0.08) fc -= 1.0; else if (fillerRatio > 0.04) fc -= 0.5;
  if (repPer100 > 3) fc -= 0.5;
  if (connUsed.length >= 6) fc += 0.5; else if (connUsed.length >= 4) fc += 0.25;
  else if (connUsed.length <= 1 && N > 60) fc -= 0.5;
  const lenRatio = N / minWords;
  if (lenRatio < 0.4) fc = Math.min(fc, 4.5);
  else if (lenRatio < 0.6) fc = Math.min(fc, 5.5);
  else if (lenRatio < 0.8) fc = Math.min(fc, 6.5);
  fc = spkClamp(fc, 2.5, 9);

  /* ---------- Lexical Resource ---------- */
  const types = new Set(tokens);
  const rootTTR = N ? types.size / Math.sqrt(N) : 0;
  const advFound = [...new Set(tokens.filter(w => SPK_ADV_WORDS.includes(w)))];
  const idiomFound = SPK_IDIOMS.filter(p => lower.includes(" " + p + " "));
  const longWords = tokens.filter(w => w.length >= 8).length;
  const longRatio = N ? longWords / N : 0;
  const basicCount = tokens.filter(w => SPK_BASIC_WORDS.includes(w)).length;
  const basicRatio = N ? basicCount / N : 0;
  let lr = 3 + rootTTR * 0.55;
  lr += Math.min(1.5, (advFound.length + idiomFound.length * 1.5) / 3 * 0.25);
  if (longRatio > 0.08) lr += 0.3;
  if (basicRatio > 0.06) lr -= 0.5;
  if (N < 25) lr = Math.min(lr, 4.5);
  lr = spkClamp(lr, 3, 9);

  /* ---------- Grammar ---------- */
  const errors = spkFindGrammarErrors(text);
  const errPer100 = N ? errors.length / N * 100 : 0;
  let acc = 8.5 - errPer100 * 0.9;
  if (errPer100 > 6) acc = Math.min(acc, 4.5);
  acc = spkClamp(acc, 3, 8.5);

  const cSub = spkCountMatches(lower, /\b(because|although|though|while|whereas|unless|which|who|whose|whom|where|if|when|since|before|after|until|whether|so that|even though)\b/g);
  const cPerf = spkCountMatches(lower, /\b(have|has|had)\s+(been|\w+ed|gone|done|seen|made|taken|given|known|become|written|spoken|got|gotten|found|come)\b/g);
  const cPass = spkCountMatches(lower, /\b(is|are|was|were|been|be|being)\s+(\w+ed|made|done|given|taken|written|seen|known|built|used|called)\b/g);
  const cCond = spkCountMatches(lower, /\bif\b(?:\s+\w+){1,10}?\s+(would|could|might)\b/g);
  const cModal = spkCountMatches(lower, /\b(would|could|should|might|must|may)\b/g);
  const cComp = spkCountMatches(lower, /\b(\w+er than|more \w+ than|the most|as \w+ as)\b/g);
  const cPurp = spkCountMatches(lower, /\b(in order to|so as to)\b/g);
  const complexity = cSub + 1.5 * cPerf + 1.5 * cPass + 2 * cCond + 0.5 * cModal + cComp + cPurp;
  const cPer100 = N ? complexity / N * 100 : 0;
  const range = spkClamp(4.2 + cPer100 * 0.38, 4, 8.5);
  let gra = 0.45 * range + 0.55 * acc;
  if (N < 25) gra = Math.min(gra, 4.5);
  gra = spkClamp(gra, 3, 9);

  /* ---------- Pronunciation (estimate from recognition confidence) ---------- */
  let pron = null, avgConf = null, weakSegs = [];
  if (!typed) {
    const withConf = segs.filter(s => s.conf > 0 && s.text);
    if (withConf.length) {
      let wsum = 0, csum = 0;
      withConf.forEach(s => { const w = Math.max(1, spkWords(s.text).length); wsum += w; csum += s.conf * w; });
      avgConf = csum / wsum;
      pron = spkClamp(4.2 + (avgConf - 0.70) * 16, 3.5, 8.5);
      weakSegs = withConf.filter(s => s.conf < 0.85 && spkWords(s.text).length >= 3).sort((a, b) => a.conf - b.conf).slice(0, 3);
    }
  }

  /* ---------- Relevance (dung trong tam) ---------- */
  const matched = (q.kw || []).filter(k => new RegExp("\\b" + spkEscRe(k.toLowerCase()) + "\\w*\\b", "i").test(text));
  const need = q.part === 1 ? 5 : (q.part === 2 ? 8 : 6);
  const hitRatio = matched.length / need;
  let rel = 2.5 + Math.min(1, hitRatio) * 5;
  if (hitRatio >= 1.3 && N >= minWords) rel += 0.5;
  if (N < minWords * 0.5) rel -= 1;
  rel = spkClamp(rel, 1, 8.5);

  /* ---------- Overall ---------- */
  const crit = [fc, lr, gra];
  if (pron !== null) crit.push(pron);
  let overall = crit.reduce((a, b) => a + b, 0) / crit.length;
  if (rel < 6) overall = Math.min(overall, rel + 1.5);
  overall = spkClamp(spkHalf(overall), 1, 9);

  return {
    N, text, typed, errors, overall,
    fc: spkHalf(fc), lr: spkHalf(lr), gra: spkHalf(gra), pron: pron === null ? null : spkHalf(pron), rel: spkHalf(rel),
    raw: { wpm, talkSec, pauses, pausesPerMin, fillerCount, fillerRatio, repeats, repPer100, connUsed, basicUsed, rootTTR, advFound, idiomFound, basicCount, basicRatio, errPer100, range, acc, cPer100, avgConf, matched, need, minWords },
    weakSegs
  };
}

/* ------------------------------ FEEDBACK TEXT ------------------------------ */
function spkFeedback(r) {
  const x = r.raw;
  const fc = [], lr = [], gra = [], pr = [];
  if (x.wpm !== null) {
    fc.push(`Tốc độ nói khoảng <b>${Math.round(x.wpm)} từ/phút</b> (lý tưởng 110-160).` + (x.wpm < 90 ? " Bạn đang nói khá chậm, hãy luyện nói liền mạch hơn." : x.wpm > 180 ? " Hơi nhanh, hãy ngắt nghỉ rõ ý hơn." : ""));
    fc.push(`Ngắt nghỉ dài (từ 1,5 giây): <b>${x.pauses}</b> lần.` + (x.pausesPerMin > 2 ? " Nên dùng cụm nối như <i>Well, let me think...</i> thay vì im lặng." : ""));
  } else {
    fc.push("Bạn dùng chế độ gõ văn bản nên không đo được tốc độ và quãng ngắt nghỉ; điểm này chỉ dựa trên độ dài, từ nối và lặp từ.");
  }
  fc.push(`Từ đệm (um, uh, you know...): <b>${x.fillerCount}</b>; lặp từ/cụm: <b>${x.repeats}</b>.`);
  fc.push(x.connUsed.length ? `Từ nối đã dùng: <i>${spkEsc(x.connUsed.slice(0, 6).join(", "))}</i>.` : "Chưa dùng từ nối nâng cao. Hãy thêm <i>however, because, for example, as a result</i>.");
  if (r.N < x.minWords) fc.push(`Câu trả lời ngắn: <b>${r.N}/${x.minWords}</b> từ tối thiểu cho dạng bài này. Hãy mở rộng ý (lý do + ví dụ).`);

  lr.push(`Độ đa dạng từ vựng (root TTR): <b>${x.rootTTR.toFixed(1)}</b>` + (x.rootTTR < 5 ? " (còn lặp từ nhiều)." : "."));
  lr.push(x.advFound.length || x.idiomFound.length ? `Từ/cụm tốt đã dùng: <i>${spkEsc([...x.advFound, ...x.idiomFound].slice(0, 8).join(", "))}</i>.` : "Chưa thấy từ vựng nâng cao hoặc collocation. Hãy thử <i>particularly, crucial, deal with, figure out</i>.");
  if (x.basicRatio > 0.06) lr.push(`Lạm dụng từ cơ bản (good, very, thing, really...): <b>${x.basicCount}</b> lần. Thay bằng <i>excellent, extremely, aspect, genuinely</i>.`);

  gra.push(`Phát hiện <b>${r.errors.length}</b> lỗi ngữ pháp (${x.errPer100.toFixed(1)} lỗi/100 từ).` + (r.errors.length ? " Xem danh sách bên dưới." : " Rất tốt, không phát hiện lỗi phổ biến."));
  gra.push(`Độ phức tạp cấu trúc (mệnh đề phụ, thì hoàn thành, bị động, điều kiện): <b>${x.cPer100.toFixed(1)}</b>/100 từ` + (x.cPer100 < 4 ? ". Hãy thêm câu có <i>because / although / which / if...</i>." : "."));
  if (!r.typed) gra.push("Lưu ý: trình nhận dạng giọng nói có thể tự sửa một số lỗi, nên điểm ngữ pháp có thể cao hơn thực tế. Hãy nói rõ ràng từng từ.");

  if (r.pron === null) {
    pr.push(r.typed ? "Chế độ gõ văn bản không đánh giá được phát âm." : "Trình duyệt không trả về độ tin cậy nhận dạng nên chưa chấm được phát âm.");
  } else {
    pr.push(`Độ rõ ràng (độ tin cậy nhận dạng): <b>${Math.round(x.avgConf * 100)}%</b>. Máy nghe càng chính xác thì phát âm càng dễ hiểu.`);
    if (r.weakSegs.length) pr.push("Đoạn cần phát âm rõ hơn: " + r.weakSegs.map(s => `<i>"${spkEsc(s.text)}"</i> (${Math.round(s.conf * 100)}%)`).join("; "));
    pr.push("Đây là ước lượng gián tiếp, không thay thế được giám khảo thật về trọng âm, ngữ điệu.");
  }

  const rel = [`Từ khóa đúng chủ đề đã nói: <b>${x.matched.length}</b> (cần khoảng ${x.need}).` + (x.matched.length ? ` Ví dụ: <i>${spkEsc(x.matched.slice(0, 6).join(", "))}</i>.` : "")];
  if (r.rel < 6) rel.push("Câu trả lời chưa bám sát câu hỏi. Hãy trả lời thẳng ý chính ở câu đầu, sau đó giải thích và cho ví dụ.");
  return { fc, lr, gra, pr, rel };
}

function spkTips(r) {
  const list = [
    { k: "fc", v: r.fc, t: "Trôi chảy: dùng công thức Answer - Reason - Example. Tập nói liên tục 1 phút không dừng, chấp nhận sai nhỏ nhưng đừng im lặng." },
    { k: "lr", v: r.lr, t: "Từ vựng: mỗi câu trả lời cố gắng dùng 2-3 cụm collocation (deal with, come up with, in the long run) thay cho từ cơ bản." },
    { k: "gra", v: r.gra, t: "Ngữ pháp: đọc lại danh sách lỗi, viết lại câu đúng rồi nói to 3 lần. Thêm một câu phức (because / although / which) vào mỗi ý." },
    { k: "pron", v: r.pron === null ? 99 : r.pron, t: "Phát âm: nghe câu mẫu bằng nút 'Nghe câu hỏi', nhại lại 0,75x, chú ý âm cuối (-s, -ed, -t) mà người Việt hay bỏ." },
    { k: "rel", v: r.rel, t: "Đúng trọng tâm: nhắc lại từ khóa của câu hỏi trong câu trả lời đầu tiên để bám sát đề." }
  ];
  return list.sort((a, b) => a.v - b.v).slice(0, 3).map(i => i.t);
}

/* ------------------------------ STATE & UI ------------------------------ */
const spk = { group: "life", part: 1, qIdx: 0, recog: null, active: false, manualStop: false, startTs: 0, segs: [], interim: "", curSegStart: null, timerId: null, prepId: null, maxSec: 60, finishing: false };

function spkSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
function spkQuestions() { return SPK_BANK[spk.group].filter(x => x.part === spk.part); }
function spkCurrentQ() { const l = spkQuestions(); return l[spk.qIdx % l.length]; }
function spkEl(id) { return document.getElementById(id); }

function renderSpeakingPage() {
  const q = spkCurrentQ();
  const tech = spk.group === "it";
  const card = spkEl("spk-card");
  card.className = "spk-card" + (tech ? " tech" : "");
  spkEl("spk-mascot").src = tech ? "./assets/sasuke.png" : "./assets/sakura.png";
  spkEl("spk-examiner").textContent = tech ? "Sasuke (giám khảo chuyên ngành IT)" : "Sakura (giám khảo giao tiếp)";
  spkEl("spk-grp-life").className = "trk-btn " + (!tech ? "active-comm" : "");
  spkEl("spk-grp-it").className = "trk-btn " + (tech ? "active-tech" : "");
  [1, 2, 3].forEach(p => { spkEl("spk-part-" + p).className = "sm" + (spk.part === p ? " primary" : ""); });
  const partName = spk.part === 1 ? "Part 1 - Hỏi đáp ngắn" : spk.part === 2 ? "Part 2 - Nói dài theo cue card" : "Part 3 - Thảo luận chuyên sâu";
  const secs = spk.part === 1 ? 60 : spk.part === 2 ? 150 : 90;
  spk.maxSec = secs;
  spkEl("spk-meta").innerHTML = `<span class="spk-chip">${partName}</span><span class="spk-chip">Chủ đề: ${spkEsc(q.topic)}</span><span class="spk-chip">Gợi ý nói: tối thiểu ${q.min} từ, tối đa ${secs} giây</span>`;
  spkEl("spk-question").textContent = q.q;
  spkEl("spk-bullets").innerHTML = q.bullets ? "<div style='font-weight:800;font-size:0.85rem;margin-top:8px;'>You should say:</div><ul class='spk-bullets'>" + q.bullets.map(b => `<li>${spkEsc(b)}</li>`).join("") + "</ul>" : "";
  spkEl("spk-useful").innerHTML = "<b>Cụm gợi ý:</b> " + q.useful.map(u => `<i>${spkEsc(u)}</i>`).join(" &nbsp;|&nbsp; ");
  spkEl("spk-prep-btn").classList.toggle("hidden", spk.part !== 2);
  spkEl("spk-support-note").classList.toggle("hidden", spkSupported());
  spkRenderHistory();
}

function spkSetGroup(g) { spkAbort(); spk.group = g; spk.qIdx = 0; spkClearResult(); renderSpeakingPage(); }
function spkSetPart(p) { spkAbort(); spk.part = p; spk.qIdx = 0; spkClearResult(); renderSpeakingPage(); }
function spkNextQuestion() { spkAbort(); spk.qIdx++; spkClearResult(); renderSpeakingPage(); }
function spkSpeakQuestion() { const q = spkCurrentQ(); if (typeof speakText === "function") speakText(q.q, 0.95); }

function spkClearResult() {
  spkEl("spk-result").innerHTML = "";
  spkEl("spk-live").innerHTML = "<span class='interim'>Nhấn \"Bắt đầu nói\" rồi trả lời bằng tiếng Anh. Lời bạn nói sẽ hiện ở đây.</span>";
  spkEl("spk-timer").textContent = "00:00";
  spkEl("spk-typed").value = "";
}

function spkFmt(sec) { const m = Math.floor(sec / 60), s = Math.floor(sec % 60); return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0"); }

function spkRenderLive() {
  const done = spk.segs.map(s => spkEsc(s.text)).join(" ");
  const live = spk.interim ? ` <span class="interim">${spkEsc(spk.interim)}</span>` : "";
  spkEl("spk-live").innerHTML = (spk.active ? '<span class="spk-rec-dot"></span>' : "") + (done || live ? done + live : "<span class='interim'>Đang nghe... hãy nói to và rõ.</span>");
}

function spkToggleRecord() { if (spk.active) spkStop(); else spkStart(); }

function spkStart() {
  if (spk.active) return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { spkEl("spk-support-note").classList.remove("hidden"); return; }
  if (spk.prepId) { clearInterval(spk.prepId); spk.prepId = null; }
  spkEl("spk-result").innerHTML = "";
  spk.segs = []; spk.interim = ""; spk.curSegStart = null; spk.active = true; spk.manualStop = false; spk.finishing = false;
  spk.startTs = Date.now();
  const r = new SR();
  r.lang = "en-US"; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
  r.onresult = e => {
    const now = Date.now();
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i], alt = res[0];
      if (res.isFinal) {
        const t = (alt.transcript || "").trim();
        if (t) spk.segs.push({ text: t, conf: alt.confidence || 0, start: spk.curSegStart || now, end: now });
        spk.curSegStart = null;
      } else {
        interim += alt.transcript;
        if (spk.curSegStart == null) spk.curSegStart = now;
      }
    }
    spk.interim = interim;
    spkRenderLive();
  };
  r.onerror = e => {
    if (e.error === "not-allowed" || e.error === "service-not-allowed") {
      spk.active = false; spk.manualStop = true;
      spkEl("spk-live").innerHTML = "<span style='color:var(--danger);font-weight:800;'>Trình duyệt chưa được cấp quyền micro. Hãy bấm biểu tượng ổ khóa cạnh thanh địa chỉ và cho phép Microphone.</span>";
      spkUpdateRecButton();
    }
  };
  r.onend = () => {
    if (spk.active && !spk.manualStop) { try { r.start(); } catch (_) { } return; }
    spkFinish();
  };
  spk.recog = r;
  try { r.start(); } catch (_) { }
  spk.timerId = setInterval(() => {
    const sec = (Date.now() - spk.startTs) / 1000;
    spkEl("spk-timer").textContent = spkFmt(sec);
    if (sec >= spk.maxSec) spkStop();
  }, 250);
  spkUpdateRecButton();
  spkRenderLive();
}

function spkStop() {
  if (!spk.active) return;
  spk.manualStop = true;
  try { spk.recog.stop(); } catch (_) { }
  setTimeout(() => { if (spk.active) spkFinish(); }, 1800);
}

function spkAbort() {
  if (spk.prepId) { clearInterval(spk.prepId); spk.prepId = null; }
  if (!spk.active) return;
  spk.manualStop = true; spk.finishing = true; spk.active = false;
  try { spk.recog.abort(); } catch (_) { }
  if (spk.timerId) { clearInterval(spk.timerId); spk.timerId = null; }
  spkUpdateRecButton();
}

function spkUpdateRecButton() {
  const b = spkEl("spk-rec-btn");
  if (!b) return;
  b.textContent = spk.active ? "Dừng và chấm điểm" : "Bắt đầu nói";
  b.className = spk.active ? "" : "primary";
  if (spk.active) b.style.borderColor = "var(--danger)"; else b.style.borderColor = "";
}

function spkFinish() {
  if (spk.finishing) return;
  spk.finishing = true;
  spk.active = false;
  if (spk.timerId) { clearInterval(spk.timerId); spk.timerId = null; }
  if (spk.interim && spk.interim.trim()) {
    const now = Date.now();
    spk.segs.push({ text: spk.interim.trim(), conf: 0, start: spk.curSegStart || now, end: now });
    spk.interim = "";
  }
  spkUpdateRecButton();
  spkRenderLive();
  const text = spk.segs.map(s => s.text).join(" ");
  if (!text.trim()) {
    spkEl("spk-result").innerHTML = "<div class='spk-note'>Chưa nghe thấy giọng nói. Hãy kiểm tra micro rồi thử lại, hoặc gõ câu trả lời vào ô bên dưới để chấm.</div>";
    return;
  }
  spkGrade(text, { typed: false, segs: spk.segs });
}

function spkGradeTyped() {
  const text = spkEl("spk-typed").value.trim();
  if (!text) { alert("Hãy gõ hoặc dán câu trả lời tiếng Anh của bạn vào ô trước khi chấm."); return; }
  spkAbort();
  spkEl("spk-live").innerHTML = spkEsc(text);
  spkGrade(text, { typed: true, segs: [] });
}

function spkPrep() {
  if (spk.prepId) { clearInterval(spk.prepId); spk.prepId = null; spkEl("spk-timer").textContent = "00:00"; return; }
  let left = 60;
  spkEl("spk-timer").textContent = spkFmt(left);
  spkEl("spk-prep-btn").textContent = "Dừng chuẩn bị";
  spk.prepId = setInterval(() => {
    left--;
    spkEl("spk-timer").textContent = spkFmt(Math.max(0, left));
    if (left <= 0) { clearInterval(spk.prepId); spk.prepId = null; spkEl("spk-prep-btn").textContent = "Chuẩn bị 60 giây"; spkStart(); }
  }, 1000);
}

function spkHighlight(text, errors) {
  let html = "", pos = 0;
  errors.forEach(e => {
    html += spkEsc(text.slice(pos, e.start));
    html += `<mark class="spk-err" title="${spkEsc(e.msg)}">${spkEsc(text.slice(e.start, e.end))}</mark>`;
    pos = e.end;
  });
  return html + spkEsc(text.slice(pos));
}

function spkCritRow(name, sub, band, lines) {
  const pct = band === null ? 0 : Math.round(band / 9 * 100);
  return `
    <div class="spk-crit-row">
      <div class="spk-crit-top">
        <div class="spk-crit-name">${name}<small>${sub}</small></div>
        <div class="spk-crit-band">${band === null ? "N/A" : band.toFixed(1)}${band === null ? "" : ` <small style="font-size:0.74rem;color:var(--muted);">${spkBandLabel(band)}</small>`}</div>
      </div>
      <div class="spk-bar"><i style="width:${pct}%"></i></div>
      <ul>${lines.map(l => `<li>${l}</li>`).join("")}</ul>
    </div>`;
}

function spkGrade(text, meta) {
  const q = spkCurrentQ();
  const r = spkAnalyze(text, meta, q);
  const fb = spkFeedback(r);
  const x = r.raw;

  const stats = [
    [r.N, "Số từ"],
    [x.talkSec !== null ? spkFmt(x.talkSec) : "N/A", "Thời lượng nói"],
    [x.wpm !== null ? Math.round(x.wpm) : "N/A", "Từ/phút"],
    [x.wpm !== null ? x.pauses : "N/A", "Ngắt dài"],
    [x.fillerCount, "Từ đệm"],
    [r.errors.length, "Lỗi ngữ pháp"],
    [`${x.matched.length}/${x.need}`, "Từ khóa đúng đề"]
  ].map(s => `<div class="spk-stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");

  const errList = r.errors.length
    ? r.errors.map(e => `<div class="spk-err-item"><b>"${spkEsc(e.found)}"</b>${e.fix ? ` &rarr; <b style="color:var(--success);">${spkEsc(e.fix)}</b>` : ""}<br><span style="color:var(--muted);">${spkEsc(e.msg)}</span></div>`).join("")
    : "<div class='spk-note' style='margin-top:0;'>Không phát hiện lỗi ngữ pháp phổ biến nào.</div>";

  const tips = spkTips(r).map(t => `<li>${spkEsc(t)}</li>`).join("");
  const critCount = r.pron === null ? 3 : 4;

  spkEl("spk-result").innerHTML = `
    <div class="spk-overall">
      <div class="spk-ring"><b>${r.overall.toFixed(1)}</b><span>BAND</span></div>
      <div style="flex:1;min-width:220px;">
        <div style="font-size:1.12rem;font-weight:900;color:var(--pink-deep);">Điểm ước lượng Speaking: ${r.overall.toFixed(1)} / 9.0 (${spkBandLabel(r.overall)})</div>
        <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">
          Trung bình ${critCount} tiêu chí IELTS, làm tròn 0,5. Tiêu chí "Đúng trọng tâm" đạt <b>${r.rel.toFixed(1)}</b>${r.rel < 6 ? " nên điểm tổng bị giới hạn do trả lời chưa sát đề" : ""}.
        </div>
      </div>
    </div>

    <div class="spk-stats">${stats}</div>

    <div class="spk-crit">
      ${spkCritRow("Fluency &amp; Coherence", "Trôi chảy và mạch lạc", r.fc, fb.fc)}
      ${spkCritRow("Lexical Resource", "Vốn từ vựng", r.lr, fb.lr)}
      ${spkCritRow("Grammatical Range &amp; Accuracy", "Ngữ pháp: đa dạng và chính xác", r.gra, fb.gra)}
      ${spkCritRow("Pronunciation", "Phát âm", r.pron, fb.pr)}
      ${spkCritRow("Relevance", "Đúng trọng tâm câu hỏi (tiêu chí bổ sung)", r.rel, fb.rel)}
    </div>

    <h3 style="margin:20px 0 8px;font-size:1.05rem;color:var(--pink-deep);">Bài nói của bạn (lỗi ngữ pháp được gạch đỏ, rê chuột để xem giải thích)</h3>
    <div class="spk-live">${spkHighlight(r.text, r.errors)}</div>

    <h3 style="margin:18px 0 8px;font-size:1.05rem;color:var(--pink-deep);">Danh sách lỗi cần sửa</h3>
    ${errList}

    <h3 style="margin:18px 0 8px;font-size:1.05rem;color:var(--pink-deep);">3 việc nên làm để tăng band</h3>
    <ul style="margin:0;padding-left:20px;display:grid;gap:5px;font-size:0.9rem;">${tips}</ul>

    <div class="spk-note">
      Đây là bộ chấm tự động theo quy tắc (tốc độ nói, ngắt nghỉ, từ nối, độ đa dạng từ vựng, mẫu lỗi ngữ pháp phổ biến, độ rõ giọng và độ bám đề). Điểm mang tính tham khảo, không thay thế giám khảo IELTS thật.
    </div>`;

  try {
    const prof = getActiveProfile();
    prof.speakingHistory = prof.speakingHistory || [];
    prof.speakingHistory.push({ ts: new Date().toISOString(), part: q.part, topic: q.topic, band: r.overall, fc: r.fc, lr: r.lr, gra: r.gra, pron: r.pron, rel: r.rel, words: r.N });
    if (prof.speakingHistory.length > 30) prof.speakingHistory.shift();
    persistAll("Đã lưu điểm speaking");
  } catch (_) { }
  spkRenderHistory();
  spkEl("spk-result").scrollIntoView({ behavior: "smooth", block: "start" });
  return r;
}

function spkRenderHistory() {
  const el = spkEl("spk-history");
  if (!el) return;
  let list = [];
  try { list = (getActiveProfile().speakingHistory || []).slice(-6).reverse(); } catch (_) { }
  if (!list.length) { el.innerHTML = "<div style='color:var(--muted);font-size:0.86rem;'>Chưa có lần luyện nói nào được lưu.</div>"; return; }
  el.innerHTML = list.map(h => {
    const d = new Date(h.ts);
    const when = d.toLocaleDateString("vi-VN") + " " + d.toTimeString().slice(0, 5);
    return `<div class="spk-hist"><div><b>Part ${h.part}: ${spkEsc(h.topic)}</b><div style="color:var(--muted);font-size:0.76rem;">${when} • ${h.words} từ • FC ${h.fc} • LR ${h.lr} • GRA ${h.gra} • P ${h.pron === null ? "N/A" : h.pron} • Đúng đề ${h.rel}</div></div><div class="xp-pct-pill">Band ${Number(h.band).toFixed(1)}</div></div>`;
  }).join("");
}

window.spkAnalyze = spkAnalyze;
