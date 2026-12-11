/* =========================================================
   PARALLEL STUDIO — 멀티 에이전트 병렬 워크스페이스
   정적 HTML/CSS/Vanilla JS · 외부 요청 없음
   ========================================================= */
'use strict';

const STORE_KEY = 'parallelstudio.v1';

/* ───────────────────────── 아이콘 ───────────────────────── */
const ICON = {
  search: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13 13 3.4 3.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  file: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.2h6.6L15.8 7v9.8H5V3.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.4 10.5h5.2M7.4 13.2h3.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  chart: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.6 16.4h12.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><rect x="5" y="9.5" width="2.6" height="5" rx="0.8" fill="currentColor" opacity=".55"/><rect x="9" y="6" width="2.6" height="8.5" rx="0.8" fill="currentColor"/><rect x="13" y="11.4" width="2.6" height="3.1" rx="0.8" fill="currentColor" opacity=".55"/></svg>',
  spark: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.6l1.6 4.4 4.4 1.6-4.4 1.6L10 14.6 8.4 10.2 4 8.6l4.4-1.6L10 2.6Z" fill="currentColor" opacity=".9"/><path d="M15.4 13.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7.7-1.9Z" fill="currentColor" opacity=".5"/></svg>',
  sliders: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6.4h12M4 13.6h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="6.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="13" cy="13.6" r="1.9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.8 15 10l-9 6.2V3.8Z" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="5" width="10" height="10" rx="1.6" fill="currentColor"/></svg>',
  refresh: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.6 8.4A6 6 0 1 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M15.9 4.4v4h-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  copy: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.5 4.6H5.2a1 1 0 0 0-1 1v7.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  expand: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11.5 3.8h4.7v4.7M16.2 3.8l-5.4 5.4M8.5 16.2H3.8v-4.7M3.8 16.2l5.4-5.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dots: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4.6" cy="10" r="1.4" fill="currentColor"/><circle cx="10" cy="10" r="1.4" fill="currentColor"/><circle cx="15.4" cy="10" r="1.4" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.4 5.4l9.2 9.2M14.6 5.4l-9.2 9.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  duplicate: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6.6" y="6.6" width="8.2" height="8.2" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12.4 4.6H5.2v7.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  trash: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.2 6h11.6M8 6V4.4h4V6M5.8 6l.7 9.6h7L14.2 6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 9v4.4M10 6.6v.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  download: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.6v8.6M6.6 9.2 10 12.6l3.4-3.4M4 15.4h12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bolt: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11.2 2.8 5 11h4.2l-.8 6.2L15 9h-4.2l.4-6.2Z" fill="currentColor"/></svg>'
};

/* ───────────────────────── 설정 ───────────────────────── */
const TYPES = {
  research: { label: '리서치', color: '#8b7bff', icon: 'search', desc: '자료 조사·시장 파악' },
  doc:      { label: '문서 작성', color: '#4f8cff', icon: 'file',   desc: '리포트·기획서·대본' },
  data:     { label: '데이터 요약', color: '#2dd4bf', icon: 'chart', desc: '지표·표·인사이트' },
  idea:     { label: '코드·아이디어', color: '#f5b544', icon: 'spark', desc: '발상·구현안' },
  custom:   { label: '커스텀', color: '#f472b6', icon: 'sliders', desc: '자유 지시' }
};

const ROLES = ['리서처', '애널리스트', '전략가', '카피라이터', '에디터', '엔지니어', 'PM', '커스텀 역할'];

const FORMATS = {
  md: '마크다운 리포트',
  table: '표 중심 요약',
  bullets: '불릿 리스트',
  json: 'JSON 구조'
};

const STATUS_TEXT = { idle: '대기', running: '실행 중', done: '완료', stopped: '중단', error: '오류' };

const PRESETS = [
  {
    id: 'p1',
    name: '기업분석·요약·발표 대본',
    desc: '리서치 → 지표 요약 → 발표 스토리 → 리스크 검토',
    glyph: '01',
    agents: [
      {
        name: '기업 리서처', type: 'research', role: '리서처', format: 'md',
        prompt: '테이블로(가상 푸드테크 SaaS 기업)의 사업 구조와 최근 3개 분기 실적 흐름을 정리해줘. 표와 핵심 지표 중심으로, 추정치는 추정이라고 표시해.'
      },
      {
        name: '실적 요약가', type: 'data', role: '애널리스트', format: 'table',
        prompt: '매출 성장률·영업이익률·현금흐름을 3개 지표로 요약하고, 개선 신호와 악화 신호를 표로 나눠 정리해줘.'
      },
      {
        name: '발표 스토리텔러', type: 'doc', role: '에디터', format: 'md',
        prompt: '같은 내용을 5분 발표용 스토리로 바꿔줘. 도입-문제-근거-제안 순서로 슬라이드 5장 분량의 발표 대본과 각 장의 핵심 메시지를 써줘.'
      },
      {
        name: '리스크 검토자', type: 'custom', role: '전략가', format: 'bullets',
        prompt: '위 분석에서 빠진 리스크 3가지와 반론을 정리하고, 각 리스크를 미리 감지할 수 있는 조기 경보 지표를 제안해.'
      }
    ]
  },
  {
    id: 'p2',
    name: '콘텐츠 기획·카피·SNS',
    desc: '캠페인 기획 → 광고 카피 → SNS 게시물 → KPI 설계',
    glyph: '02',
    agents: [
      {
        name: '콘텐츠 전략가', type: 'idea', role: '전략가', format: 'md',
        prompt: '20대 직장인 대상 "아침 10분 스트레칭" 앱 출시 캠페인 아이디어 3개와 채널별 핵심 메시지를 기획해줘. 예산은 500만원 이하로 가정해.'
      },
      {
        name: '카피라이터', type: 'doc', role: '카피라이터', format: 'bullets',
        prompt: '같은 캠페인의 광고 헤드라인 5종과 서브 카피 1줄씩을 톤을 다르게 써줘. 과장 표현은 빼고 구체적인 장면으로 써.'
      },
      {
        name: 'SNS 매니저', type: 'doc', role: '에디터', format: 'md',
        prompt: '인스타그램 3개, 링크드인 1개, 스레드 2개 게시물을 작성해. 게시 시간대 추천과 해시태그 10개도 포함해.'
      },
      {
        name: '퍼포먼스 마케터', type: 'data', role: '애널리스트', format: 'table',
        prompt: '캠페인 KPI를 인지·유입·전환 단계로 나눠 표로 만들고, 500만원 예산을 채널별로 어떻게 배분할지 근거와 함께 제안해.'
      }
    ]
  },
  {
    id: 'p3',
    name: '일정·체크리스트·메일',
    desc: '주간 일정 → 준비 체크리스트 → 확정 메일 초안',
    glyph: '03',
    agents: [
      {
        name: '주간 플래너', type: 'doc', role: 'PM', format: 'table',
        prompt: '다음 주 화요일 오후 2시 고객사 방문 미팅을 기준으로 월~금 일정을 짜줘. 이동 시간과 준비 시간을 포함하고, 오전에는 집중 업무 블록을 넣어줘.'
      },
      {
        name: '오퍼레이션', type: 'custom', role: 'PM', format: 'bullets',
        prompt: '고객사 방문 미팅 준비 체크리스트를 담당자와 마감일이 포함된 표로 만들어줘. 자료·장비·동선·리허설로 나눠서.'
      },
      {
        name: '메일 라이터', type: 'doc', role: '에디터', format: 'md',
        prompt: '고객사에 보낼 일정 확정 메일 초안을 정중하고 간결하게 써줘. 제목, 본문, 서명 순서로. 방문 시간과 준비물 확인 요청을 포함해.'
      }
    ]
  }
];

/* ───────────────────────── 유틸 ───────────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const uid = () => 'a_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clone = (v) => JSON.parse(JSON.stringify(v));
const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const nowStamp = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}. ${p(d.getHours())}:${p(d.getMinutes())}`;
};
const fileStamp = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
};
const fmtSec = (ms) => (ms / 1000).toFixed(1) + 's';
const fmtNum = (n) => Number(n || 0).toLocaleString('ko-KR');

/* ──────────────── 마크다운 (지원 서브셋) ──────────────── */
function mdInline(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
}

