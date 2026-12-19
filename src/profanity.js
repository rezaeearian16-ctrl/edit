'use strict';

// ============================================================================
// Comprehensive Persian + Arabic-variant + Pinglish + English Profanity Filter
// Protects Commander Names, Guest Logins, Profile Renames, & Live WebSocket Chat
// ============================================================================

const BAD_FA = [
  'کیر', 'کص', 'کسکش', 'کصکش', 'کسخل', 'کصخل', 'کسننه', 'کصننه', 'کسلیس', 'کصلیس',
  'کون', 'کونی', 'کونکش', 'کونده', 'جنده', 'قحبه', 'فاحشه', 'حرومزاده', 'حرامزاده',
  'مادرجنده', 'مادرکسه', 'مادرقهبه', 'پدرسگ', 'پدرسوخته', 'بیناموس', 'بیپدر', 'بیشرف',
  'دیوث', 'دیوس', 'جاکش', 'لاشی', 'عوضی', 'گوه', 'عنتر', 'بیشعور', 'احمق', 'خفهشو',
  'ننتو', 'ننهجنده', 'خایه', 'خایهمال', 'تخمی', 'بگام', 'بگایی', 'گایدم', 'گاییدم', 'گائیدم',
  'سکس', 'سکسی', 'پورن', 'ممه', 'شاش', 'جق', 'جقی', 'لجن', 'آشغال', 'اشغال', 'حرومی',
  'مادرتو', 'خواهرتو', 'زنتو', 'کیرم', 'کیرت', 'کصم', 'کسم', 'گوز', 'گوزو', 'شومبول',
  'دول', 'چوچول', 'اوبی', 'پفیوز', 'مادرخراب', 'تخمجن', 'فاک', 'بیچ', 'هیتلر'
];

const BAD_EN = [
  'fuck', 'fuk', 'fck', 'shit', 'bitch', 'btch', 'asshole', 'bastard', 'whore', 'slut',
  'dick', 'cock', 'pussy', 'cunt', 'nigger', 'nigga', 'faggot', 'fag', 'retard', 'porn',
  'sex', 'nude', 'hitler', 'nazi', 'rape', 'suckmy', 'motherfucker', 'mfker', 'boobs',
  'koon', 'kooni', 'koni', 'koskesh', 'koskhol', 'kosnanat', 'kiram', 'kiri', 'jende',
  'jendeh', 'ghahbe', 'haroomzade', 'haramzade', 'madarjende', 'pedarsag', 'binamoos',
  'dayoos', 'dayous', 'jakesh', 'lashi', 'goh', 'khayemal', 'gayidam', 'begam', 'sagpedar',
  'kose', 'kosam', 'kirto', 'obi', 'pofyooz', 'ashghal'
];

const RESERVED_NAMES = ['admin', 'administrator', 'moderator', 'system', 'support', 'ادمین', 'مدیریت', 'سیستم', 'پشتیبانی'];

function normalizeFa(text) {
  return String(text || '')
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u200C\u200D\u0640]/g, '')
    .replace(/[يئ]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FFa-zA-Z0-9]/g, '')
    .toLowerCase();
}

function normalizeEn(text) {
  return String(text || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[@4]/g, 'a')
    .replace(/[3]/g, 'e')
    .replace(/[1!|]/g, 'i')
    .replace(/[0]/g, 'o')
    .replace(/[$5]/g, 's')
    .replace(/[7]/g, 't')
    .replace(/[^a-z]/g, '');
}

function makeNameKey(name) {
  return normalizeFa(name);
}

function containsProfanity(raw) {
  const normFa = normalizeFa(raw);
  const collapsedFa = normFa.replace(/(.)\1{2,}/g, '$1$1');
  const singleFa = normFa.replace(/(.)\1+/g, '$1');

  for (const w of BAD_FA) {
    if (normFa.includes(w) || collapsedFa.includes(w) || singleFa.includes(w)) {
      return { flagged: true, matched: w, lang: 'fa' };
    }
  }

  const normEn = normalizeEn(raw);
  const collapsedEn = normEn.replace(/(.)\1+/g, '$1');
  for (const e of BAD_EN) {
    if (normEn.includes(e) || collapsedEn.includes(e)) {
      return { flagged: true, matched: e, lang: 'en' };
    }
  }
  return { flagged: false };
}

function checkCommanderName(raw, opts = {}) {
  const clean = String(raw || '').trim().replace(/\s+/g, ' ');
  const minLen = opts.minLen || 2;
  const maxLen = opts.maxLen || 18;

  if (clean.length < minLen) {
    return { ok: false, error: `نام فرمانده باید حداقل ${minLen} حرف باشد.` };
  }
  if (clean.length > maxLen) {
    return { ok: false, error: `نام فرمانده حداکثر ${maxLen} کاراکتر می‌تواند باشد.` };
  }
  if (!/[\u0600-\u06FFa-zA-Z]/.test(clean)) {
    return { ok: false, error: 'نام باید حداقل شامل حروف فارسی یا انگلیسی باشد.' };
  }
  if (/[^\u0600-\u06FFa-zA-Z0-9\u200C\s._-]/.test(clean)) {
    return { ok: false, error: 'لطفاً فقط از حروف فارسی، انگلیسی، عدد و خط تیره استفاده کنید.' };
  }

  const key = makeNameKey(clean);
  if (RESERVED_NAMES.includes(key)) {
    return { ok: false, error: 'این نام رزرو شده است؛ لطفاً نام دیگری انتخاب کنید.' };
  }

  const prof = containsProfanity(clean);
  if (prof.flagged) {
    return { ok: false, error: 'این نام مجاز نیست؛ لطفاً نام محترمانه انتخاب کنید.' };
  }

  return { ok: true, name: clean, key };
}

function censorChat(raw) {
  const text = String(raw || '').trim().slice(0, 320);
  if (!text) return { text: '', censored: false };

  // Token-level filtering first, plus whole-string obfuscation check
  const words = text.split(/(\s+)/);
  let censored = false;
  const filtered = words.map((tok) => {
    if (!tok.trim()) return tok;
    if (containsProfanity(tok).flagged) {
      censored = true;
      return '***';
    }
    return tok;
  }).join('');

  // Catch spaced-out obfuscation like "ک ی ر" or "f u c k"
  if (!censored && containsProfanity(text).flagged) {
    return { text: '*** [پیام نامناسب فیلتر شد] ***', censored: true };
  }

  return { text: filtered, censored };
}

module.exports = {
  checkCommanderName,
  containsProfanity,
  censorChat,
  makeNameKey
};