function mdToHtml(src) {
  const lines = String(src || '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  const isTableRow = (l) => /^\s*\|.*\|\s*$/.test(l);
  const isTableSep = (l) => /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(l) && l.includes('-');

  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*$/.test(line)) { i++; continue; }

    if (/^```/.test(line.trim())) {
      i++;
      const buf = [];
      while (i < lines.length && !/^```/.test(lines[i].trim())) { buf.push(lines[i]); i++; }
      i++;
      out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
      continue;
    }

    if (isTableRow(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const parseRow = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const head = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) { rows.push(parseRow(lines[i])); i++; }
      out.push('<table><thead><tr>' + head.map((h) => `<th>${mdInline(h)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map((r) => '<tr>' + r.map((c) => `<td>${mdInline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table>');
      continue;
    }

    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const lv = h[1].length;
      out.push(`<h${lv}>${mdInline(h[2])}</h${lv}>`);
      i++;
      continue;
    }

    if (/^\s*(---|\*\*\*)\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    if (/^\s*>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
      out.push('<blockquote>' + buf.map(mdInline).join('<br>') + '</blockquote>');
      continue;
    }

    const taskRe = /^(\s*)[-*]\s+\[( |x|X)\]\s+(.*)$/;
    if (taskRe.test(line)) {
      const items = [];
      while (i < lines.length && taskRe.test(lines[i])) {
        const m = taskRe.exec(lines[i]);
        items.push(`<li class="task"><input type="checkbox" disabled ${m[2].toLowerCase() === 'x' ? 'checked' : ''}> ${mdInline(m[3])}</li>`);
        i++;
      }
      out.push('<ul>' + items.join('') + '</ul>');
      continue;
    }

    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      let html = ordered ? '<ol>' : '<ul>';
      while (i < lines.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[i]) && !taskRe.test(lines[i])) {
        const raw = lines[i];
        const indent = /^\s{2,}/.test(raw);
        const text = raw.replace(/^\s*(?:[-*]|\d+\.)\s+/, '');
        html += (indent ? '<li class="sub">' : '<li>') + mdInline(text) + '</li>';
        i++;
      }
      html += ordered ? '</ol>' : '</ul>';
      out.push(html);
      continue;
    }

    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^```/.test(lines[i].trim()) &&
      !/^(#{1,4})\s+/.test(lines[i]) && !/^\s*(?:[-*]|\d+\.)\s+/.test(lines[i]) &&
      !isTableRow(lines[i]) && !/^\s*>\s?/.test(lines[i]) && !/^\s*(---|\*\*\*)\s*$/.test(lines[i])) {
      buf.push(lines[i]);
      i++;
    }
    if (buf.length) out.push('<p>' + buf.map(mdInline).join('<br>') + '</p>');
    else i++;
  }
  return out.join('');
}

/* ───────────────────────── 시드 난수 ───────────────────────── */
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const STOP_WORDS = new Set(('해줘 해주세요 정리해 정리하고 만들어 만들어줘 작성해 써줘 분석해 요약해 표로 함께 기준 대한 대해 그리고 또한 이번 위 내용 같은 다음 우리 회사 고객 사용자 위한 통해 하고 하는 것을 수 있는 더 잘 좀 부탁드립니다 포함 중심 기준으로 대로 있는지 그것 저것 이것').split(' '));

function keywordsOf(prompt) {
  const words = String(prompt || '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  const uniq = [...new Set(words)];
  return uniq.length ? uniq : ['핵심 지표', '사용자 반응', '실행 속도'];
}

function topicOf(prompt) {
  let s = String(prompt || '').trim().split(/[\n.!?。]/)[0].trim();
  s = s.replace(/(을|를|에 대해|관해)?\s*(정리해줘|정리해|만들어줘|만들어|작성해줘|작성해|써줘|분석해줘|분석해|비교해줘|제안해줘|뽑아줘|짜줘|기획해줘)\s*$/, '').trim();
  if (!s) return '이번 요청';
  return s.length > 46 ? s.slice(0, 46) + '…' : s;
}

/* ───────────────────────── 결과 생성기 (시뮬레이션) ───────────────────────── */
function roleLens(role) {
  const map = {
    '리서처': '근거와 출처를 먼저 세우고 해석은 뒤에 붙였습니다.',
    '애널리스트': '수치와 판단을 분리해, 확인된 값과 추정을 구분했습니다.',
    '전략가': '선택지를 나란히 놓고 실행 순서까지 정리했습니다.',
    '카피라이터': '장면이 떠오르는 표현만 남기고 상투적인 수사를 걷어냈습니다.',
    '에디터': '읽는 사람의 시간을 기준으로 문장을 짧게 다듬었습니다.',
    '엔지니어': '구현 가능한 단위로 쪼개고, 먼저 붙일 수 있는 것부터 적었습니다.',
    'PM': '담당과 마감을 기준으로 일정과 준비물을 정리했습니다.',
    '커스텀 역할': '요청을 그대로 분해해 항목별로 답했습니다.'
  };
  return map[role] || map['커스텀 역할'];
}

const pctStr = (v) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + '%';

function buildBlocks(agent, ctx) {
  const { kw, topic, rnd, pick } = ctx;
  const k = (n) => kw[n % kw.length];
  const type = agent.type;
  const promptLower = (agent.prompt || '').toLowerCase();

  if (type === 'research') {
    return {
      summary: [
        `**핵심 변수** — ${k(0)}`,
        `**현재 판단** — ${k(1)} 흐름은 완만한 개선 구간`,
        `**다음 확인** — ${k(2)} 관련 1차 자료 2건`
      ],
      sections: [
        { h: '1. 시장 스냅샷', table: { head: ['구분', '관찰 내용', '신뢰도'], rows: [
          ['시장 규모', `${k(0)} 중심으로 전년 대비 ${pctStr(8 + rnd() * 9)} 성장(추정)`, '중간'],
          ['성장 동력', `${k(1)} 수요 확대, 신규 채널 진입`, '높음'],
          ['경쟁 구도', '상위 3사 집중도 유지, 하위권 순위 변동', '중간'],
          ['비용 구조', `${k(2)} 비중 상승, 고정비 부담 확대`, '낮음']
        ] } },
        { h: '2. 주요 발견', list: [
          `**${k(0)}** — 최근 3개 분기 지표가 같은 방향으로 움직였습니다. 단일 분기 수치보다 추세를 먼저 보세요.`,
          `**${k(1)}** — 도입 사례는 늘었지만 단가가 함께 낮아졌습니다. 매출보다 마진을 먼저 확인해야 합니다.`,
          `**${k(2)}** — 공개 자료가 아직 적습니다. 추정치와 확정치를 구분해 표기했습니다.`
        ] },
        { h: '3. 시사점', list: [
          '단기: 확인 가능한 지표 2개만 남기고 나머지는 가설로 표시',
          `중기: ${k(1)} 관련 파트너십 후보 3곳 리스트업`,
          "판단 근거는 '관찰 → 해석 → 가설' 순서로 분리해 기록"
        ] },
        { h: '참고 자료', list: [
          '1차: 공시·IR 자료 (확정치)',
          '2차: 산업 리포트 2건 (추정치, 2026)',
          '3차: 현장 인터뷰 메모 (정성)'
        ] }
      ]
    };
  }

  if (type === 'data') {
    const rows = [
      ['매출 성장률', pctStr(9 + rnd() * 8), '전분기 대비', '개선'],
      ['영업이익률', (8 + rnd() * 6).toFixed(1) + '%', '전년 동기 +1.2%p', '유지'],
      ['현금흐름', pctStr(4 + rnd() * 12), '영업활동 기준', '개선'],
      ['재구매율', (38 + rnd() * 14).toFixed(1) + '%', '90일 기준', '주의'],
      [' CAC 회수 기간', (7 + rnd() * 6).toFixed(1) + '개월', '채널 평균', '악화']
    ];
    return {
      summary: [
        `**좋아지는 지표** — ${k(0)}·현금흐름`,
        `**지켜볼 지표** — ${k(1)} (반등 폭이 작음)`,
        `**나빠지는 지표** — ${k(2)} 관련 비용`
      ],
      sections: [
        { h: '1. 핵심 지표', table: { head: ['지표', '현재', '비교 기준', '판단'], rows } },
        { h: '2. 추이 해석', list: [
          `성장률과 마진이 함께 오르는 구간입니다. 다만 개선 폭의 절반은 ${k(0)} 단가 인상 효과로 보입니다.`,
          `${k(1)}는 2개 분기째 횡보입니다. 추세로 보기에는 아직 이릅니다.`,
          `현금흐름 개선은 비용 이연 영향이 섞여 있습니다. 다음 분기 확인이 필요합니다.`
        ] },
        { h: '3. 이상 신호', list: [
          `재구매율이 성장률보다 먼저 꺾이는 패턴 — ${pick(['2분기 연속', '3개월 연속', '최근 4주'])} 관찰`,
          `채널별 CAC 편차 확대 (상위 채널 대비 2.1배)`
        ] },
        { h: '4. 권장 액션', list: [
          '지표 5개 중 3개만 대시보드에 남기고 나머지는 월간으로 이동',
          `${k(2)} 비용 항목을 별도 라인으로 분리해 추적`,
          '다음 실적 발표 전까지 가설 2개를 검증할 인터뷰 5건 진행'
        ] }
      ]
    };
  }

  if (type === 'doc') {
    const isMail = /메일|이메일|회신|답장/.test(promptLower);
    const isCopy = /카피|헤드라인|슬로건|문구/.test(promptLower);

    if (isMail) {
      return {
        summary: [
          '**목적** — 일정 확정과 준비물 확인을 한 번에',
          '**길이** — 본문 6문장 이내',
          '**톤** — 정중하지만 결론은 첫 문단에'
        ],
        sections: [
          { h: '제목', list: ['[일정 확정] 12월 16일(화) 14:00 방문 미팅 안내'] },
          { h: '본문', paragraphs: [
            `${k(0)} 담당자님, 안녕하세요. 지난 통화에서 논의한 방문 일정을 아래와 같이 확정해 안내드립니다.`,
            `일시: 12월 16일(화) 14:00 ~ 15:00 / 장소: ${k(1)} 본사 3층 회의실\n참석: 저희 쪽 2명(기획·개발), ${k(0)} 담당자님 외 1~2명`,
            `당일에는 ${k(2)} 관련 현황 공유와 도입 범위 조정을 30분씩 나눠 진행하려 합니다. 사전에 공유가 필요한 자료가 있으면 12월 13일(토)까지 회신 부탁드립니다.`,
            '일정 변경이 필요하시면 이 메일에 회신 주시면 바로 조정하겠습니다. 감사합니다.'
          ] },
          { h: '서명', paragraphs: ['{보내는 사람 이름}\n{소속} · {연락처}'] }
        ]
      };
    }
    if (isCopy) {
      return {
        summary: [
          '**톤 축** — 다정함 / 단호함 / 유머 / 사실 / 감각',
          '**공통 원칙** — 숫자나 장면 하나를 반드시 넣기',
          '**금지** — 최고, 완벽, 무조건 같은 단정 표현'
        ],
        sections: [
          { h: '헤드라인 5종', numbered: [
            `${k(0)}, 딱 10분이면 충분해요`,
            `출근 전 10분, 하루가 달라지는 시간`,
            '허리 아픈 당신을 위한 가장 현실적인 선택',
            `${k(1)} 없이도 만들 수 있는 아침 루틴`,
            '일어나자마자 하는 스트레칭, 이렇게 하세요'
          ] },
          { h: '서브 카피', list: [
            '하루 10분, 의자 하나면 됩니다.',
            `${k(2)}까지 고려한 12가지 동작.`,
            '첫 주에 82%가 3일 이상 이어갔어요.',
            '알림은 조용히, 기록은 알아서.',
            '오늘의 10분이 내일의 컨디션을 바꿉니다.'
          ] },
          { h: '검토 메모', list: [
            '3번 카피는 타깃을 좁히는 대신 반응이 강합니다. A/B 테스트 후보로 적합합니다.',
            "5번은 '무조건'류 표현 대신 구체적 동작을 제시해 리스크가 낮습니다."
          ] }
        ]
      };
    }
    return {
      summary: [
        `**문서 목적** — ${topic}`,
        '**구조** — 결론 → 근거 → 실행의 3단 구성',
        '**분량** — A4 2장, 표 1개, 체크리스트 1개'
      ],
      sections: [
        { h: '1. 배경', paragraphs: [
          `${k(0)} 관련 요청이 늘면서 정리가 필요해졌습니다. 현재는 자료가 여러 곳에 흩어져 있고, 판단 기준이 사람마다 다릅니다.`,
          `이 문서는 ${k(1)}에 대한 판단을 한 곳에 모으고, 다음 회의에서 바로 결정할 수 있는 형태로 만드는 것을 목표로 합니다.`
        ] },
        { h: '2. 본문', list: [
          `**현황** — ${k(0)} 지표는 최근 3개월간 완만한 상승, 다만 표본이 적어 단정은 이릅니다.`,
          `**쟁점** — ${k(1)}를 지금 확장할지, ${k(2)} 안정화를 먼저 할지가 핵심 선택지입니다.`,
          '**제안** — 2주간 소규모 검증 후, 결과에 따라 확장 여부를 결정합니다.'
        ] },
        { h: '3. 실행 일정', table: { head: ['단계', '기간', '담당', '산출물'], rows: [
          ['정리', 'D+2', '기획', '현황 표 1장'],
          ['검증', 'D+3 ~ D+9', '개발·운영', '테스트 결과 요약'],
          ['결정', 'D+12', '리드', '확장 여부 결정문']
        ] } },
        { h: '4. 마무리', paragraphs: [
          '결정에 필요한 것은 세 가지입니다. 지표 2개, 비용 1개, 그리고 되돌릴 수 있는지 여부. 이 세 가지가 확인되면 다음 단계로 넘어가도 좋습니다.'
        ] }
      ]
    };
  }

  if (type === 'idea') {
    const ideas = [
      { title: `${k(0)} 모먼트 만들기`, target: '아침에 시간이 없는 20~30대', steps: ['출근길 1분 루틴으로 앱 진입 유도', '첫 주 완주 시 작은 보상 제공', '완주 데이터를 다음 캠페인 소재로 재활용'], tag: '임팩트 높음 · 비용 낮음' },
      { title: `${k(1)} 챌린지 캠페인`, target: '동료와 함께 시작하고 싶은 직장인', steps: ['팀 단위 신청 페이지 제작', '7일 인증 템플릿 배포', '우수 팀 사례를 인터뷰 콘텐츠로 제작'], tag: '임팩트 높음 · 비용 중간' },
      { title: `${k(2)} 제휴 번들`, target: '이미 습관 앱을 쓰는 사용자', steps: ['파트너 2곳과 교차 프로모션', '공동 랜딩 페이지 1장', '성과 측정은 신규 설치 기준'], tag: '임팩트 중간 · 비용 낮음' }
    ];
    return {
      summary: [
        '**3안 공통 전략** — 거창한 기능보다 시작 장면을 좁히기',
        '**우선 실행** — 2안(챌린지), 제작 비용 대비 확산이 빠름',
        '**피해야 할 것** — 기능 나열형 소개, 근거 없는 수치'
      ],
      sections: [
        { h: '1. 아이디어 3안', ideas },
        { h: '2. 구현 메모', code: { lang: 'js', text:
`// 챌린지 참여 흐름 스케치
async function joinChallenge(userId, teamId) {
  const team = await getTeam(teamId);
  if (team.members.length >= team.capacity) throw new Error('정원 초과');

  await addMember(teamId, userId);
  await scheduleReminder(userId, { days: 7, hour: 8 }); // 매일 08:00
  return { teamId, joinedAt: Date.now(), streakGoal: 7 };
}` } },
        { h: '3. 우선순위', table: { head: ['아이디어', '임팩트', '난이도', '다음 단계'], rows: [
          [ideas[0].title, '높음', '낮음', '랜딩 문구 A/B'],
          [ideas[1].title, '높음', '중간', '팀 신청 페이지'],
          [ideas[2].title, '중간', '낮음', '파트너 2곳 컨택']
        ] } }
      ]
    };
  }

  /* custom */
  return {
    summary: [
      `**요청 재정의** — ${topic}`,
      '**판단 기준** — 효과, 비용, 되돌릴 수 있는지',
      '**결론** — 작게 시작해 2주 안에 검증'
    ],
    sections: [
      { h: '핵심 포인트', list: [
        `${k(0)}는 지금 바로 확인 가능한 항목입니다. 먼저 데이터 3개를 모아 주세요.`,
        `${k(1)}는 이해관계자 합의가 먼저입니다. 결정권자 1명과 기준을 맞추면 나머지가 빨라집니다.`,
        `${k(2)}는 나중에 붙여도 됩니다. 지금 넣으면 오히려 검증이 느려집니다.`
      ] },
      { h: '체크리스트', tasks: [
        ['요청 범위를 한 문장으로 합의', true],
        ['필요한 데이터 3개 확보', true],
        ['실행 담당과 마감 지정', false],
        ['2주 후 리뷰 일정 잡기', false]
      ] },
      { h: '리스크', list: [
        '범위가 넓어지면 검증이 무기한 미뤄질 수 있습니다. 이번 주 결정 범위를 문서로 남기세요.',
        '수치가 예상과 다를 때 되돌릴 수 있도록, 되돌리는 비용을 먼저 계산해 두세요.'
      ] },
      { h: '다음 단계', numbered: [
        '오늘: 범위 1문장 확정',
        '이번 주: 데이터 3개 수집, 담당 지정',
        '다음 주: 결과 공유 및 확장/중단 결정'
      ] }
    ]
  };
}

function blocksToMarkdown(agent, blocks, ctx) {
  const lines = [];
  lines.push('## 핵심 요약');
  lines.push('');
  blocks.summary.forEach((s) => lines.push(`- ${s}`));
  lines.push('');

  blocks.sections.forEach((sec) => {
    lines.push(`## ${sec.h}`);
    lines.push('');
    if (sec.table) {
      lines.push('| ' + sec.table.head.join(' | ') + ' |');
      lines.push('| ' + sec.table.head.map(() => '---').join(' | ') + ' |');
      sec.table.rows.forEach((r) => lines.push('| ' + r.join(' | ') + ' |'));
      lines.push('');
    }
    if (sec.paragraphs) {
      sec.paragraphs.forEach((p) => { lines.push(p); lines.push(''); });
    }
    if (sec.list) {
      sec.list.forEach((item) => lines.push(`- ${item}`));
      lines.push('');
    }
    if (sec.numbered) {
      sec.numbered.forEach((item, n) => lines.push(`${n + 1}. ${item}`));
      lines.push('');
    }
    if (sec.tasks) {
      sec.tasks.forEach(([t, done]) => lines.push(`- [${done ? 'x' : ' '}] ${t}`));
      lines.push('');
    }
    if (sec.code) {
      lines.push('```' + sec.code.lang);
      lines.push(sec.code.text);
      lines.push('```');
      lines.push('');
    }
    if (sec.ideas) {
      sec.ideas.forEach((idea, n) => {
        lines.push(`### ${n + 1}안. ${idea.title}`);
        lines.push('');
        lines.push(`- **타깃** — ${idea.target}`);
        lines.push(`- **실행** — ${idea.steps.join(' → ')}`);
        lines.push(`- **평가** — ${idea.tag}`);
        lines.push('');
      });
    }
  });
  return lines.join('\n').replace(/\n{3,}/g, '\n\n');
}

function blocksToBullets(blocks) {
  const lines = [];
  lines.push('**핵심 요약**');
  blocks.summary.forEach((s) => lines.push(`- ${s}`));
  lines.push('');
  blocks.sections.forEach((sec) => {
    lines.push(`**${sec.h}**`);
    if (sec.table) {
      sec.table.rows.forEach((r) => lines.push(`- ${r[0]} — ${r.slice(1).join(' · ')}`));
    }
    (sec.list || []).forEach((item) => lines.push(`- ${item}`));
    (sec.numbered || []).forEach((item, n) => lines.push(`${n + 1}. ${item}`));
    (sec.tasks || []).forEach(([t, done]) => lines.push(`- [${done ? 'x' : ' '}] ${t}`));
    (sec.paragraphs || []).forEach((p) => lines.push(`- ${p.replace(/\n/g, ' ')}`));
    (sec.ideas || []).forEach((idea, n) => {
      lines.push(`${n + 1}. **${idea.title}** — ${idea.target}`);
      idea.steps.forEach((st, si) => lines.push(`   - ${si + 1}) ${st}`));
    });
    if (sec.code) lines.push('- 구현 스케치는 JSON 형식에서 확인하세요.');
    lines.push('');
  });
  return lines.join('\n').trim();
}

function blocksToTable(blocks) {
  const rows = [];
  blocks.summary.forEach((s, n) => rows.push([`요약 ${n + 1}`, s.replace(/\*\*/g, '')]));
  blocks.sections.forEach((sec) => {
    if (sec.table) {
      sec.table.rows.forEach((r) => rows.push([r[0], r.slice(1).filter(Boolean).join(' · ')]));
    } else if (sec.list) {
      rows.push([sec.h, sec.list[0].replace(/\*\*/g, '')]);
      sec.list.slice(1).forEach((li, n) => rows.push([`${sec.h} ${n + 2}`, li.replace(/\*\*/g, '')]));
    } else if (sec.paragraphs) {
      rows.push([sec.h, sec.paragraphs[0].replace(/\n/g, ' ')]);
    } else if (sec.tasks) {
      rows.push([sec.h, sec.tasks.map(([t, d]) => `${d ? '☑' : '☐'} ${t}`).join(' / ')]);
    } else if (sec.ideas) {
      sec.ideas.forEach((idea) => rows.push([idea.title, `${idea.target} · ${idea.tag}`]));
    }
  });
  const lines = ['| 항목 | 내용 |', '| --- | --- |'];
  rows.forEach(([a, b]) => lines.push(`| ${a} | ${String(b).replace(/\|/g, '·')} |`));
  lines.push('');
  lines.push('**바로 할 일**');
  lines.push('');
  const last = blocks.sections[blocks.sections.length - 1];
  (last.list || last.numbered || last.tasks?.map(([t]) => t) || ['담당과 마감을 정하고 2주 뒤 리뷰']).slice(0, 3)
    .forEach((t) => lines.push(`- ${String(t).replace(/\*\*/g, '')}`));
  return lines.join('\n');
}

function blocksToJson(agent, blocks, ctx) {
  const obj = {
    agent: agent.name,
    role: agent.role,
    type: agent.type,
    topic: ctx.topic,
    generated_at: new Date().toISOString(),
    summary: blocks.summary.map((s) => s.replace(/\*\*/g, '')),
    sections: blocks.sections.map((sec) => ({
      heading: sec.h,
      ...(sec.table ? { table: { columns: sec.table.head, rows: sec.table.rows } } : {}),
      ...(sec.list ? { points: sec.list.map((s) => s.replace(/\*\*/g, '')) } : {}),
      ...(sec.numbered ? { ordered: sec.numbered } : {}),
      ...(sec.tasks ? { checklist: sec.tasks.map(([t, d]) => ({ item: t, done: !!d })) } : {}),
      ...(sec.ideas ? { ideas: sec.ideas.map((i) => ({ title: i.title, target: i.target, steps: i.steps })) } : {})
    })),
    confidence: Number((0.78 + (ctx.rnd() * 0.16)).toFixed(2))
  };
  return '```json\n' + JSON.stringify(obj, null, 2) + '\n```';
}

function verificationNote(agent, ctx) {
  const conf = 84 + Math.round(ctx.rnd() * 12);
  return [
    '## 검증 노트',
    '',
    `- [x] 요청 항목 ${3 + (ctx.rnd() > 0.5 ? 1 : 0)}/${3 + (ctx.rnd() > 0.5 ? 1 : 0)} 반영`,
    `- [x] 출력 형식 확인 — ${FORMATS[agent.format]}`,
    '- [x] 사실과 추정 구분 표기',
    `- 신뢰도 ${conf}% · 재실행하면 다른 각도로 다시 생성됩니다.`
  ].join('\n');
}

function generateOutput(agent) {
  const prompt = (agent.prompt || '').trim();
  const kw = keywordsOf(prompt);
  const seed = hashSeed(agent.id + '|' + prompt + '|' + agent.role + '|' + (agent.runs || 0));
  const rnd = mulberry32(seed);
  const ctx = {
    kw, rnd,
    topic: topicOf(prompt),
    promptShort: (prompt || '지시사항 없음').replace(/\s+/g, ' ').slice(0, 110) + (prompt.length > 110 ? '…' : ''),
    pick: (arr) => arr[Math.floor(rnd() * arr.length)]
  };
  const blocks = buildBlocks(agent, ctx);
  let body;
  if (agent.format === 'json') body = blocksToJson(agent, blocks, ctx);
  else if (agent.format === 'table') body = blocksToTable(blocks);
  else if (agent.format === 'bullets') body = blocksToBullets(blocks);
  else body = blocksToMarkdown(agent, blocks, ctx);

  const head = `> 요청 · ${ctx.promptShort}`;
  const lens = roleLens(agent.role);
  return [head, '', body, '', '---', '', verificationNote(agent, ctx), '', `*${lens}*`].join('\n');
}

/* ───────────────────────── 상태 ───────────────────────── */
const state = {
  agents: [],
  theme: (document.documentElement.getAttribute('data-theme') === 'light') ? 'light' : 'dark',
  mode: 'sim',
  api: { key: '', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
  mobileView: 'board',
  reportTab: 'all'
};

const cardEls = new Map();
let saveTimer = null;

function makeAgent(data) {
  return Object.assign({
    id: uid(),
    name: '새 에이전트',
    type: 'custom',
    role: '커스텀 역할',
    prompt: '',
    format: 'md',
    status: 'idle',
    resultMode: 'sim',
    stage: 0,
    progress: 0,
    elapsed: 0,
    result: '',
    error: '',
    runs: 0,
    startedAt: 0,
    finishedAt: 0
  }, data);
}

function defaultAgents() {
  return PRESETS[0].agents.map((a) => makeAgent(Object.assign({}, a)));
}

function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      const payload = {
        v: 1,
        theme: state.theme,
        mode: state.mode,
        api: state.api,
        agents: state.agents.map((a) => ({
          id: a.id, name: a.name, type: a.type, role: a.role, prompt: a.prompt, format: a.format,
          status: a.status === 'running' ? 'stopped' : a.status,
          resultMode: a.resultMode || 'sim',
          stage: a.stage, progress: a.progress, elapsed: a.elapsed,
          result: a.result, error: a.error, runs: a.runs
        }))
      };
      localStorage.setItem(STORE_KEY, JSON.stringify(payload));
    } catch (e) { /* 저장 공간 부족 등은 조용히 무시 */ }
  }, 180);
}

function load() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { saved = null; }
  if (!saved || !Array.isArray(saved.agents) || !saved.agents.length) {
    state.agents = defaultAgents();
    return;
  }
  if (saved.theme === 'light' || saved.theme === 'dark') state.theme = saved.theme;
  if (saved.mode === 'live' || saved.mode === 'sim') state.mode = saved.mode;
  if (saved.api && typeof saved.api === 'object') {
    state.api = {
      key: typeof saved.api.key === 'string' ? saved.api.key : '',
      baseUrl: saved.api.baseUrl || 'https://api.openai.com/v1',
      model: saved.api.model || 'gpt-4o-mini'
    };
  }
  state.agents = saved.agents.map((a) => {
    const agent = makeAgent({
      id: a.id || uid(),
      name: a.name || '에이전트',
      type: TYPES[a.type] ? a.type : 'custom',
      role: ROLES.includes(a.role) ? a.role : (a.role || '커스텀 역할'),
      prompt: a.prompt || '',
      format: FORMATS[a.format] ? a.format : 'md',
      status: STATUS_TEXT[a.status] ? a.status : 'idle',
      resultMode: a.resultMode === 'live' ? 'live' : 'sim',
      stage: Number(a.stage) || 0,
      progress: Number(a.progress) || 0,
      elapsed: Number(a.elapsed) || 0,
      result: a.result || '',
      error: a.error || '',
      runs: Number(a.runs) || 0
    });
    if (agent.status === 'running') {
      agent.status = 'stopped';
      agent.result = agent.result || '';
    }
    return agent;
  });
}

/* ───────────────────────── 렌더 ───────────────────────── */
const els = {};

function statusClass(s) { return `status status--${s}`; }

function renderSidebar() {
  els.presetList.innerHTML = PRESETS.map((p, idx) => `
    <button class="preset-item" data-preset="${p.id}" title="${esc(p.name)} 프리셋 불러오기">
      <span class="preset-glyph">${p.glyph}</span>
      <span class="preset-text">
        <span class="preset-name">${esc(p.name)}</span>
        <span class="preset-desc">${esc(p.desc)}</span>
      </span>
    </button>`).join('');

  els.presetDropdown.innerHTML = `
    <div class="dropdown-head">업무 프리셋 불러오기</div>
    ${PRESETS.map((p) => `
      <button type="button" data-preset="${p.id}" role="menuitem">
        <span class="preset-glyph">${p.glyph}</span>
        <span class="preset-text">
          <span class="preset-name">${esc(p.name)}</span>
          <span class="preset-desc">${esc(p.desc)}</span>
        </span>
        <span class="dd-key">${p.agents.length}개</span>
      </button>`).join('')}`;

  const live = state.mode === 'live';
  els.modeChip.classList.toggle('is-live', live);
  els.modeChip.innerHTML = `<span class="mode-chip-dot"></span>${live ? 'Live API' : '시뮬레이션'}`;
  els.modeCard.classList.toggle('is-live', live);
  els.modeCardTitle.textContent = live ? 'Live API 모드' : '시뮬레이션 모드';
  els.modeCardDesc.textContent = live ? (state.api.model || '모델 미설정') : 'API 키 없이 바로 실행';
}

function renderStats() {
  const total = state.agents.length;
  const running = state.agents.filter((a) => a.status === 'running').length;
  const done = state.agents.filter((a) => a.status === 'done').length;
  const idle = state.agents.filter((a) => a.status === 'idle').length;
  const chars = state.agents.reduce((n, a) => n + (a.result ? a.result.length : 0), 0);

  els.agentCount.textContent = total;
  els.navBoardCount.textContent = total;
  els.navReportCount.textContent = state.agents.filter((a) => a.result).length;
  els.ssDone.textContent = done;
  els.ssRunning.textContent = running;
  els.ssChars.textContent = chars > 999 ? (chars / 1000).toFixed(1) + 'k' : chars;

  els.headStats.innerHTML = [
    `<span class="stat-chip"><span class="stat-dot"></span>전체 <b>${total}</b></span>`,
    `<span class="stat-chip stat-chip--run"><span class="stat-dot"></span>실행 중 <b>${running}</b></span>`,
    `<span class="stat-chip stat-chip--done"><span class="stat-dot"></span>완료 <b>${done}</b></span>`,
    `<span class="stat-chip stat-chip--idle"><span class="stat-dot"></span>대기 <b>${idle}</b></span>`
  ].join('');

  const withResult = state.agents.filter((a) => a.result).length;
  els.clearBtn.disabled = !state.agents.some((a) => a.result || a.error);
  const avg = total ? Math.round(state.agents.reduce((n, a) => n + (a.progress || 0), 0) / total) : 0;
  const agg = els.aggregate;
  if (running > 0 || withResult > 0) {
    agg.hidden = false;
    els.aggMeta.textContent = `${done} / ${total} 완료`;
    els.aggFill.style.width = avg + '%';
    els.aggPct.textContent = avg + '%';
    els.aggMeter.setAttribute('aria-valuenow', String(avg));
  } else {
    agg.hidden = true;
  }
}

function cardHTML(a) {
  const t = TYPES[a.type];
  return `
  <article class="card ${a.status === 'running' ? 'is-running' : ''} ${a.status === 'done' ? 'is-done' : ''} ${a.status === 'error' ? 'is-error' : ''} ${a.status === 'stopped' ? 'is-stopped' : ''} ${a.result ? 'has-result' : ''}" data-id="${a.id}" data-type="${a.type}" style="--type-color:${t.color}">
    <div class="card-top">
      <div class="type-badge" title="${esc(t.label)}">${ICON[t.icon]}</div>
      <div class="card-title-wrap">
        <input class="card-name" value="${esc(a.name)}" aria-label="에이전트 이름" maxlength="40" spellcheck="false">
        <div class="card-sub"><span class="sub-type">${esc(t.label)}</span><span class="sep">·</span><span class="sub-role">${esc(a.role)}</span></div>
      </div>
      <span class="${statusClass(a.status)}">${STATUS_TEXT[a.status]}</span>
      <div class="card-menu-wrap">
        <button class="kebab" aria-label="카드 메뉴" aria-haspopup="menu" aria-expanded="false">${ICON.dots}</button>
        <div class="card-menu" hidden role="menu">
          <button type="button" data-act="duplicate">${ICON.duplicate} 복제</button>
          <button type="button" data-act="clear">${ICON.refresh} 결과 지우기</button>
          <button type="button" data-act="delete" class="danger">${ICON.trash} 삭제</button>
        </div>
      </div>
    </div>

    <div class="card-fields">
      <div class="field">
        <span class="field-label">역할</span>
        <div class="select-wrap">
          <select class="role-select" aria-label="역할">
            ${ROLES.map((r) => `<option value="${esc(r)}" ${r === a.role ? 'selected' : ''}>${esc(r)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="field">
        <span class="field-label">출력 형식</span>
        <div class="select-wrap">
          <select class="format-select" aria-label="출력 형식">
            ${Object.entries(FORMATS).map(([k, v]) => `<option value="${k}" ${k === a.format ? 'selected' : ''}>${esc(v)}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="prompt-field">
      <span class="field-label">지시사항 <span class="prompt-count">${(a.prompt || '').length}</span></span>
      <textarea class="prompt-input" rows="3" placeholder="이 에이전트에게 무엇을 시킬까요? 구체적으로 적을수록 결과가 좋아집니다." aria-label="지시사항">${esc(a.prompt)}</textarea>
    </div>

    <div class="card-run">
      <div class="stages" aria-label="진행 단계">
        <span class="stage ${a.stage === 0 && a.status === 'running' ? 'is-active' : (a.stage > 0 || a.status === 'done' ? 'is-done' : '')}">분석</span>
        <span class="stage ${a.stage === 1 && a.status === 'running' ? 'is-active' : (a.stage > 1 || a.status === 'done' ? 'is-done' : '')}">초안</span>
        <span class="stage ${a.stage === 2 && a.status === 'running' ? 'is-active' : (a.status === 'done' ? 'is-done' : '')}">검증</span>
      </div>
      <div class="run-meta">
        <span class="timer">${a.elapsed ? fmtSec(a.elapsed) : '0.0s'}</span>
        <button class="btn-run ${a.status === 'running' ? 'is-stop' : ''}" data-act="run">
          ${a.status === 'running' ? ICON.stop + '중단' : (a.status === 'done' || a.status === 'stopped' || a.status === 'error' ? ICON.refresh + '재실행' : ICON.play + '실행')}
        </button>
      </div>
    </div>
    <div class="meter"><i style="width:${a.progress}%"></i></div>

    <div class="card-result" ${(!a.result && !a.error) ? 'hidden' : ''}>
      <div class="result-head">
        <span class="result-label">결과</span>
        <span class="sim-badge" ${(a.resultMode || 'sim') === 'sim' ? '' : 'hidden'}>SIMULATED</span>
        <span class="result-meta">${a.error ? '오류' : (a.result ? fmtNum(a.result.length) + '자' : '')} ${a.status === 'done' ? '· ' + fmtSec(a.elapsed) : ''}</span>
        <span class="result-actions">
          <button class="mini-btn" data-act="copy" title="복사" aria-label="결과 복사">${ICON.copy}</button>
          <button class="mini-btn" data-act="open" title="리포트에서 보기" aria-label="리포트에서 보기">${ICON.expand}</button>
        </span>
      </div>
      <div class="result-body md"></div>
      <div class="result-more"><button type="button" data-act="open">통합 리포트에서 전체 보기 →</button></div>
    </div>
  </article>`;
}

function renderBoard() {
  cardEls.clear();
  els.board.innerHTML = state.agents.map(cardHTML).join('');
  state.agents.forEach((a) => {
    const root = els.board.querySelector(`.card[data-id="${a.id}"]`);
    const refs = {
      root,
      status: root.querySelector('.status'),
      timer: root.querySelector('.timer'),
      runBtn: root.querySelector('.btn-run'),
      meter: root.querySelector('.meter i'),
      stages: Array.from(root.querySelectorAll('.stage')),
      result: root.querySelector('.card-result'),
      resultBody: root.querySelector('.result-body'),
      resultMeta: root.querySelector('.result-meta'),
      promptCount: root.querySelector('.prompt-count'),
      simBadge: root.querySelector('.sim-badge'),
      subRole: root.querySelector('.sub-role')
    };
    cardEls.set(a.id, refs);
    paintCard(a, { full: true });
  });
  reflectMobileView();
  updateEmpty();
  renderStats();
}

function updateEmpty() {
  const empty = state.agents.length === 0;
  els.emptyBoard.hidden = !empty;
  els.board.hidden = empty;
  if (empty) {
    const h = els.emptyBoard.querySelector('h2');
    const p = els.emptyBoard.querySelector('p');
    h.textContent = '보드가 비어 있습니다';
    p.textContent = '에이전트 카드를 추가하거나, 업무 프리셋으로 시작해 보세요.';
  }
}

function paintCard(a, opts = {}) {
  const refs = cardEls.get(a.id);
  if (!refs) return;
  const root = refs.root;
  root.classList.toggle('is-running', a.status === 'running');
  root.classList.toggle('is-done', a.status === 'done');
  root.classList.toggle('is-stopped', a.status === 'stopped');
  root.classList.toggle('is-error', a.status === 'error');
  root.classList.toggle('has-result', !!a.result || !!a.error);

  refs.status.className = statusClass(a.status);
  refs.status.textContent = STATUS_TEXT[a.status];
  refs.timer.textContent = fmtSec(a.elapsed || 0);
  refs.meter.style.width = Math.max(0, Math.min(100, a.progress || 0)) + '%';

  const runHtml = a.status === 'running'
    ? ICON.stop + '중단'
    : (a.status === 'done' || a.status === 'stopped' || a.status === 'error' ? ICON.refresh + '재실행' : ICON.play + '실행');
  if (refs.runBtn.dataset.label !== runHtml) {
    refs.runBtn.innerHTML = runHtml;
    refs.runBtn.dataset.label = runHtml;
    refs.runBtn.classList.toggle('is-stop', a.status === 'running');
  }

  if (refs.simBadge) refs.simBadge.hidden = (a.resultMode || 'sim') !== 'sim';

  const running = a.status === 'running';
  refs.stages.forEach((el, idx) => {
    let cls = 'stage';
    if (running) cls += idx === a.stage ? ' is-active' : (idx < a.stage ? ' is-done' : '');
    else if (a.status === 'done' || a.status === 'stopped' || a.status === 'error') cls += idx <= a.stage ? ' is-done' : '';
    el.className = cls;
  });

  const hasResult = !!a.result || !!a.error;
  refs.result.hidden = !hasResult;
  if (opts.full) renderResult(a);
}

let resultPaintAt = new Map();

function renderResult(a, force = false) {
  const refs = cardEls.get(a.id);
  if (!refs || (!a.result && !a.error)) return;
  const now = performance.now();
  const last = resultPaintAt.get(a.id) || 0;
  if (!force && a.status === 'running' && now - last < 180) return;
  resultPaintAt.set(a.id, now);

  if (a.error) {
    refs.resultBody.innerHTML = `<div class="error-note"><b>실행 오류</b>${esc(a.error)}</div>`;
  } else {
    let html = mdToHtml(a.result);
    if (a.status === 'running') html += '<span class="stream-caret"></span>';
    refs.resultBody.innerHTML = html;
    if (a.status === 'running') refs.resultBody.scrollTop = refs.resultBody.scrollHeight;
  }
  const chars = a.result ? fmtNum(a.result.length) + '자' : '';
  refs.resultMeta.textContent = `${a.error ? '오류' : chars}${a.status === 'done' ? ' · ' + fmtSec(a.elapsed) : ''}`;
  refs.result.hidden = false;
  refs.root.classList.add('has-result');
  const bodyEl = refs.resultBody;
  bodyEl.classList.toggle('has-overflow', !!a.result && bodyEl.scrollHeight > bodyEl.clientHeight + 4);
}

function paintRuntime(a) {
  const refs = cardEls.get(a.id);
  if (!refs) return;
  refs.timer.textContent = fmtSec(a.elapsed || 0);
  refs.meter.style.width = Math.max(0, Math.min(100, a.progress || 0)) + '%';
  refs.stages.forEach((el, idx) => {
    let cls = 'stage';
    if (a.status === 'running') cls += idx === a.stage ? ' is-active' : (idx < a.stage ? ' is-done' : '');
    else if (a.status === 'done' || a.status === 'stopped' || a.status === 'error') cls += idx <= a.stage ? ' is-done' : '';
    el.className = cls;
  });
  renderStats();
}

/* ───────────────────────── 실행 엔진 ───────────────────────── */
function startRun(agent) {
  if (agent.status === 'running') return Promise.resolve();
  agent.status = 'running';
  agent.stage = 0;
  agent.progress = 0;
  agent.result = '';
  agent.error = '';
  agent.elapsed = 0;
  agent.startedAt = Date.now();
  agent.finishedAt = 0;
  agent.runs = (agent.runs || 0) + 1;
  agent.resultMode = state.mode;
  paintCard(agent, { full: true });
  renderStats();
  save();
  return state.mode === 'live' ? runLive(agent) : runSimulated(agent);
}

function finishRun(agent, status) {
  agent.status = status;
  agent.progress = 100;
  agent.stage = 2;
  agent.elapsed = agent.elapsed || (Date.now() - (agent.startedAt || Date.now()));
  agent.finishedAt = Date.now();
  const refs = cardEls.get(agent.id);
  if (refs) refs.root.classList.remove('is-running');
  paintCard(agent, { full: true });
  renderResult(agent, true);
  if (refs && refs.resultBody) refs.resultBody.scrollTop = 0;
  renderStats();
  save();
  if (agent._resolve) { const r = agent._resolve; agent._resolve = null; r(); }
}

function runSimulated(agent) {
  const full = generateOutput(agent);
  agent.fullText = full;
  const duration = 2600 + Math.random() * 2900 + (agent.type === 'doc' ? 400 : 0);
  const started = performance.now();

  return new Promise((resolve) => {
    agent._resolve = resolve;
    const step = () => {
      if (agent.status !== 'running') {
        clearInterval(agent._iv);
        agent._iv = null;
        if (agent._resolve) { const r = agent._resolve; agent._resolve = null; r(); }
        return;
      }
      const p = Math.min(1, (performance.now() - started) / duration);
      agent.elapsed = Math.round(performance.now() - started);
      agent.progress = Math.round(p * 100);
      agent.stage = p < 0.26 ? 0 : (p < 0.74 ? 1 : 2);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const chars = Math.max(1, Math.floor(full.length * eased));
      agent.result = full.slice(0, chars);
      paintRuntime(agent);
      renderResult(agent);
      if (p >= 1) {
        clearInterval(agent._iv);
        agent._iv = null;
        agent.result = full;
        agent.chars = full.length;
        finishRun(agent, 'done');
      }
    };
    agent._iv = setInterval(step, 90);
    step();
  });
}

const SYSTEM_PROMPT = (agent) => [
  '당신은 병렬 워크스페이스의 작업 에이전트입니다.',
  `역할: ${agent.role}.`,
  `출력 형식: ${FORMATS[agent.format]}.`,
  '한국어로 작성하고, 지시사항에 없는 내용은 추측임을 밝히세요.',
  '결과는 바로 읽고 쓸 수 있는 형태로만 출력하세요.'
].join(' ');

function runLive(agent) {
  const api = state.api;
  const ctrl = new AbortController();
  agent._ctrl = ctrl;
  const started = performance.now();

  return new Promise((resolve) => {
    agent._resolve = resolve;

    (async () => {
      try {
        if (!api.key) throw new Error('API 키가 없습니다. API 설정에서 키를 입력해 주세요.');
        const base = String(api.baseUrl || '').replace(/\/+$/, '');
        if (!/^https?:\/\//.test(base)) throw new Error('Base URL은 http(s)로 시작해야 합니다.');

        const res = await fetch(base + '/chat/completions', {
          method: 'POST',
          signal: ctrl.signal,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + api.key
          },
          body: JSON.stringify({
            model: api.model || 'gpt-4o-mini',
            stream: true,
            temperature: 0.7,
            messages: [
              { role: 'system', content: SYSTEM_PROMPT(agent) },
              { role: 'user', content: agent.prompt || '주어진 역할에 맞는 예시 결과를 작성해 주세요.' }
            ]
          })
        });

        if (!res.ok) {
          let detail = '';
          try { detail = (await res.text()).slice(0, 180); } catch (e) { /* ignore */ }
          throw new Error(`API ${res.status} ${res.statusText}${detail ? ' · ' + detail : ''}`);
        }

        if (res.body && res.body.getReader) {
          const reader = res.body.getReader();
          const dec = new TextDecoder();
          let buf = '';
          const timer = setInterval(() => {
            agent.elapsed = Math.round(performance.now() - started);
            agent.progress = Math.min(94, Math.round(6 + agent.result.length / 14));
            paintRuntime(agent);
          }, 120);
          agent._timer = timer;

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            const parts = buf.split('\n\n');
            buf = parts.pop();
            for (const part of parts) {
              for (const line of part.split('\n')) {
                const trimmed = line.trim();
                if (!trimmed.startsWith('data:')) continue;
                const data = trimmed.slice(5).trim();
                if (!data || data === '[DONE]') continue;
                try {
                  const json = JSON.parse(data);
                  const delta = json.choices && json.choices[0] && json.choices[0].delta
                    ? (json.choices[0].delta.content || '') : '';
                  if (delta) {
                    if (agent.stage === 0) agent.stage = 1;
                    agent.result += delta;
                    renderResult(agent);
                  }
                } catch (e) { /* 부분 청크 무시 */ }
              }
            }
          }
          clearInterval(timer);
        } else {
          const text = await res.text();
          try {
            const json = JSON.parse(text);
            agent.result = (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || text;
          } catch (e) {
            agent.result = text;
          }
          renderResult(agent);
        }

        agent.stage = 2;
        agent.elapsed = Math.round(performance.now() - started);
        agent.progress = 97;
        paintRuntime(agent);
        await sleep(320);
        if (agent.status !== 'running') { if (agent._resolve) { agent._resolve(); agent._resolve = null; } return; }
        agent.result = (agent.result || '').trim() || '_모델이 빈 응답을 반환했습니다._';
        finishRun(agent, 'done');
      } catch (err) {
        if (agent._timer) clearInterval(agent._timer);
        if (err && err.name === 'AbortError') {
          agent.status = 'stopped';
          agent.elapsed = Math.round(performance.now() - started);
          agent.progress = Math.min(agent.progress, 99);
          paintCard(agent, { full: true });
          renderStats();
          save();
        } else {
          agent.status = 'error';
          agent.error = (err && err.message) ? err.message : '요청에 실패했습니다.';
          agent.elapsed = Math.round(performance.now() - started);
          paintCard(agent, { full: true });
          renderResult(agent, true);
          renderStats();
          save();
        }
        if (agent._resolve) { const r = agent._resolve; agent._resolve = null; r(); }
      }
    })();
  });
}

function stopAgent(agent) {
  if (agent.status !== 'running') return;
  if (agent._iv) { clearInterval(agent._iv); agent._iv = null; }
  if (agent._timer) { clearInterval(agent._timer); agent._timer = null; }
  if (agent._ctrl) { try { agent._ctrl.abort(); } catch (e) { /* ignore */ } agent._ctrl = null; }
  agent.elapsed = agent.startedAt ? Date.now() - agent.startedAt : agent.elapsed;
  agent.status = 'stopped';
  agent.progress = Math.min(agent.progress, 99);
  paintCard(agent, { full: true });
  renderResult(agent, true);
  renderStats();
  save();
  if (agent._resolve) { const r = agent._resolve; agent._resolve = null; r(); }
}

function runAll() {
  const targets = state.agents.filter((a) => a.status !== 'running');
  if (!targets.length) {
    toast(state.agents.length ? '이미 모든 에이전트가 실행 중입니다' : '실행할 에이전트가 없습니다');
    return;
  }
  if (state.mode === 'live' && !state.api.key) {
    toast('Live API 모드에는 API 키가 필요합니다', { type: 'err' });
    openSettings();
    return;
  }
  const t0 = performance.now();
  toast(`${targets.length}개 에이전트를 병렬로 실행합니다`, { type: 'ok' });
  const runs = targets.map((a, idx) => new Promise((resolve) => {
    setTimeout(() => { startRun(a).then(resolve); }, idx * 120);
  }));
  Promise.all(runs).then(() => {
    const ok = targets.filter((a) => a.status === 'done').length;
    const failed = targets.filter((a) => a.status === 'error' || a.status === 'stopped').length;
    const total = fmtSec(performance.now() - t0);
    if (failed === 0) toast(`${ok}개 에이전트 작업 완료 · 총 ${total}`, { type: 'ok' });
    else toast(`${ok}개 완료 · ${failed}개 중단/오류 · 총 ${total}`, { type: 'err' });
  });
}

function runOne(id) {
  const agent = state.agents.find((a) => a.id === id);
  if (!agent) return;
  if (agent.status === 'running') { stopAgent(agent); return; }
  if (state.mode === 'live' && !state.api.key) {
    toast('Live API 모드에는 API 키가 필요합니다', { type: 'err' });
    openSettings();
    return;
  }
  startRun(agent);
}

/* ───────────────────────── 리포트 ───────────────────────── */
function shiftHeadings(md, by = 1) {
  return String(md || '').split('\n').map((line) => {
    const m = /^(#{1,4})\s+(.*)$/.exec(line);
    if (!m) return line;
    const lv = Math.min(4, m[1].length + by);
    return '#'.repeat(lv) + ' ' + m[2];
  }).join('\n');
}

function resultModeLabel() {
  const modes = [...new Set(state.agents.filter((a) => a.result).map((a) => a.resultMode || 'sim'))];
  if (modes.length > 1) return '혼합 (시뮬레이션 + Live API)';
  if (!modes.length) return state.mode === 'live' ? 'Live API' : '시뮬레이션';
  if (modes[0] === 'live') return 'Live API' + (state.api.model ? ' (' + state.api.model + ')' : '');
  return '시뮬레이션 (데모 데이터)';
}

function reportMarkdown(agents) {
  const done = agents.filter((a) => a.result && !a.error);
  const lines = [];
  lines.push('# 병렬 실행 리포트');
  lines.push('');
  lines.push(`- 생성 시각: ${nowStamp()}`);
  lines.push(`- 모드: ${resultModeLabel()}`);
  lines.push(`- 에이전트: ${agents.length}개 · 완료 ${done.length}`);
  lines.push(`- 총 생성 글자: ${fmtNum(done.reduce((n, a) => n + a.result.length, 0))}자`);
  lines.push('');
  lines.push('---');
  lines.push('');
  agents.forEach((a, i) => {
    lines.push(`## ${i + 1}. ${a.name}`);
    lines.push('');
    lines.push(`> 역할 ${a.role} · ${FORMATS[a.format]} · ${a.status === 'done' ? fmtSec(a.elapsed) : STATUS_TEXT[a.status]}`);
    lines.push('');
    if (a.error) {
      lines.push(`**오류** — ${a.error}`);
    } else if (a.result) {
      lines.push(shiftHeadings(a.result, 1));
    } else {
      lines.push('_아직 결과가 없습니다._');
    }
    lines.push('');
    lines.push('---');
    lines.push('');
  });
  return lines.join('\n').trim() + '\n';
}

function reportSectionHTML(a, index) {
  const t = TYPES[a.type];
  const meta = a.status === 'done' ? `${fmtSec(a.elapsed)} · ${fmtNum(a.result.length)}자` : STATUS_TEXT[a.status];
  let body;
  if (a.error) body = `<div class="error-note"><b>실행 오류</b>${esc(a.error)}</div>`;
  else if (a.result) body = `<div class="md">${mdToHtml(a.result)}</div>`;
  else body = `<div class="report-empty" style="padding:26px 8px"><p>아직 결과가 없습니다. 보드에서 이 에이전트를 실행해 보세요.</p></div>`;
  return `
    <section class="report-block" data-agent="${a.id}">
      <div class="report-section-head">
        <span class="type-badge" style="--type-color:${t.color}">${ICON[t.icon]}</span>
        <span class="report-section-title">${index != null ? (index + 1) + '. ' : ''}${esc(a.name)}</span>
        <span class="status ${statusClass(a.status).split(' ')[1]}">${STATUS_TEXT[a.status]}</span>
        <span class="report-section-meta">${esc(a.role)} · ${esc(FORMATS[a.format])} · ${meta}</span>
      </div>
      ${body}
    </section>`;
}

function openReport(tabId = 'all') {
  state.reportTab = tabId;
  const agents = state.agents;
  const doneCount = agents.filter((a) => a.result && !a.error).length;
  const html = `
  <div class="overlay" data-close="1"></div>
  <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="reportTitle">
    <div class="dialog-head">
      <div class="dialog-title-wrap">
        <div class="dialog-title" id="reportTitle">통합 리포트 <span class="meta-pill">${doneCount} / ${agents.length} 완료</span></div>
        <div class="dialog-sub">완료된 에이전트 결과를 한 문서로 모았습니다. 복사하거나 .md 파일로 내려받으세요.</div>
      </div>
      <button class="dialog-close" data-close="1" aria-label="닫기">${ICON.close}</button>
    </div>
    <div class="report-tabs" role="tablist" aria-label="리포트 탭">
      <button class="rtab ${state.reportTab === 'all' ? 'is-active' : ''}" data-rtab="all" role="tab" aria-selected="${state.reportTab === 'all'}">전체 통합 <span class="tab-count">${agents.length}</span></button>
      ${agents.map((a) => `<button class="rtab ${state.reportTab === a.id ? 'is-active' : ''}" data-rtab="${a.id}" data-st="${a.status}" role="tab" aria-selected="${state.reportTab === a.id}"><span class="tab-dot"></span>${esc(a.name)}</button>`).join('')}
    </div>
    <div class="dialog-body report-body" id="reportBody"></div>
    <div class="dialog-foot">
      <span class="foot-info">${esc(nowStamp())} · ${esc(resultModeLabel())}</span>
      <span class="spacer"></span>
      <button class="btn btn-ghost" data-report-copy>${ICON.copy} 마크다운 복사</button>
      <button class="btn btn-ghost" data-report-download>${ICON.download} .md 다운로드</button>
      <button class="btn btn-primary" data-close="1">닫기</button>
    </div>
  </div>`;

  els.modalRoot.innerHTML = html;
  els.modalRoot.hidden = false;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('modal-open');
  lastFocus = document.activeElement;

  paintReportTab();

  const dialog = els.modalRoot.querySelector('.dialog');
  dialog.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-rtab]');
    if (tabBtn) {
      state.reportTab = tabBtn.dataset.rtab;
      $$('.rtab', els.modalRoot).forEach((b) => {
        const on = b.dataset.rtab === state.reportTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      paintReportTab();
      return;
    }
    if (e.target.closest('[data-report-copy]')) {
      const md = reportMarkdown(currentReportAgents());
      copyText(md).then(() => toast('리포트 마크다운을 복사했습니다', { type: 'ok' }));
      return;
    }
    if (e.target.closest('[data-report-download]')) {
      downloadMarkdown(reportMarkdown(currentReportAgents()));
      return;
    }
    if (e.target.closest('[data-close]')) closeModal();
    if (e.target.closest('[data-goto-board]')) { closeModal(); }
  });
  els.modalRoot.querySelector('.dialog-close').focus({ preventScroll: true });
}

function currentReportAgents() {
  if (state.reportTab === 'all') return state.agents;
  return state.agents.filter((a) => a.id === state.reportTab);
}

function paintReportTab() {
  const body = $('#reportBody', els.modalRoot);
  if (!body) return;
  const agents = currentReportAgents();
  const anyResult = state.agents.some((a) => a.result);

  if (!state.agents.length) {
    body.innerHTML = `<div class="report-empty"><h3>리포트가 비어 있습니다</h3><p>먼저 보드에 에이전트를 추가하고 실행해 주세요.</p><button class="btn btn-primary" data-goto-board>보드로 돌아가기</button></div>`;
    return;
  }

  if (!anyResult) {
    body.innerHTML = `<div class="report-empty"><h3>아직 완료된 결과가 없습니다</h3><p>“전체 병렬 실행”을 누르면 에이전트들이 동시에 작업하고, 완료된 결과가 여기에 모입니다.</p><button class="btn btn-primary" data-goto-board>보드로 돌아가기</button></div>`;
    return;
  }

  if (state.reportTab === 'all') {
    body.innerHTML = `
      <div class="report-meta-row">
        <span class="meta-pill">${esc(nowStamp())}</span>
        <span class="meta-pill">${esc(resultModeLabel())}</span>
        <span class="meta-pill">에이전트 ${agents.length}</span>
        <span class="meta-pill">완료 ${agents.filter((a) => a.result).length}</span>
        <span class="meta-pill">총 ${fmtNum(agents.reduce((n, a) => n + (a.result ? a.result.length : 0), 0))}자</span>
      </div>
      ${agents.map((a, i) => reportSectionHTML(a, i)).join('<hr style="border:0;border-top:1px solid var(--line);margin:20px 0">')}`;
  } else {
    const a = agents[0];
    if (!a) { body.innerHTML = ''; return; }
    body.innerHTML = reportSectionHTML(a, null);
  }
}

function downloadMarkdown(md) {
  try {
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `parallel-studio-report-${fileStamp()}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast('.md 파일로 내려받았습니다', { type: 'ok' });
  } catch (e) {
    toast('다운로드에 실패했습니다', { type: 'err' });
  }
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) { /* ignore */ }
  ta.remove();
  return text;
}

/* ───────────────────────── 설정 모달 ───────────────────────── */
function openSettings() {
  const api = state.api;
  const html = `
  <div class="overlay" data-close="1"></div>
  <div class="dialog dialog--narrow" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
    <div class="dialog-head">
      <div class="dialog-title-wrap">
        <div class="dialog-title" id="settingsTitle">API 설정</div>
        <div class="dialog-sub">시뮬레이션으로 바로 써보고, 필요할 때 내 키로 실제 모델을 연결하세요.</div>
      </div>
      <button class="dialog-close" data-close="1" aria-label="닫기">${ICON.close}</button>
    </div>
    <div class="dialog-body">
      <div class="mode-options">
        <label class="mode-option">
          <input type="radio" name="mode" value="sim" ${state.mode === 'sim' ? 'checked' : ''}>
          <span class="mode-option-body">
            <span class="mo-title">시뮬레이션 <span class="mo-badge">기본</span></span>
            <span class="mo-desc">키 없이 즉시 실행. 단계별 스트리밍과 구조화된 결과를 그대로 체험합니다.</span>
          </span>
        </label>
        <label class="mode-option">
          <input type="radio" name="mode" value="live" ${state.mode === 'live' ? 'checked' : ''}>
          <span class="mode-option-body">
            <span class="mo-title">Live API</span>
            <span class="mo-desc">내 OpenAI 호환 엔드포인트로 실제 호출. 카드가 Promise.all로 병렬 실행됩니다.</span>
          </span>
        </label>
      </div>

      <div class="settings-fields" id="liveFields" ${state.mode === 'live' ? '' : 'hidden'}>
        <div class="sfield">
          <label for="apiBase">Base URL <span class="hint">OpenAI 호환</span></label>
          <input class="input mono" id="apiBase" type="url" value="${esc(api.baseUrl)}" placeholder="https://api.openai.com/v1" spellcheck="false">
        </div>
        <div class="sfield">
          <label for="apiModel">모델</label>
          <input class="input mono" id="apiModel" type="text" value="${esc(api.model)}" placeholder="gpt-4o-mini" spellcheck="false">
        </div>
        <div class="sfield">
          <label for="apiKey">API Key <span class="hint">이 브라우저에만 저장</span></label>
          <div class="input-row">
            <input class="input mono" id="apiKey" type="password" value="${esc(api.key)}" placeholder="sk-..." autocomplete="off" spellcheck="false">
            <button class="reveal-btn" type="button" data-reveal>보기</button>
          </div>
        </div>
        <div class="settings-status" id="settingsStatus"></div>
      </div>

      <div class="settings-note">
        ${ICON.info}
        <span>키는 <b>localStorage</b>에만 저장되고 위 Base URL로만 전송됩니다. 서버나 다른 곳으로 보내지 않습니다. 공용 PC에서는 사용 후 키를 지워 주세요.</span>
      </div>
    </div>
    <div class="dialog-foot">
      <button class="btn btn-ghost" data-test-conn ${state.mode === 'live' ? '' : 'disabled'}>연결 테스트</button>
      <span class="spacer"></span>
      <button class="btn btn-ghost" data-close="1">취소</button>
      <button class="btn btn-primary" data-save-settings>설정 저장</button>
    </div>
  </div>`;

  els.modalRoot.innerHTML = html;
  els.modalRoot.hidden = false;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('modal-open');
  lastFocus = document.activeElement;

  const fields = $('#liveFields', els.modalRoot);
  const testBtn = els.modalRoot.querySelector('[data-test-conn]');
  $$('input[name="mode"]', els.modalRoot).forEach((radio) => {
    radio.addEventListener('change', () => {
      const live = radio.value === 'live' && radio.checked;
      fields.hidden = !live;
      testBtn.disabled = !live;
    });
  });

  els.modalRoot.querySelector('[data-reveal]').addEventListener('click', (e) => {
    const input = $('#apiKey', els.modalRoot);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    e.currentTarget.textContent = show ? '숨기기' : '보기';
  });

  testBtn.addEventListener('click', async () => {
    const status = $('#settingsStatus', els.modalRoot);
    const base = $('#apiBase', els.modalRoot).value.trim().replace(/\/+$/, '');
    const key = $('#apiKey', els.modalRoot).value.trim();
    if (!base || !key) {
      status.className = 'settings-status err';
      status.textContent = 'Base URL과 API 키를 먼저 입력해 주세요.';
      return;
    }
    status.className = 'settings-status';
    status.textContent = '연결 확인 중…';
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 9000);
    try {
      const res = await fetch(base + '/models', { headers: { Authorization: 'Bearer ' + key }, signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) {
        status.className = 'settings-status ok';
        status.textContent = `연결 성공 · HTTP ${res.status}`;
      } else {
        status.className = 'settings-status err';
        status.textContent = `응답 HTTP ${res.status} · 키 또는 Base URL을 확인하세요.`;
      }
    } catch (err) {
      clearTimeout(t);
      status.className = 'settings-status err';
      status.textContent = '연결 실패 · 주소와 네트워크(CORS 포함)를 확인하세요.';
    }
  });

  els.modalRoot.querySelector('[data-save-settings]').addEventListener('click', () => {
    const mode = (els.modalRoot.querySelector('input[name="mode"]:checked') || {}).value || 'sim';
    state.mode = mode;
    state.api = {
      baseUrl: $('#apiBase', els.modalRoot).value.trim() || 'https://api.openai.com/v1',
      model: $('#apiModel', els.modalRoot).value.trim() || 'gpt-4o-mini',
      key: $('#apiKey', els.modalRoot).value.trim()
    };
    save();
    renderSidebar();
    renderBoard();
    closeModal();
    toast(mode === 'live' ? 'Live API 모드로 전환했습니다' : '시뮬레이션 모드로 전환했습니다', { type: 'ok' });
  });

  els.modalRoot.querySelector('.dialog-close').focus({ preventScroll: true });
}

/* ───────────────────────── 모달 공통 ───────────────────────── */
let lastFocus = null;

function closeModal() {
  if (els.modalRoot.hidden) return;
  els.modalRoot.hidden = true;
  els.modalRoot.innerHTML = '';
  document.body.style.overflow = '';
  document.body.classList.remove('modal-open');
  if (lastFocus && typeof lastFocus.focus === 'function') {
    try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  lastFocus = null;
}

/* ───────────────────────── 토스트 ───────────────────────── */
function toast(message, opts = {}) {
  const el = document.createElement('div');
  el.className = 'toast ' + (opts.type || '');
  el.innerHTML = `<span class="toast-dot"></span><span class="toast-msg">${esc(message)}</span>`;
  if (opts.action) {
    const btn = document.createElement('button');
    btn.className = 'toast-action';
    btn.textContent = opts.action;
    btn.addEventListener('click', () => {
      opts.onAction && opts.onAction();
      dismiss();
    });
    el.appendChild(btn);
  }
  els.toasts.appendChild(el);
  let done = false;
  const dismiss = () => {
    if (done) return;
    done = true;
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 180);
  };
  setTimeout(dismiss, opts.duration || 3400);
  while (els.toasts.children.length > 3) els.toasts.firstChild.remove();
}

/* ───────────────────────── 카드 상호작용 ───────────────────────── */
function findAgentByEl(el) {
  const card = el.closest('.card');
  if (!card) return null;
  return state.agents.find((a) => a.id === card.dataset.id) || null;
}

function applyPreset(presetId) {
  const preset = PRESETS.find((p) => p.id === presetId);
  if (!preset) return;
  const snapshot = clone(state.agents);
  state.agents = preset.agents.map((a) => makeAgent(Object.assign({}, a)));
  renderBoard();
  save();
  closePresetMenu();
  toast(`‘${preset.name}’ 프리셋을 불러왔습니다 · ${preset.agents.length}개 에이전트`, {
    action: '실행 취소',
    onAction: () => { state.agents = snapshot; renderBoard(); save(); toast('이전 보드로 되돌렸습니다'); }
  });
}

function addAgent(type = 'custom') {
  const n = state.agents.filter((a) => a.type === type).length + 1;
  const agent = makeAgent({
    name: type === 'custom' ? `새 에이전트 ${state.agents.length + 1}` : `${TYPES[type].label} 에이전트 ${n}`,
    type,
    role: type === 'custom' ? '커스텀 역할' : ROLES[Math.min(2, ROLES.length - 1)],
    prompt: '',
    format: 'md'
  });
  state.agents.push(agent);
  if (state.mobileView !== 'board') setMobileView('board');
  renderBoard();
  save();
  const refs = cardEls.get(agent.id);
  if (refs) {
    refs.root.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    refs.root.querySelector('.prompt-input').focus({ preventScroll: true });
  }
  toast('에이전트를 추가했습니다. 지시사항을 적고 실행해 보세요.');
}

function duplicateAgent(agent) {
  const copy = clone(agent);
  copy.id = uid();
  copy.name = agent.name + ' 복사';
  copy.status = 'idle';
  copy.stage = 0;
  copy.progress = 0;
  copy.elapsed = 0;
  copy.result = '';
  copy.error = '';
  copy.runs = 0;
  const idx = state.agents.findIndex((a) => a.id === agent.id);
  state.agents.splice(idx + 1, 0, copy);
  renderBoard();
  save();
  toast('에이전트를 복제했습니다');
}

function deleteAgent(agent) {
  const idx = state.agents.findIndex((a) => a.id === agent.id);
  if (idx < 0) return;
  const snapshot = clone(state.agents);
  state.agents.splice(idx, 1);
  renderBoard();
  save();
  toast(`‘${agent.name}’ 카드를 삭제했습니다`, {
    action: '실행 취소',
    onAction: () => { state.agents = snapshot; renderBoard(); save(); }
  });
}

function clearResult(agent) {
  agent.status = 'idle'; agent.stage = 0; agent.progress = 0; agent.elapsed = 0;
  agent.result = ''; agent.error = ''; agent.fullText = '';
  paintCard(agent, { full: true });
  renderResult(agent, true);
  renderStats();
  save();
}

function clearAllResults() {
  const withResult = state.agents.filter((a) => a.result || a.error);
  if (!withResult.length) { toast('지울 결과가 없습니다'); return; }
  const snapshot = clone(state.agents);
  withResult.forEach((a) => {
    if (a.status === 'running') stopAgent(a);
    a.status = 'idle'; a.stage = 0; a.progress = 0; a.elapsed = 0; a.result = ''; a.error = '';
  });
  renderBoard();
  save();
  toast('모든 결과를 비웠습니다', {
    action: '실행 취소',
    onAction: () => {
      state.agents = snapshot.map((a) => Object.assign(a, a.status === 'running' ? { status: 'stopped' } : {}));
      renderBoard();
      save();
      toast('결과를 되돌렸습니다');
    }
  });
}

/* ───────────────────────── 프리셋 메뉴 ───────────────────────── */
function togglePresetMenu(force) {
  const open = typeof force === 'boolean' ? force : els.presetDropdown.hidden;
  els.presetDropdown.hidden = !open;
  els.presetBtn.setAttribute('aria-expanded', String(open));
}
function closePresetMenu() { togglePresetMenu(false); }

/* ───────────────────────── 모바일 뷰 ───────────────────────── */
function reflectMobileView() {
  document.body.dataset.mobileView = state.mobileView;
  $$('#mobileTabs button').forEach((b) => {
    const on = b.dataset.mobileView === state.mobileView;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', String(on));
  });
}
function setMobileView(view) {
  state.mobileView = view;
  reflectMobileView();
  if (view === 'results' && !state.agents.some((a) => a.result)) {
    toast('아직 완료된 결과가 없습니다. 먼저 실행해 보세요.');
  }
}

/* ───────────────────────── 유형 선택 메뉴 ───────────────────────── */
let typeMenuEl = null;

function closeTypeMenu() {
  if (typeMenuEl) { typeMenuEl.remove(); typeMenuEl = null; }
}

function openTypeMenu(anchor) {
  if (typeMenuEl) { closeTypeMenu(); return; }
  const menu = document.createElement('div');
  menu.className = 'dropdown type-menu';
  menu.id = 'typeMenu';
  menu.setAttribute('role', 'menu');
  menu.innerHTML = `<div class="dropdown-head">에이전트 유형 선택</div>` +
    Object.entries(TYPES).map(([key, t]) => `
      <button type="button" role="menuitem" data-type="${key}">
        <span class="preset-glyph" style="color:${t.color};border-color:${t.color}44;background:${t.color}18">${ICON[t.icon]}</span>
        <span class="preset-text">
          <span class="preset-name">${esc(t.label)}</span>
          <span class="preset-desc">${esc(t.desc)}</span>
        </span>
      </button>`).join('');
  document.body.appendChild(menu);
  typeMenuEl = menu;

  const r = anchor.getBoundingClientRect();
  const w = Math.min(272, window.innerWidth - 20);
  menu.style.width = w + 'px';
  menu.style.position = 'fixed';
  menu.style.left = Math.min(Math.max(10, r.left), window.innerWidth - w - 10) + 'px';
  const h = menu.offsetHeight;
  let top = r.bottom + 6;
  if (top + h > window.innerHeight - 10) top = r.top - h - 6;
  top = Math.max(10, Math.min(top, window.innerHeight - h - 10));
  menu.style.top = top + 'px';

  menu.addEventListener('click', (e) => {
    const b = e.target.closest('[data-type]');
    if (!b) return;
    closeTypeMenu();
    addAgent(b.dataset.type);
  });
  setTimeout(() => document.addEventListener('click', onDocClickType, { once: true }), 0);
}

function onDocClickType(e) {
  if (typeMenuEl && !e.target.closest('#typeMenu')) closeTypeMenu();
  else if (typeMenuEl) document.addEventListener('click', onDocClickType, { once: true });
}

/* ───────────────────────── 이벤트 바인딩 ───────────────────────── */
function bindEvents() {
  /* 테마 */
  els.themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#08090a' : '#f6f6f7');
    save();
    toast(state.theme === 'dark' ? '다크 테마' : '라이트 테마', { duration: 1600 });
  });

  els.runAllBtn.addEventListener('click', runAll);
  els.mobileRun.addEventListener('click', runAll);
  els.addBtn.addEventListener('click', (e) => { e.stopPropagation(); openTypeMenu(els.addBtn); });
  els.mobileAdd.addEventListener('click', (e) => { e.stopPropagation(); openTypeMenu(els.mobileAdd); });
  els.clearBtn.addEventListener('click', clearAllResults);

  els.presetBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePresetMenu(); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#presetDropdown') && !e.target.closest('#presetBtn')) closePresetMenu();
    if (!e.target.closest('.card-menu') && !e.target.closest('.kebab')) {
      $$('.card-menu').forEach((m) => { m.hidden = true; });
      $$('.kebab').forEach((k) => k.setAttribute('aria-expanded', 'false'));
    }
  });

  els.presetList.addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]');
    if (b) applyPreset(b.dataset.preset);
  });
  els.presetDropdown.addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]');
    if (b) applyPreset(b.dataset.preset);
  });

  $$('[data-open-report]').forEach((b) => b.addEventListener('click', () => openReport('all')));
  $$('[data-open-settings]').forEach((b) => b.addEventListener('click', openSettings));
  els.mobileReport.addEventListener('click', () => openReport('all'));

  $$('[data-empty-add]').forEach((b) => b.addEventListener('click', () => addAgent('custom')));
  $$('[data-empty-preset]').forEach((b) => b.addEventListener('click', () => openPresetFromToolbar()));
  window.addEventListener('resize', closeTypeMenu);
  window.addEventListener('scroll', closeTypeMenu, { passive: true });

  /* 모바일 탭 */
  els.mobileTabs.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mobile-view]');
    if (b) setMobileView(b.dataset.mobileView);
  });

  /* 사이드바 */
  els.menuBtn.addEventListener('click', () => {
    els.sidebar.classList.add('is-open');
    els.scrim.hidden = false;
    els.menuBtn.setAttribute('aria-expanded', 'true');
  });
  const closeSidebar = () => {
    els.sidebar.classList.remove('is-open');
    els.scrim.hidden = true;
    els.menuBtn.setAttribute('aria-expanded', 'false');
  };
  els.sidebarClose.addEventListener('click', closeSidebar);
  els.scrim.addEventListener('click', closeSidebar);
  $$('.nav-item[data-nav="board"]').forEach((b) => b.addEventListener('click', () => {
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));

  /* 카드 이벤트 위임 */
  els.board.addEventListener('click', (e) => {
    const actBtn = e.target.closest('[data-act]');
    const agent = findAgentByEl(e.target);
    if (!agent) return;

    if (actBtn) {
      e.stopPropagation();
      const act = actBtn.dataset.act;
      if (act === 'run') runOne(agent.id);
      else if (act === 'copy') copyText(agent.result || '').then(() => toast('결과를 복사했습니다', { type: 'ok' }));
      else if (act === 'open') openReport(agent.id);
      else if (act === 'duplicate') { duplicateAgent(agent); }
      else if (act === 'clear') { clearResult(agent); }
      else if (act === 'delete') { deleteAgent(agent); }
      return;
    }

    if (e.target.closest('.kebab')) {
      const menu = e.target.closest('.card-menu-wrap').querySelector('.card-menu');
      const willOpen = menu.hidden;
      $$('.card-menu').forEach((m) => { m.hidden = true; });
      $$('.kebab').forEach((k) => k.setAttribute('aria-expanded', 'false'));
      menu.hidden = !willOpen;
      e.target.closest('.kebab').setAttribute('aria-expanded', String(willOpen));
      return;
    }
  });

  els.board.addEventListener('input', (e) => {
    const agent = findAgentByEl(e.target);
    if (!agent) return;
    if (e.target.classList.contains('card-name')) {
      agent.name = e.target.value.slice(0, 40) || '이름 없는 에이전트';
    } else if (e.target.classList.contains('prompt-input')) {
      agent.prompt = e.target.value;
      const refs = cardEls.get(agent.id);
      if (refs) refs.promptCount.textContent = e.target.value.length;
    }
    save();
  });

  els.board.addEventListener('change', (e) => {
    const agent = findAgentByEl(e.target);
    if (!agent) return;
    if (e.target.classList.contains('role-select')) {
      agent.role = e.target.value;
      const refs = cardEls.get(agent.id);
      if (refs) refs.subRole.textContent = agent.role;
    } else if (e.target.classList.contains('format-select')) {
      agent.format = e.target.value;
    }
    save();
  });

  els.board.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      const agent = findAgentByEl(e.target);
      if (agent) { if (agent.status === 'running') stopAgent(agent); else runOne(agent.id); }
    }
    if (e.key === 'Escape') {
      $$('.card-menu').forEach((m) => { m.hidden = true; });
      closeTypeMenu();
    }
  });

  /* 전역 키보드 */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.modalRoot.hidden) { closeModal(); return; }
      closePresetMenu();
      closeTypeMenu();
      if (els.sidebar.classList.contains('is-open')) closeSidebar();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!els.modalRoot.hidden) return;
      runAll();
    }
  });

  /* 창 크기: 모바일 뷰 초기화 */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && state.mobileView === 'results') {
      state.mobileView = 'board';
      reflectMobileView();
    }
  });
}

function openPresetFromToolbar() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => togglePresetMenu(true), 30);
}

/* ───────────────────────── 초기화 ───────────────────────── */
function init() {
  els.board = $('#board');
  els.emptyBoard = $('#emptyBoard');
  els.agentCount = $('#agentCount');
  els.headStats = $('#headStats');
  els.aggregate = $('#aggregate');
  els.aggFill = $('#aggFill');
  els.aggMeta = $('#aggMeta');
  els.aggPct = $('#aggPct');
  els.aggMeter = $('#aggMeter');
  els.navBoardCount = $('#navBoardCount');
  els.navReportCount = $('#navReportCount');
  els.ssDone = $('#ssDone');
  els.ssRunning = $('#ssRunning');
  els.ssChars = $('#ssChars');
  els.modeChip = $('#modeChip');
  els.modeCard = $('#modeCard');
  els.modeCardTitle = $('#modeCardTitle');
  els.modeCardDesc = $('#modeCardDesc');
  els.presetList = $('#presetList');
  els.presetDropdown = $('#presetDropdown');
  els.presetBtn = $('#presetBtn');
  els.modalRoot = $('#modalRoot');
  els.toasts = $('#toasts');
  els.board = $('#board');
  els.themeBtn = $('#themeBtn');
  els.runAllBtn = $('#runAllBtn');
  els.addBtn = $('#addBtn');
  els.clearBtn = $('#clearBtn');
  els.mobileRun = $('#mobileRun');
  els.mobileAdd = $('#mobileAdd');
  els.mobileTabs = $('#mobileTabs');
  els.mobileReport = $('#mobileReport');
  els.sidebar = $('#sidebar');
  els.sidebarClose = $('#sidebarClose');
  els.scrim = $('#scrim');
  els.menuBtn = $('#menuBtn');

  load();
  document.documentElement.setAttribute('data-theme', state.theme);
  document.body.dataset.mobileView = state.mobileView;

  renderSidebar();
  renderBoard();
  bindEvents();

  /* 실행 중 경과 시간 갱신 */
  setInterval(() => {
    let changed = false;
    state.agents.forEach((a) => {
      if (a.status === 'running' && a.startedAt) {
        a.elapsed = Date.now() - a.startedAt;
        const refs = cardEls.get(a.id);
        if (refs) {
          refs.timer.textContent = fmtSec(a.elapsed);
          refs.meter.style.width = Math.max(0, Math.min(100, a.progress || 0)) + '%';
        }
        changed = true;
      }
    });
    if (changed) renderStats();
  }, 220);

  window.addEventListener('beforeunload', () => { try { save(); } catch (e) { /* ignore */ } });

  console.info('%cPARALLEL STUDIO', 'font-weight:700', '· 멀티 에이전트 병렬 워크스페이스 · 시뮬레이션 모드로 시작합니다.');
}

document.addEventListener('DOMContentLoaded', init);
