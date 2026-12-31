const SVG_UI = {
      chevRight: '<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
      arrowUpRight: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
      ext: '<svg viewBox="0 0 24 24" class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
      pdf: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
      check: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
      checkCircle: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
      circle: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>',
      bookmarkFill: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
      x: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
      fileCheck: '<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>',
    };

    const SECTION_ICONS = {
      1: { bg: 'bg-rose-500/12 text-[#8C2D3D] dark:text-[#E89AA9]', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polygon points="12,5.5 14,10 18.5,12 14,14 12,18.5 10,14 5.5,12 10,10" fill="currentColor" fill-opacity="0.2"/></svg>' },
      2: { bg: 'bg-orange-500/12 text-orange-700 dark:text-orange-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.5 4.5 5.8v5.5c0 4.9 3.2 9.2 7.5 10.2 4.3-1 7.5-5.3 7.5-10.2V5.8L12 2.5z" fill="currentColor" fill-opacity="0.16"/><path d="m9.5 12 1.8 1.8 3.5-3.8"/></svg>' },
      3: { bg: 'bg-violet-500/12 text-violet-700 dark:text-violet-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9" fill="currentColor" fill-opacity="0.18"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor"/><circle cx="12" cy="16.5" r="1.2"/></svg>' },
      4: { bg: 'bg-amber-500/15 text-amber-800 dark:text-amber-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h6M9 11h4"/></svg>' },
      5: { bg: 'bg-yellow-500/15 text-yellow-800 dark:text-yellow-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>' },
      6: { bg: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>' },
      7: { bg: 'bg-teal-500/12 text-teal-700 dark:text-teal-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21c-4.5-2.5-7-6.2-7-10.5A5 5 0 0 1 12 6a5 5 0 0 1 7 4.5C19 14.8 16.5 18.5 12 21z" fill="currentColor" fill-opacity="0.15"/><path d="M12 9v6M9 12h6"/></svg>' },
      8: { bg: 'bg-pink-500/12 text-pink-700 dark:text-pink-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9.5" cy="12" r="5" fill="currentColor" fill-opacity="0.14"/><circle cx="14.5" cy="12" r="5"/></svg>' },
      stars: { bg: 'bg-[#B3833E]/15 text-[#8A6126] dark:text-[#E2BC7D]', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" fill="currentColor" fill-opacity="0.2"/></svg>' },
      practice: { bg: 'bg-sky-500/12 text-sky-700 dark:text-sky-300', svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/></svg>' },
    };

    const ELEMENT_ICONS = {
      'Thổ': '<svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 15.5 8 6.5l3.8 5.2 2.2-2.8 3.5 6.6H2.5z" fill="currentColor" fill-opacity="0.2"/></svg>',
      'Kim': '<svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="10,2.5 16.5,10 10,17.5 3.5,10" fill="currentColor" fill-opacity="0.2"/></svg>',
      'Thủy': '<svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 2.5C10 2.5 4.5 9 4.5 12.5a5.5 5.5 0 0 0 11 0C15.5 9 10 2.5 10 2.5z" fill="currentColor" fill-opacity="0.2"/></svg>',
      'Mộc': '<svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 17.5V9M10 9C6 9 4 6.5 4 3.5c3.5 0 6 2 6 5.5zm0 0c4 0 6-2.5 6-5.5-3.5 0-6 2-6 5.5z" fill="currentColor" fill-opacity="0.18"/></svg>',
      'Hỏa': '<svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.5 2.5c1 3 4.5 4.8 4.5 8.8a5 5 0 0 1-10 0c0-2.5 1.5-4.3 2.7-5.5 0 1.5.8 2.3 1.5 2.3.5-2.2 1.3-4.1 1.3-5.6z" fill="currentColor" fill-opacity="0.2"/></svg>',
    };

    const STORAGE_KEY = 'tuvi_camnang_v1';
    const state = {
      activeTab: 'overview',
      theme: 'light',
      fontScale: 'md',
      fontFamily: 'sans',
      lineHeight: 'normal',
      readingWidth: 'narrow',
      compactCitations: true,
      starTooltips: true,
      chartMenhIdx: 2,
      chartSelectedIdx: 2,
      chartMode: 'relations',
      chartExpanded: false,
      chartStarDensity: 'advanced',
      dailyCardOffset: 0,
      starterSub: 'canchi',
      ringsSub: 'matrix',
      ringsActiveRing: 'thai-tue',
      ringsBranchCol: -1,
      ringsMatrixGroup: 'all',
      ringsFilterQ: '',
      labSub: 'calc',
      labStemIdx: 0,
      labBranchIdx: 0,
      labGender: 'nam',
      labMonth: 1,
      labHourIdx: 0,
      labDay: 15,
      labTuHoaSchool: 'khamthien',
      labAuxSchool: 'namphai',
      labTargetYear: 2026,
      labAge: 32,
      ringsShowDiff: false,
      ringsConfigTvIdx: 6,
      chartLabStars: null,
      labCaseId: 'cw-1',
      labCaseSteps: 1,
      labQuizTrack: 'all',
      labQuizOnlyWrong: false,
      labQuizIdx: 0,
      labQuizAnswers: {},
      labSolarDate: '',
      labSolarLunarInfo: '',
      chartLabTiming: null,
      scrollPos: {},
      scrollPct: {},
      secMode: 'cards',
      starView: 'cards',
      starGroup: 'all',
      starElement: 'all',
      auxGroup: 'all',
      tuHoaStem: 'Giáp',
      palaceZone: 'all',
      activeAxis: 'axis-menh-di',
      pracView: 'guide',
      formKind: 'all',
      timingLayer: 't-layers',
      appliedDomain: 'all',
      appliedShowMetaAll: false,
      glossaryCat: 'all',
      glossaryLetter: 'all',
      glossaryQuery: '',
      glossaryMode: 'list',
      glossaryOnlyUnmastered: false,
      glossaryFlashIdx: 0,
      glossaryFlashFlipped: false,
      masteredGlossary: {},
      schoolCase: 'sc-taiquan',
      searchCat: 'all',
      recentItems: [],
      pdfMode: 'embed',
      libTab: 'selected39',
      libTopic: 'all',
      libQuery: '',
      readCore: {},
      readVols: {},
      bookmarks: {},
      notes: {},
      highlights: [],
      labCompareA: '__current__',
      labCompareB: '__sample__',
      checkedSteps: {},
      checkedStages: {},
      savedCharts: [],
      galleryCat: 'all',
      galleryQuery: '',
      currentSheet: null,
      activeBlobUrl: null,
    };

    const dirtyTabs = { overview: true, sections: true, stars: true, practice: true, library: true };

    function markDirty(...tabs) {
      tabs.forEach(t => { dirtyTabs[t] = true; });
    }

    function renderActiveTabIfDirty() {
      const t = state.activeTab;
      if (!dirtyTabs[t]) return;
      dirtyTabs[t] = false;
      if (t === 'overview') renderOverview();
      else if (t === 'sections') renderSections();
      else if (t === 'stars') renderStars();
      else if (t === 'practice') renderPractice();
      else if (t === 'library') renderLibrary();
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved.theme) state.theme = saved.theme;
        if (saved.fontScale) state.fontScale = saved.fontScale;
        if (saved.fontFamily) state.fontFamily = saved.fontFamily;
        if (['compact', 'normal', 'relaxed'].includes(saved.lineHeight)) state.lineHeight = saved.lineHeight;
        if (['narrow', 'wide'].includes(saved.readingWidth)) state.readingWidth = saved.readingWidth;
        if (typeof saved.compactCitations === 'boolean') state.compactCitations = saved.compactCitations;
        if (typeof saved.starTooltips === 'boolean') state.starTooltips = saved.starTooltips;
        if (saved.scrollPos && typeof saved.scrollPos === 'object') state.scrollPos = saved.scrollPos;
        if (saved.scrollPct && typeof saved.scrollPct === 'object') state.scrollPct = saved.scrollPct;
        if (saved.chartStarDensity === 'basic' || saved.chartStarDensity === 'advanced') state.chartStarDensity = saved.chartStarDensity;
        if (saved.pdfMode) state.pdfMode = saved.pdfMode;
        if (saved.readCore && typeof saved.readCore === 'object') state.readCore = saved.readCore;
        if (saved.readVols && typeof saved.readVols === 'object') state.readVols = saved.readVols;
        if (saved.bookmarks && typeof saved.bookmarks === 'object') state.bookmarks = saved.bookmarks;
        if (saved.notes && typeof saved.notes === 'object' && !Array.isArray(saved.notes)) state.notes = sanitizeNotesMap(saved.notes);
        if (Array.isArray(saved.highlights)) state.highlights = sanitizeHighlightsList(saved.highlights);
        if (saved.labQuizAnswers && typeof saved.labQuizAnswers === 'object' && !Array.isArray(saved.labQuizAnswers)) state.labQuizAnswers = sanitizeQuizAnswersMap(saved.labQuizAnswers);
        if (saved.checkedSteps && typeof saved.checkedSteps === 'object') state.checkedSteps = saved.checkedSteps;
        if (saved.checkedStages && typeof saved.checkedStages === 'object') state.checkedStages = saved.checkedStages;
        if (Array.isArray(saved.recentItems)) state.recentItems = saved.recentItems.slice(0, 8);
        if (saved.masteredGlossary && typeof saved.masteredGlossary === 'object') state.masteredGlossary = saved.masteredGlossary;
        if (Array.isArray(saved.savedCharts)) state.savedCharts = sanitizeSavedChartsList(saved.savedCharts);
      } catch (e) {}
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          theme: state.theme,
          fontScale: state.fontScale,
          fontFamily: state.fontFamily,
          lineHeight: state.lineHeight,
          readingWidth: state.readingWidth,
          compactCitations: state.compactCitations,
          starTooltips: state.starTooltips,
          scrollPos: state.scrollPos,
          scrollPct: state.scrollPct,
          chartStarDensity: state.chartStarDensity,
          pdfMode: state.pdfMode,
          readCore: state.readCore,
          readVols: state.readVols,
          bookmarks: state.bookmarks,
          notes: state.notes,
          highlights: state.highlights,
          labQuizAnswers: state.labQuizAnswers,
          checkedSteps: state.checkedSteps,
          checkedStages: state.checkedStages,
          recentItems: state.recentItems,
          masteredGlossary: state.masteredGlossary,
          savedCharts: state.savedCharts,
        }));
      } catch (e) {}
    }

    function esc(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function stripDiacritics(str) {
      return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase();
    }

    function highlightMatch(text, rawQuery) {
      const raw = String(text || '');
      const qNorm = stripDiacritics((rawQuery || '').trim());
      if (!qNorm) return esc(raw);
      // Map each normalized character back to its original character index in raw
      let normStr = '';
      const normToOrig = [];
      for (let i = 0; i < raw.length; i++) {
        const chNorm = stripDiacritics(raw[i]);
        for (let k = 0; k < chNorm.length; k++) {
          normStr += chNorm[k];
          normToOrig.push(i);
        }
      }
      const ranges = [];
      let pos = 0;
      while (pos <= normStr.length - qNorm.length) {
        const hit = normStr.indexOf(qNorm, pos);
        if (hit === -1) break;
        const origStart = normToOrig[hit];
        const origEnd = normToOrig[hit + qNorm.length - 1] + 1;
        if (ranges.length > 0 && origStart <= ranges[ranges.length - 1][1]) {
          ranges[ranges.length - 1][1] = Math.max(ranges[ranges.length - 1][1], origEnd);
        } else {
          ranges.push([origStart, origEnd]);
        }
        pos = hit + qNorm.length;
      }
      if (ranges.length === 0) return esc(raw);
      let out = '';
      let last = 0;
      for (let i = 0; i < ranges.length; i++) {
        const [s, e] = ranges[i];
        out += esc(raw.slice(last, s));
        out += '<mark class="bg-[#F6D58E]/80 dark:bg-[#B3833E]/50 text-[#1F1815] dark:text-[#FFF5E4] rounded px-0.5 font-semibold">' + esc(raw.slice(s, e)) + '</mark>';
        last = e;
      }
      out += esc(raw.slice(last));
      return out;
    }

    function renderInlinePdfChips(text) {
      const links = [];
      const seen = new Set();
      const regex = /Tập\s+(\d+)([^;\)]*)/g;
      let m;
      while ((m = regex.exec(text || '')) !== null) {
        const vol = parseInt(m[1], 10);
        const url = HANDBOOK.selectedUrls[String(vol)];
        if (url && !seen.has(vol)) {
          seen.add(vol);
          const snippet = ('Tập ' + vol + (m[2] || '')).trim().replace(/[\.,;]+$/, '');
          links.push({ vol, url, ref: snippet });
        }
      }
      if (links.length === 0) return '';
      return '<div class="flex flex-wrap gap-1.5 pt-1.5">' + links.map(l => `
        <button type="button"
          data-pdf-url="${esc(l.url)}"
          data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${l.vol}"
          data-pdf-hint="${esc(l.ref)}"
          class="ios-card-press inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#8C2D3D]/10 dark:bg-[#E07A8E]/15 text-[#8C2D3D] dark:text-[#F09BAD] hover:bg-[#8C2D3D]/20 transition-colors">
          ${SVG_UI.pdf} Tập ${l.vol}
        </button>
      `).join('') + '</div>';
    }

    function toDrivePreviewUrl(viewUrl) {
      if (!viewUrl) return '';
      const m = viewUrl.match(/\/file\/d\/([^/]+)/);
      return m ? `https://drive.google.com/file/d/${m[1]}/preview` : viewUrl;
    }

    function isPureCitationParen(inner) {
      if (/^(?:Nguồn:|Chuyên khảo\s+[A-Z]|Tử Vi Đẩu Số|Sổ tay Khâm Thiên|Tứ Hóa Thực Chiến|Linh Khu Thời Mệnh Lý|Tử Vi Nghiệm Lý)/i.test(inner)) return true;
      if (!/(?:Tập\s+\d+|tr\.\s*\d+|Bài\s+\d+|Chuyên khảo\s+[A-Z])/i.test(inner)) return false;
      const cleaned = inner
        .replace(/\b(?:Tập|Bài|tr|trang|xem|vd|như|Nam\s+Phái|Phụ\s+lục|Chương|Chuyên\s+khảo|Nguồn|Sổ\s+tay|Khâm\s+Thiên\s+Môn|Tứ\s+Hóa\s+Thực\s+Chiến|Bắc\s+Phái|Tử\s+Vi\s+Đẩu\s+Số\s+Toàn\s+Thư|Tử\s+Vi\s+Nghiệm\s+Lý|Linh\s+Khu\s+Thời\s+Mệnh\s+Lý|về\s+quy\s+tắc|bảng\s+chuẩn|mâu\s+thuẫn\s+chính|đối\s+chiếu|hợp\s+tác|và|đến|[A-H])\b/gi, '')
        .replace(/[\d\s.,;:–—\-\/#&°'"]+/g, '');
      return cleaned.length <= 4;
    }

    let _citeSeq = 0;
    function resetCiteCounter() { _citeSeq = 0; }

    // ==================== SMART STAR MENTIONS & QUICK POPOVER ====================
    let STAR_LOOKUP = null;
    let STAR_REGEX = null;

    function getElementBadgeClass(elText) {
      const t = String(elText || '').toLowerCase();
      if (t.includes('kim')) return 'bg-slate-200/90 text-slate-800 dark:bg-slate-600/40 dark:text-slate-200 border border-slate-400/30';
      if (t.includes('mộc')) return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25';
      if (t.includes('thủy')) return 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/25';
      if (t.includes('hỏa')) return 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border border-rose-500/25';
      if (t.includes('thổ')) return 'bg-amber-500/18 text-amber-900 dark:text-amber-300 border border-amber-500/30';
      return 'bg-black/[0.06] dark:bg-white/[0.1] text-[#5C534E] dark:text-[#C4BCB7]';
    }

    function ensureStarLookup() {
      if (STAR_LOOKUP) return;
      STAR_LOOKUP = new Map();
      const entries = [];

      // 1. 14 Chính tinh directly from HANDBOOK.stars (49 Drive PDFs)
      (HANDBOOK.stars || []).forEach((st, idx) => {
        const baseName = st.header.split('(')[0].trim();
        const info = {
          key: baseName,
          title: st.header,
          group: 'Chính tinh',
          catClass: 'star-cat-main',
          element: st.element || '',
          summary: st.likesDislikes || (st.bullets && st.bullets[0]) || '',
          extra: st.careers ? ('Nghề nghiệp tiêu biểu: ' + st.careers) : '',
          actionType: 'star',
          actionIdx: idx
        };
        entries.push({ name: baseName, info });
      });

      // 2. 12 Phụ tinh trọng yếu directly from HANDBOOK.auxStars (49 Drive PDFs)
      const auxNameSplits = [
        { idx: 0, names: ['Tả Phù', 'Hữu Bật'], cat: 'star-cat-good' },
        { idx: 1, names: ['Văn Xương', 'Văn Khúc'], cat: 'star-cat-good' },
        { idx: 2, names: ['Thiên Khôi', 'Thiên Việt'], cat: 'star-cat-good' },
        { idx: 3, names: ['Địa Không', 'Địa Kiếp', 'Không Kiếp'], cat: 'star-cat-malefic' },
        { idx: 4, names: ['Kình Dương', 'Đà La'], cat: 'star-cat-malefic' },
        { idx: 5, names: ['Hỏa Tinh', 'Linh Tinh'], cat: 'star-cat-malefic' },
        { idx: 6, names: ['Thiên Mã'], cat: 'star-cat-good' },
        { idx: 7, names: ['Đào Hoa', 'Hồng Loan', 'Thiên Hỉ', 'Thiên Hỷ'], cat: 'star-cat-good' },
        { idx: 8, names: ['Cô Thần', 'Quả Tú'], cat: 'star-cat-malefic' },
        { idx: 9, names: ['Thiên Hình'], cat: 'star-cat-malefic' },
        { idx: 10, names: ['Thiên Quan', 'Thiên Phúc'], cat: 'star-cat-good' },
        { idx: 11, names: ['Thai Phụ', 'Phong Cáo'], cat: 'star-cat-good' },
      ];
      auxNameSplits.forEach(sp => {
        const ax = (HANDBOOK.auxStars || [])[sp.idx];
        if (!ax) return;
        sp.names.forEach(nm => {
          entries.push({
            name: nm,
            info: {
              key: nm,
              title: nm + ' (' + ax.name + ')',
              group: ax.group || 'Phụ tinh',
              catClass: sp.cat,
              element: ax.element || '',
              summary: ax.tagline || ax.nature || '',
              extra: ax.positions ? ('Vị trí / đặc điểm: ' + ax.positions) : '',
              actionType: 'aux',
              actionIdx: sp.idx
            }
          });
        });
      });

      // 3. Lộc Tồn & 4 Hóa (grounded in Tập 1, 34, 36 & Chuyên khảo B)
      const coreExtras = [
        {
          name: 'Lộc Tồn', title: 'Lộc Tồn (Bác Sỹ / Tài Tinh)', group: 'Vòng Lộc Tồn', catClass: 'star-cat-good',
          element: 'Thổ (An theo Thiên Can năm sinh)',
          summary: 'Biểu tượng tích lũy tài sản cố định, thọ lộc và phòng thủ; luôn bị Kình Dương và Đà La kẹp hai bên (Tập 1, Bài 3 & 52; Tập 34, Bài 44).',
          extra: 'Sợ Không Kiếp, Tuần Triệt làm đứt tài khí; hội Hóa Lộc thành Song Lộc giao trì.',
          actionType: 'glossary', actionKey: 'gl-pair-06'
        },
        {
          name: 'Hóa Lộc', title: 'Hóa Lộc (Tứ Hóa)', group: 'Tứ Hóa', catClass: 'star-cat-good',
          element: 'Hóa khí: Duyên lành · Dòng tiền · Khởi sinh',
          summary: 'Chủ tài lộc lưu thông, cơ hội, nhân duyên và sự thuận lợi ban đầu (Tập 1, Bài 50; Tập 36, Bài 9).',
          extra: 'Tài Bạch Tự Hóa Lộc (Lộc xuất) chủ dễ tiêu tiền; gặp Kỵ xung thành Lộc phùng xung phá.',
          actionType: 'tuhoa', actionIdx: 0
        },
        {
          name: 'Hóa Quyền', title: 'Hóa Quyền (Tứ Hóa)', group: 'Tứ Hóa', catClass: 'star-cat-good',
          element: 'Hóa khí: Thực quyền · Kiểm soát · Chủ động',
          summary: 'Chủ quyền lực, khả năng nắm giữ, điều hành và di chuyển; thủ Tài Bạch là chìa khóa giữ két sắt, nhập Điền Trạch đảm bảo sở hữu (Tập 30, Bài 26; Tập 28, Bài 18).',
          extra: 'Trong tổ hợp Quyền–Khoa–Kỵ thì Hóa Quyền đóng vai trò nổi trội quyết định.',
          actionType: 'tuhoa', actionIdx: 0
        },
        {
          name: 'Hóa Khoa', title: 'Hóa Khoa (Tứ Hóa)', group: 'Tứ Hóa', catClass: 'star-cat-good',
          element: 'Hóa khí: Danh tiếng · Trí tuệ · Cứu giải',
          summary: 'Chủ học thuật, thanh danh, quý nhân và năng lực hóa giải tai ách êm ái (Tập 31, Bài 30; Tập 39, Bài 60).',
          extra: 'Tự Hóa Khoa mang tính biết buông bỏ, khán phá khi gặp biến cố.',
          actionType: 'tuhoa', actionIdx: 0
        },
        {
          name: 'Hóa Kỵ', title: 'Hóa Kỵ (Tứ Hóa)', group: 'Tứ Hóa', catClass: 'star-cat-malefic',
          element: 'Hóa khí: Tụ khí · Chấp niệm · Kết quả · Trở ngại',
          summary: 'Không mặc định đại hung: Kỵ nhập 6 cung nội (Mệnh, Tài, Quan, Điền, Phúc, Tật) đa số chủ bám trụ/giữ của ("nợ ta"); Kỵ xung từ đối cung mới dễ gây tổn thất ("hại ta") (Tập 36, Bài 7, 9 & 65).',
          extra: 'Khâm Thiên Môn lấy Hóa Kỵ làm dụng thần ưu tiên để định điểm nút nhân quả.',
          actionType: 'tuhoa', actionIdx: 0
        }
      ];
      coreExtras.forEach(ex => entries.push({ name: ex.name, info: ex }));

      entries.forEach(e => STAR_LOOKUP.set(e.name.toLowerCase(), e.info));
      const escapedNames = entries
        .map(e => e.name)
        .sort((a, b) => b.length - a.length)
        .map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      // Match whole words using Vietnamese-aware boundaries
      STAR_REGEX = new RegExp('(?<![\p{L}\p{N}])(' + escapedNames.join('|') + ')(?![\p{L}\p{N}])', 'gu');
    }

    function highlightStarMentions(htmlStr) {
      if (!state.starTooltips || !htmlStr) return htmlStr;
      ensureStarLookup();
      const parts = htmlStr.split(/(<[^>]+>)/g);
      const seen = new Set();
      let inButton = 0;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!part) continue;
        if (part.startsWith('<')) {
          if (/^<button\b/i.test(part)) inButton++;
          else if (/^<\/button>/i.test(part)) inButton = Math.max(0, inButton - 1);
          continue;
        }
        if (inButton > 0) continue;
        parts[i] = part.replace(STAR_REGEX, (match) => {
          const key = match.toLowerCase();
          if (seen.has(key)) return match;
          const info = STAR_LOOKUP.get(key);
          if (!info) return match;
          seen.add(key);
          return `<button type="button" class="star-mention ${info.catClass}" data-star-tip="${esc(key)}" title="Chạm xem nhanh ${esc(match)}">${match}</button>`;
        });
      }
      return parts.join('');
    }

    function openStarPopover(starKey) {
      ensureStarLookup();
      const info = STAR_LOOKUP.get(String(starKey || '').toLowerCase());
      const pop = document.getElementById('star-popover');
      if (!info || !pop) return;
      document.getElementById('star-popover-title').textContent = info.title;
      document.getElementById('star-popover-badges').innerHTML = `
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E]">${esc(info.group)}</span>
        ${info.element ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getElementBadgeClass(info.element)}">${esc(info.element)}</span>` : ''}
      `;
      document.getElementById('star-popover-summary').textContent = info.summary;
      const exEl = document.getElementById('star-popover-extra');
      if (info.extra) {
        exEl.textContent = info.extra;
        exEl.classList.remove('hidden');
      } else {
        exEl.classList.add('hidden');
      }
      const actEl = document.getElementById('star-popover-actions');
      let btnHtml = '';
      if (info.actionType === 'star') {
        btnHtml = `<button type="button" data-star-jump-type="star" data-star-jump-idx="${info.actionIdx}" class="px-3.5 h-9 rounded-full text-xs font-semibold bg-[#8C2D3D] text-white hover:bg-[#732331] transition-colors">Mở hồ sơ Chính tinh →</button>`;
      } else if (info.actionType === 'aux') {
        btnHtml = `<button type="button" data-star-jump-type="aux" data-star-jump-idx="${info.actionIdx}" class="px-3.5 h-9 rounded-full text-xs font-semibold bg-[#8C2D3D] text-white hover:bg-[#732331] transition-colors">Mở hồ sơ Phụ tinh →</button>`;
      } else if (info.actionType === 'tuhoa') {
        btnHtml = `<button type="button" data-star-jump-type="tuhoa" data-star-jump-idx="0" class="px-3.5 h-9 rounded-full text-xs font-semibold bg-[#8C2D3D] text-white hover:bg-[#732331] transition-colors">Xem bảng 10 Can Tứ Hóa →</button>`;
      } else if (info.actionType === 'glossary') {
        const gIdx = (HANDBOOK.glossary || []).findIndex(g => g.id === info.actionKey);
        if (gIdx >= 0) {
          btnHtml = `<button type="button" data-star-jump-type="glossary" data-star-jump-idx="${gIdx}" class="px-3.5 h-9 rounded-full text-xs font-semibold bg-[#8C2D3D] text-white hover:bg-[#732331] transition-colors">Đọc phân biệt chi tiết →</button>`;
        }
      }
      actEl.innerHTML = `<span class="text-[11px] text-[#6E6661] dark:text-[#A49B96]">Trích từ dữ liệu 49 Tập PDF</span>${btnHtml}`;
      pop.classList.remove('hidden');
      refreshIcons();
    }

    function closeStarPopover() {
      const pop = document.getElementById('star-popover');
      if (pop) pop.classList.add('hidden');
    }

    function formatCiteTokens(rawText) {
      const str = String(rawText || '');
      if (!state.compactCitations) return highlightStarMentions(esc(str));
      // Match parentheticals that mention Tập, Bài, tr., Nguồn:, or Chuyên khảo
      const re = /(\s*)\(([^()]*(?:Tập\s+\d+|tr\.\s*\d+|Bài\s+\d+|Nguồn:|Chuyên khảo\s+[A-Z])[^()]*)\)/gi;
      let out = '';
      let last = 0;
      let m;
      while ((m = re.exec(str)) !== null) {
        const leadingSpace = m[1];
        const inner = m[2].trim();
        if (isPureCitationParen(inner)) {
          out += esc(str.slice(last, m.index));
          _citeSeq += 1;
          out += `<button type="button" class="cite-pill" data-cite-raw="${esc(inner)}" aria-label="Xem trích dẫn nguồn ${_citeSeq}" title="Chạm xem nguồn gốc">${_citeSeq}</button>`;
          last = m.index + m[0].length;
        } else {
          // Mixed parenthetical (has substantive note + trailing citation like "— Tập 4 tr. 266" or ", Tập 36 tr. 353")
          const subMatch = inner.match(/([—–,;]\s*)((?:Tập\s+\d+|tr\.\s*\d+)[^()]*)$/);
          if (subMatch && isPureCitationParen(subMatch[2])) {
            const prosePart = inner.slice(0, subMatch.index).trim();
            const citePart = subMatch[2].trim();
            _citeSeq += 1;
            out += esc(str.slice(last, m.index)) + esc(leadingSpace) + '(' + esc(prosePart) + `<button type="button" class="cite-pill" data-cite-raw="${esc(citePart)}" aria-label="Xem trích dẫn nguồn ${_citeSeq}" title="Chạm xem nguồn gốc">${_citeSeq}</button>` + ')';
            last = m.index + m[0].length;
          } else {
            out += esc(str.slice(last, m.index + m[0].length));
            last = m.index + m[0].length;
          }
        }
      }
      out += esc(str.slice(last));
      return highlightStarMentions(out);
    }

    function stripCitationsForPreview(rawText) {
      const str = String(rawText || '');
      if (!state.compactCitations) return str;
      return str.replace(/\s*\(([^()]*(?:Tập\s+\d+|tr\.\s*\d+|Bài\s+\d+)[^()]*)\)/gi, (full, inner) => {
        return isPureCitationParen(inner.trim()) ? '' : full;
      }).replace(/\s{2,}/g, ' ').trim();
    }

    function formatBulletHTML(text) {
      const idx = text.indexOf(':');
      if (idx > 0 && idx < 95) {
        const lead = text.slice(0, idx + 1);
        const rest = text.slice(idx + 1);
        return `<strong class="font-semibold text-[#1F1815] dark:text-[#F6F1EC]">${formatCiteTokens(lead)}</strong>${formatCiteTokens(rest)}`;
      }
      return formatCiteTokens(text);
    }

    function formatProseHTML(text) {
      return formatCiteTokens(text);
    }

    function formatWithCitations(text) {
      return formatProseHTML(text || '');
    }

    function elementBadge(el) {
      const s = String(el || '');
      if (s.includes('Thổ')) return elementBadgeClass('Thổ');
      if (s.includes('Kim')) return elementBadgeClass('Kim');
      if (s.includes('Thủy')) return elementBadgeClass('Thủy');
      if (s.includes('Mộc')) return elementBadgeClass('Mộc');
      if (s.includes('Hỏa')) return elementBadgeClass('Hỏa');
      return elementBadgeClass(s);
    }

    function refreshIcons() {
      initStaticLucide();
    }

    function openCitePopover(citeRaw) {
      const pop = document.getElementById('cite-popover');
      const txtEl = document.getElementById('cite-popover-text');
      const linksEl = document.getElementById('cite-popover-links');
      if (!pop || !txtEl || !linksEl) return;
      txtEl.textContent = citeRaw;

      const btns = [];
      const seen = new Set();
      const reNp = /Nam\s+Phái\s+Tập\s+(\d+)/gi;
      let m;
      while ((m = reNp.exec(citeRaw)) !== null) {
        const vol = parseInt(m[1], 10);
        const url = (HANDBOOK.namPhaiUrls || {})[String(vol)];
        if (url && !seen.has('np' + vol)) {
          seen.add('np' + vol);
          btns.push(`
            <button type="button"
              data-pdf-url="${esc(url)}"
              data-pdf-title="Tuyển tập Tử Vi Nam Phái — Tập ${vol}"
              data-pdf-hint="${esc(citeRaw)}"
              data-close-cite="1"
              class="ios-card-press inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#B3833E] text-white hover:bg-[#996D2E] transition-colors">
              ${SVG_UI.pdf} Mở Nam Phái Tập ${vol}
            </button>
          `);
        }
      }
      const reVol = /(?<!Nam\s+Phái\s+)Tập\s+(\d+)/gi;
      while ((m = reVol.exec(citeRaw)) !== null) {
        const vol = parseInt(m[1], 10);
        const url = HANDBOOK.selectedUrls[String(vol)];
        if (url && !seen.has('s' + vol)) {
          seen.add('s' + vol);
          btns.push(`
            <button type="button"
              data-pdf-url="${esc(url)}"
              data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${vol}"
              data-pdf-hint="${esc(citeRaw)}"
              data-close-cite="1"
              class="ios-card-press inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#8C2D3D] text-white hover:bg-[#772432] transition-colors">
              ${SVG_UI.pdf} Mở PDF Tập ${vol}
            </button>
          `);
        }
      }
      linksEl.innerHTML = btns.length > 0
        ? btns.join('')
        : `<span class="text-[11.5px] text-[#6E6661] dark:text-[#A49B96] text-muted">Trích dẫn số trang nằm trong tài liệu PDF đang đối chiếu ở mục nguồn cuối bài.</span>`;

      pop.classList.remove('hidden');
    }

    function closeCitePopover() {
      const pop = document.getElementById('cite-popover');
      if (pop) pop.classList.add('hidden');
    }

    function applyCompactCitationsUI() {
      document.querySelectorAll('.cite-opt-btn').forEach(btn => {
        const active = (btn.dataset.citeOpt === 'compact') === state.compactCitations;
        btn.className = 'cite-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
      const sBtn = document.getElementById('sheet-cite-toggle-btn');
      const sLbl = document.getElementById('sheet-cite-label');
      if (sBtn && sLbl) {
        sLbl.textContent = state.compactCitations ? 'Đọc gọn' : 'Hiện nguồn';
        sBtn.className = 'h-8 px-2.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 transition-colors ' +
          (state.compactCitations
            ? 'bg-[#B3833E]/18 text-[#8A6126] dark:text-[#E2BC7D]'
            : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]');
      }
      document.querySelectorAll('.star-opt-btn').forEach(btn => {
        const active = (btn.dataset.starOpt === 'on') === state.starTooltips;
        btn.className = 'star-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-teal-700 dark:text-teal-300 shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
      const stBtn = document.getElementById('sheet-star-toggle-btn');
      const stLbl = document.getElementById('sheet-star-label');
      if (stBtn && stLbl) {
        stLbl.textContent = state.starTooltips ? 'Thẻ sao' : 'Chữ thuần';
        stBtn.className = 'h-8 px-2.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 transition-colors ' +
          (state.starTooltips
            ? 'bg-teal-500/15 text-teal-800 dark:text-teal-300'
            : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]');
      }
    }

    function extractVolumeLinks(text) {
      const links = [];
      const seen = new Set();
      const npMatch = text.match(/Nam Phái Tập 1[–-]10/i);
      const regex = /Tập\s+([\d,\s]+)/g;
      let m;
      while ((m = regex.exec(text)) !== null) {
        const nums = m[1].match(/\d+/g) || [];
        nums.forEach(n => {
          const num = parseInt(n, 10);
          if (num >= 1 && num <= 39 && !seen.has('s' + num)) {
            seen.add('s' + num);
            links.push({ label: `Tập ${num}`, url: HANDBOOK.selectedUrls[String(num)] || HANDBOOK.selectedUrls[num] });
          }
        });
      }
      if (npMatch) {
        links.push({ label: 'Nam Phái T10', url: HANDBOOK.namphaiUrls['10'] || HANDBOOK.namphaiUrls[10] });
      }
      return links;
    }

    function elementBadgeClass(el) {
      switch (el) {
        case 'Thổ': return 'bg-amber-500/15 text-amber-800 dark:text-amber-300';
        case 'Kim': return 'bg-slate-500/15 text-slate-700 dark:text-slate-200';
        case 'Thủy': return 'bg-sky-500/15 text-sky-800 dark:text-sky-300';
        case 'Mộc': return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300';
        case 'Hỏa': return 'bg-rose-500/15 text-rose-800 dark:text-rose-300';
        default: return 'bg-black/[0.06] dark:bg-white/[0.1] text-[#6E6661] dark:text-[#C4BCB7]';
      }
    }

    let SEARCH_INDEX = [];
    let LIB_INDEX = [];
    function buildSearchIndexes() {
      SEARCH_INDEX = [];
      HANDBOOK.stars.forEach((st, idx) => {
        SEARCH_INDEX.push({
          kind: 'star', idx,
          badge: `Chính tinh #${st.num}`,
          title: st.header,
          snippet: st.likesDislikes,
          hay: stripDiacritics(`${st.header} ${st.element} ${st.likesDislikes} ${st.careers} ${st.bullets.join(' ')} ${st.citationRef}`)
        });
      });
      (HANDBOOK.auxStars || []).forEach((ax, idx) => {
        SEARCH_INDEX.push({
          kind: 'aux', idx,
          badge: `Phụ tinh · ${ax.group}`,
          title: ax.name,
          snippet: ax.tagline,
          hay: stripDiacritics(`${ax.name} ${ax.group} ${ax.element} ${ax.tagline} ${ax.nature} ${ax.positions} ${ax.palaces} ${ax.traps}`)
        });
      });
      ((HANDBOOK.tuHoa && HANDBOOK.tuHoa.stems) || []).forEach((st) => {
        SEARCH_INDEX.push({
          kind: 'tuhoa', idx: st.can,
          badge: `10 Can Tứ Hóa · Can ${st.can}`,
          title: `Can ${st.can}: Lộc ${st.loc} · Quyền ${st.quyen} · Khoa ${st.khoa} · Kỵ ${st.ky}`,
          snippet: st.summary,
          hay: stripDiacritics(`tu hoa thien can ${st.can} ${st.loc} ${st.quyen} ${st.khoa} ${st.ky} ${st.summary} ${st.note}`)
        });
      });
      ((HANDBOOK.tuHoa && HANDBOOK.tuHoa.rules) || []).forEach((r) => {
        SEARCH_INDEX.push({
          kind: 'tuhoa', idx: 'Giáp',
          badge: 'Tứ Hóa & Tự Hóa Khâm Thiên',
          title: r.title,
          snippet: r.body,
          hay: stripDiacritics(`${r.title} ${r.body} ${r.ref}`)
        });
      });
      (HANDBOOK.palaces || []).forEach((p, idx) => {
        SEARCH_INDEX.push({
          kind: 'palace', idx,
          badge: `12 Cung vị · ${p.zoneLabel}`,
          title: p.name,
          snippet: p.tagline,
          hay: stripDiacritics(`${p.name} ${p.zoneLabel} ${p.axis} ${p.tagline} ${p.nature} ${p.goodBad} ${p.links} ${p.traps}`)
        });
      });
      (HANDBOOK.axes || []).forEach((ax) => {
        SEARCH_INDEX.push({
          kind: 'axis', idx: ax.id,
          badge: `Trục đối xung · ${ax.polarity}`,
          title: `Trục ${ax.name}`,
          snippet: ax.core,
          hay: stripDiacritics(`truc doi xung ${ax.name} ${ax.polarity} ${ax.core} ${ax.practice}`)
        });
      });
      HANDBOOK.sections.forEach((sec, idx) => {
        const bullets = sec.subsections.flatMap(su => su.items.map(it => ({ raw: it, norm: stripDiacritics(it) })));
        const citText = sec.citations.map(c => c.article + ' ' + c.point).join(' ');
        SEARCH_INDEX.push({
          kind: 'section', idx,
          badge: `Mảng ${sec.num}`,
          title: sec.title,
          bullets,
          snippet: bullets[0]?.raw || '',
          hay: stripDiacritics(sec.fullTitle + ' ' + sec.subsections.map(su => su.heading).join(' ') + ' ' + citText) + ' ' + bullets.map(b => b.norm).join(' ')
        });
      });
      HANDBOOK.practice.cases.forEach((c) => {
        SEARCH_INDEX.push({
          kind: 'tab', idx: 'practice',
          badge: 'Thực hành · Ca mẫu',
          title: c.text.slice(0, 72) + (c.text.length > 72 ? '…' : ''),
          snippet: c.text,
          hay: stripDiacritics(c.text)
        });
      });
      (HANDBOOK.formations || []).forEach((fm, idx) => {
        const citText = (fm.citations || []).map(c => c.ref).join(' ');
        SEARCH_INDEX.push({
          kind: 'formation', idx,
          badge: fm.kind === 'cat' ? `Cát cách · ${fm.category}` : `Hung cách · ${fm.category}`,
          title: fm.name,
          snippet: fm.meaning,
          hay: stripDiacritics(`${fm.name} ${fm.category} ${fm.kind === 'cat' ? 'cát cách' : 'hung cách cứu giải'} ${fm.setup} ${fm.meaning} ${fm.cureTrap} ${citText}`)
        });
      });
      if (HANDBOOK.timing && Array.isArray(HANDBOOK.timing.layers)) {
        HANDBOOK.timing.layers.forEach((ly) => {
          const pts = (ly.points || []).join(' ');
          const citText = (ly.citations || []).map(c => c.ref).join(' ');
          SEARCH_INDEX.push({
            kind: 'timing', idx: ly.id,
            badge: `Vận hạn · ${ly.label}`,
            title: ly.title,
            snippet: (ly.points && ly.points[0]) || HANDBOOK.timing.intro,
            hay: stripDiacritics(`${ly.label} ${ly.title} đại hạn lưu niên lưu nguyệt ứng kỳ ${pts} ${citText}`)
          });
        });
      }
      (HANDBOOK.appliedTopics || []).forEach((ap, idx) => {
        const citText = (ap.citations || []).map(c => c.ref).join(' ');
        SEARCH_INDEX.push({
          kind: 'applied', idx,
          badge: `Ứng dụng ${ap.domainCode} · ${ap.domainLabel}`,
          title: ap.name,
          snippet: `${ap.combo} — ${ap.mechanism}`,
          hay: stripDiacritics(`ứng dụng chuyên sâu giai đoạn 4 chuyên khảo ${ap.domainCode} ${ap.domainLabel} ${ap.name} ${ap.combo} ${ap.mechanism} ${ap.sourceText} ${citText}`)
        });
      });
      (HANDBOOK.appliedDomains || []).forEach((dm) => {
        const allText = [...(dm.principles || []), ...(dm.cases || []), ...(dm.traps || []), dm.divergence || ''].join(' ');
        SEARCH_INDEX.push({
          kind: 'applied_meta', idx: dm.id,
          badge: `Chuyên khảo ${dm.code} · Nguyên tắc & Bẫy`,
          title: dm.title,
          snippet: (dm.principles && dm.principles[0]) || dm.subtitle,
          hay: stripDiacritics(`ứng dụng chuyên sâu chuyên khảo ${dm.code} ${dm.shortLabel} ${dm.title} ${allText}`)
        });
      });
      (HANDBOOK.glossary || []).forEach((g, idx) => {
        SEARCH_INDEX.push({
          kind: 'glossary', idx,
          badge: g.isPair ? 'Từ điển · Cặp dễ nhầm' : `Từ điển ${g.letter} · ${g.category}`,
          title: g.term,
          snippet: g.shortDef,
          hay: stripDiacritics(`từ điển thuật ngữ ${g.term} ${g.category} ${g.shortDef} ${g.detail} ${g.distinction || ''} ${g.example || ''}`)
        });
      });
      ((HANDBOOK.schoolComparison && HANDBOOK.schoolComparison.cases) || []).forEach((sc) => {
        const allText = [
          sc.title, sc.question, sc.synthesis,
          sc.namPhai.focus, sc.namPhai.method, sc.namPhai.signals, sc.namPhai.traps,
          (sc.trungChau ? [sc.trungChau.focus, sc.trungChau.method, sc.trungChau.signals, sc.trungChau.traps].join(' ') : ''),
          sc.khamThien.focus, sc.khamThien.method, sc.khamThien.signals, sc.khamThien.traps,
          sc.linhKhu.focus, sc.linhKhu.method, sc.linhKhu.signals, sc.linhKhu.traps
        ].join(' ');
        SEARCH_INDEX.push({
          kind: 'school', idx: sc.id,
          badge: 'Đối chiếu 4 Học phái',
          title: sc.title,
          snippet: sc.question,
          hay: stripDiacritics(`đối chiếu 4 học phái nam phái trung châu vương đình chi khâm thiên tứ hóa lý học linh khu ${allText}`)
        });
      });
      if (HANDBOOK.starterPack) {
        const sp = HANDBOOK.starterPack;
        (sp.stems || []).forEach(s => {
          SEARCH_INDEX.push({
            kind: 'starter', idx: 'canchi',
            badge: 'Nhập môn 0→1 · 10 Thiên Can',
            title: `Thiên Can ${s.can} (${s.yy} ${s.el})`,
            snippet: `${s.hop} · Ngũ Hổ Độn khởi ${s.danCan} — ${s.note}`,
            hay: stripDiacritics(`nhập môn thiên can ${s.can} ${s.yy} ${s.el} ${s.hop} ${s.danCan} ngũ hổ độn ${s.note}`)
          });
        });
        (sp.branches || []).forEach(b => {
          SEARCH_INDEX.push({
            kind: 'starter', idx: 'canchi',
            badge: 'Nhập môn 0→1 · 12 Địa Chi & Giờ sinh',
            title: `Chi ${b.chi} (${b.time}) · ${b.el}`,
            snippet: `${b.group} · Tam Hợp ${b.tamHop} · Nhị Hợp ${b.nhiHop} · Lục Xung ${b.xung}`,
            hay: stripDiacritics(`nhập môn địa chi giờ sinh ${b.chi} ${b.time} ${b.el} ${b.group} ${b.tamHop} ${b.nhiHop} ${b.xung}`)
          });
        });
        (sp.cucTable || []).forEach(c => {
          SEARCH_INDEX.push({
            kind: 'starter', idx: 'cuc',
            badge: 'Nhập môn 0→1 · 5 Cục Ngũ Hành',
            title: `${c.name} (Đại hạn 1: ${c.firstDecade})`,
            snippet: c.note,
            hay: stripDiacritics(`nhập môn cục ngũ hành đại hạn ${c.name} ${c.startAge} ${c.firstDecade} ${c.el} ${c.note}`)
          });
        });
        (sp.threeRings || []).forEach(rg => {
          (rg.stars || []).forEach(st => {
            SEARCH_INDEX.push({
              kind: 'ring', idx: `ring:${rg.id}`,
              badge: `3 Vòng sao · ${rg.title}`,
              title: `${st.name} (${st.el} · ${st.tone})`,
              snippet: st.meaning,
              hay: stripDiacritics(`3 vòng sao ${rg.title} ${rg.pillar} ${st.name} ${st.el} ${st.tone} ${st.meaning}`)
            });
          });
        });
        (sp.minorStars || []).forEach(ms => {
          SEARCH_INDEX.push({
            kind: 'ring', idx: 'minor',
            badge: `Trung & Tiểu tinh · ${ms.group}`,
            title: ms.name,
            snippet: ms.role,
            hay: stripDiacritics(`trung tinh tiểu tinh ${ms.name} ${ms.group} ${ms.el} ${ms.role}`)
          });
        });
      }
      if (HANDBOOK.practiceLab) {
        SEARCH_INDEX.push({
          kind: 'lab', idx: 'calc',
          badge: 'Phòng Luyện tập & Lab · Gói C',
          title: 'Máy tra Khởi lá số cơ bản (An Mệnh · Thân · Tứ Hóa · Lộc Tồn)',
          snippet: 'Nhập Can Chi năm sinh, giới tính, tháng âm và giờ sinh để định Mệnh, Thân, chiều Đại hạn, Ngũ Hổ Độn và Tứ Hóa.',
          hay: stripDiacritics('máy tra khởi lá số an mệnh an thân chiều đại hạn ngũ hổ độn lộc tồn thái tuế phòng luyện tập lab gói c')
        });
        (HANDBOOK.practiceLab.caseWalkthroughs || []).forEach(cw => {
          SEARCH_INDEX.push({
            kind: 'lab', idx: `case:${cw.id}`,
            badge: `Mổ xẻ Ca mẫu · ${cw.ref}`,
            title: cw.title,
            snippet: cw.summary,
            hay: stripDiacritics(`mổ xẻ ca mẫu từng bước ${cw.domain} ${cw.ref} ${cw.title} ${cw.summary} ${cw.steps.map(s => s.text || s.detail || '').join(' ')}`)
          });
        });
        SEARCH_INDEX.push({
          kind: 'lab', idx: 'quiz',
          badge: 'Phòng Luyện tập & Lab · Gói C',
          title: 'Trắc nghiệm thực chiến Tử Vi (26 câu có trích dẫn nguồn)',
          snippet: 'Kiểm tra kiến thức Can Chi, 12 Cung, 14 Chính tinh, Đắc/Hãm, Tứ Hóa, Vô Chính Diệu, Cách cục và 7 Ca mẫu thực chiến.',
          hay: stripDiacritics('trắc nghiệm thực chiến quiz kiểm tra kiến thức tự học tử vi gói c')
        });
      }
      if (HANDBOOK.starterPack && HANDBOOK.starterPack.tuViConfigs) {
        HANDBOOK.starterPack.tuViConfigs.forEach(c => {
          SEARCH_INDEX.push({
            kind: 'ring', idx: 'configs',
            badge: `12 Thế đứng Tử Vi · ${c.axis}`,
            title: `${c.title} (${c.pair})`,
            snippet: c.note,
            hay: stripDiacritics(`12 thế đứng tử vi 60 tinh hệ song tinh ${c.axis} ${c.title} ${c.pair} ${c.note}`)
          });
        });
        SEARCH_INDEX.push({
          kind: 'starter', idx: 'time',
          badge: 'Nhập môn 0→1 · Định thời & Lập lá số',
          title: 'Quy chuẩn Mùng 1 Tết vs. Lập Xuân, Tháng nhuận, Giờ Tý sớm & Song sinh',
          snippet: 'Cách xử lý tháng nhuận, giờ Tý sớm 23h–24h, 4 bước hiệu chỉnh giờ sinh và bảng an nhanh Khôi Việt, Tả Hữu, Xương Khúc.',
          hay: stripDiacritics('mùng 1 tết lập xuân tháng nhuận giờ tý sớm 23h định giờ sinh hiệu chỉnh lá số song sinh thiên khôi thiên việt tả phù hữu bật văn xương văn khúc')
        });
      }
      if (HANDBOOK.starterPack && HANDBOOK.starterPack.vcdGuide) {
        const vg = HANDBOOK.starterPack.vcdGuide;
        SEARCH_INDEX.push({
          kind: 'ring', idx: 'vcd',
          badge: 'Chuyên đề Học thuật · Mệnh VCD',
          title: vg.title,
          snippet: vg.statsNote,
          hay: stripDiacritics(`mệnh vô chính diệu vcd tá tinh an cung đắc tam không nhật nguyệt tịnh minh hung tinh đắc địa độc thủ ${vg.title} ${vg.statsNote} ${vg.mythBusting}`)
        });
      }
      if (HANDBOOK.canonicalSources && Array.isArray(HANDBOOK.canonicalSources.tiers)) {
        const cs = HANDBOOK.canonicalSources;
        SEARCH_INDEX.push({
          kind: 'library', idx: 'canonical',
          badge: 'Kho PDF & Tài liệu · 4 Tầng Nguồn',
          title: cs.title,
          snippet: cs.subtitle,
          hay: stripDiacritics(`thư mục nguồn học thuật kinh điển 4 tầng toàn thư toàn tập trung châu vương đình chi khâm thiên thái thứ lang thiên lương linh khu ${cs.tiers.map(t => t.works.map(w => w.title + ' ' + w.author).join(' ')).join(' ')}`)
        });
      }
      LIB_INDEX = HANDBOOK.appendixA.map(v => {
        const hay = stripDiacritics(`${v.label} tập ${v.num} ${v.topic} ${v.highlights}`);
        SEARCH_INDEX.push({
          kind: 'pdf',
          badge: `Kho PDF · Tập ${v.num}`,
          title: `${v.label} — ${v.topic}`,
          snippet: v.highlights,
          url: v.url,
          pdfTitle: `Tuyển tập Tử Vi chọn lọc — Tập ${v.num}`,
          pdfHint: v.topic,
          hay
        });
        return { v, hay };
      });
    }

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('ios-toast');
      const txt = document.getElementById('ios-toast-text');
      if (!el || !txt) return;
      txt.textContent = msg;
      el.classList.remove('opacity-0', '-translate-y-2');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', '-translate-y-2');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 1900);
    }

    function initStaticLucide() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function applyTheme() {
      const htmlEl = document.documentElement;
      htmlEl.classList.remove('dark', 'warm-dim', 'sepia');
      const metaTheme = document.getElementById('meta-theme-color');
      const btn = document.getElementById('theme-cycle-btn');
      if (state.theme === 'sepia') {
        htmlEl.classList.add('sepia');
        if (metaTheme) metaTheme.setAttribute('content', '#F3EBD8');
        if (btn) btn.innerHTML = '<svg viewBox="0 0 24 24" class="w-4 h-4 text-[#8A6126]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
      } else if (state.theme === 'dark') {
        htmlEl.classList.add('dark');
        if (metaTheme) metaTheme.setAttribute('content', '#110E14');
        if (btn) btn.innerHTML = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
      } else if (state.theme === 'warm-dim') {
        htmlEl.classList.add('dark', 'warm-dim');
        if (metaTheme) metaTheme.setAttribute('content', '#18120D');
        if (btn) btn.innerHTML = '<svg viewBox="0 0 24 24" class="w-4 h-4 text-[#E8B874]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
      } else {
        if (metaTheme) metaTheme.setAttribute('content', '#FAF7F2');
        if (btn) btn.innerHTML = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
      }
      document.querySelectorAll('.theme-opt-btn').forEach(b => {
        const active = b.dataset.themeOpt === state.theme;
        b.className = 'theme-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
      const warmLbl = document.getElementById('sheet-warm-label');
      const warmBtn = document.getElementById('sheet-warm-btn');
      if (warmLbl && warmBtn) {
        const isWarm = state.theme === 'warm-dim';
        warmLbl.textContent = isWarm ? 'Đang Đọc đêm' : 'Đọc đêm';
        warmBtn.className = 'h-8 px-2.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 transition-colors ' +
          (isWarm ? 'bg-[#B3833E]/25 text-[#E8B874]' : 'bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1]');
      }
    }

    function applyFontScale() {
      document.body.classList.remove('font-scale-sm', 'font-scale-md', 'font-scale-lg', 'font-scale-xl');
      document.body.classList.add('font-scale-' + state.fontScale);
      document.querySelectorAll('.font-opt-btn').forEach(btn => {
        const active = btn.dataset.fontOpt === state.fontScale;
        btn.className = 'font-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
    }

    function applyFontFamily() {
      document.body.classList.toggle('font-body-serif', state.fontFamily === 'serif');
      document.querySelectorAll('.family-opt-btn').forEach(btn => {
        const active = btn.dataset.familyOpt === state.fontFamily;
        btn.className = 'family-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (btn.dataset.familyOpt === 'serif' ? 'font-editorial ' : '') +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
      const sBtn = document.getElementById('sheet-font-family-btn');
      if (sBtn) {
        sBtn.textContent = state.fontFamily === 'serif' ? 'Serif' : 'Sans';
        sBtn.classList.toggle('font-editorial', state.fontFamily === 'serif');
      }
    }


    function applyReadingRhythm() {
      document.body.classList.remove('lh-compact', 'lh-normal', 'lh-relaxed', 'rw-narrow', 'rw-wide');
      const lh = ['compact', 'normal', 'relaxed'].includes(state.lineHeight) ? state.lineHeight : 'normal';
      const rw = ['narrow', 'wide'].includes(state.readingWidth) ? state.readingWidth : 'narrow';
      document.body.classList.add('lh-' + lh, 'rw-' + rw);
      document.querySelectorAll('.lh-opt-btn').forEach(btn => {
        const active = btn.dataset.lhOpt === lh;
        btn.className = 'lh-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
      document.querySelectorAll('.rw-opt-btn').forEach(btn => {
        const active = btn.dataset.rwOpt === rw;
        btn.className = 'rw-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
    }

    function buildSheetTocAndReadTime(bodyEl, baseMeta) {
      const tocBar = document.getElementById('sheet-toc-bar');
      const metaEl = document.getElementById('sheet-meta');
      if (!bodyEl) return;
      // Estimate reading time (~210 words/min for Vietnamese analytical prose)
      const rawText = (bodyEl.innerText || bodyEl.textContent || '').trim();
      const words = rawText ? rawText.split(/\s+/).length : 0;
      const mins = Math.max(1, Math.round(words / 210));
      if (metaEl) {
        metaEl.textContent = baseMeta ? `${baseMeta} · ~${mins} phút đọc` : `~${mins} phút đọc`;
      }
      if (!tocBar) return;
      const headings = Array.from(bodyEl.querySelectorAll('h3')).filter(h => {
        const t = (h.textContent || '').trim();
        return t.length >= 3 && !h.closest('#sheet-note-wrap');
      });
      if (headings.length < 2) {
        tocBar.classList.add('hidden');
        tocBar.innerHTML = '';
        return;
      }
      headings.forEach((h, i) => { h.dataset.tocIdx = String(i); });
      tocBar.innerHTML = `<span class="text-[10px] font-bold uppercase tracking-wider text-muted shrink-0 mr-0.5">Mục lục:</span>` +
        headings.map((h, i) => {
          const label = (h.textContent || '').trim();
          const shortLbl = label.length > 28 ? label.slice(0, 27) + '…' : label;
          return `<button type="button" data-sheet-toc-idx="${i}" class="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/[0.045] dark:bg-white/[0.08] hover:bg-[#8C2D3D]/15 hover:text-[#8C2D3D] dark:hover:text-[#E89AA9] transition-colors">${esc(shortLbl)}</button>`;
        }).join('');
      tocBar.classList.remove('hidden');
    }

    // === In-Article Find & Highlight ===
    let sheetFindMarks = [];
    let sheetFindCur = -1;
    function clearSheetFindHighlights() {
      const body = document.getElementById('sheet-body');
      if (!body) return;
      body.querySelectorAll('mark.sheet-find-mark').forEach(mk => {
        const txt = document.createTextNode(mk.textContent || '');
        mk.replaceWith(txt);
      });
      body.normalize();
      sheetFindMarks = [];
      sheetFindCur = -1;
      const cnt = document.getElementById('sheet-find-count');
      if (cnt) cnt.textContent = '0/0';
    }
    function runSheetFind(query) {
      clearSheetFindHighlights();
      const q = String(query || '').trim();
      const body = document.getElementById('sheet-body');
      const cnt = document.getElementById('sheet-find-count');
      if (!q || !body) { if (cnt) cnt.textContent = '0/0'; return; }
      const qLower = q.toLowerCase();
      const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const p = node.parentElement;
          if (!p || p.closest('textarea, input, button, script, style, #sheet-note-wrap')) return NodeFilter.FILTER_REJECT;
          return node.nodeValue.toLowerCase().includes(qLower) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) textNodes.push(n);
      textNodes.forEach(node => {
        const val = node.nodeValue;
        const valLower = val.toLowerCase();
        const frag = document.createDocumentFragment();
        let pos = 0;
        let idx;
        while ((idx = valLower.indexOf(qLower, pos)) !== -1) {
          if (idx > pos) frag.appendChild(document.createTextNode(val.slice(pos, idx)));
          const mk = document.createElement('mark');
          mk.className = 'sheet-find-mark';
          mk.textContent = val.slice(idx, idx + q.length);
          frag.appendChild(mk);
          sheetFindMarks.push(mk);
          pos = idx + q.length;
        }
        if (pos < val.length) frag.appendChild(document.createTextNode(val.slice(pos)));
        node.replaceWith(frag);
      });
      if (sheetFindMarks.length > 0) {
        stepSheetFind(0, true);
      } else if (cnt) {
        cnt.textContent = '0/0';
      }
    }
    function stepSheetFind(delta, absolute = false) {
      const cnt = document.getElementById('sheet-find-count');
      if (!sheetFindMarks.length) { if (cnt) cnt.textContent = '0/0'; return; }
      sheetFindMarks.forEach(m => m.classList.remove('is-current'));
      sheetFindCur = absolute ? delta : (sheetFindCur + delta + sheetFindMarks.length) % sheetFindMarks.length;
      const cur = sheetFindMarks[sheetFindCur];
      cur.classList.add('is-current');
      cur.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (cnt) cnt.textContent = `${sheetFindCur + 1}/${sheetFindMarks.length}`;
    }

    // === Vietnamese Text-to-Speech (Web Speech API) ===
    const TTS_RATES = [0.9, 1.0, 1.25];
    let ttsRateIdx = 1;
    let ttsActive = false;
    function syncTtsUI() {
      const btn = document.getElementById('sheet-tts-btn');
      const lbl = document.getElementById('sheet-tts-label');
      const rateBtn = document.getElementById('sheet-tts-rate-btn');
      if (btn) {
        btn.className = 'h-8 px-2.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 transition-colors ' +
          (ttsActive ? 'bg-[#8C2D3D] text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1]');
      }
      if (lbl) lbl.textContent = ttsActive ? 'Dừng' : 'Nghe';
      if (rateBtn) {
        rateBtn.classList.toggle('hidden', !ttsActive);
        rateBtn.textContent = TTS_RATES[ttsRateIdx].toFixed(2).replace(/0$/, '') + 'x';
      }
    }
    function stopSheetTts() {
      ttsActive = false;
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (_) {}
      syncTtsUI();
    }
    function startSheetTts() {
      if (!('speechSynthesis' in window)) {
        showToast('Trình duyệt hiện tại không hỗ trợ đọc giọng nói (TTS)');
        return;
      }
      const body = document.getElementById('sheet-body');
      if (!body) return;
      const clone = body.cloneNode(true);
      clone.querySelectorAll('#sheet-note-wrap, button, details.cite-accordion, figure').forEach(el => el.remove());
      const cleanText = (clone.innerText || clone.textContent || '').replace(/\s+/g, ' ').trim();
      if (!cleanText) return;
      try { window.speechSynthesis.cancel(); } catch (_) {}
      const utter = new SpeechSynthesisUtterance(cleanText.slice(0, 12000));
      utter.lang = 'vi-VN';
      utter.rate = TTS_RATES[ttsRateIdx];
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const viVoice = voices.find(v => (v.lang || '').toLowerCase().startsWith('vi'));
      if (viVoice) utter.voice = viVoice;
      utter.onend = () => { ttsActive = false; syncTtsUI(); };
      utter.onerror = () => { ttsActive = false; syncTtsUI(); };
      ttsActive = true;
      syncTtsUI();
      window.speechSynthesis.speak(utter);
    }

    // === Idle Prefetch Next Article 2K Illustration ===
    function prefetchNextSheetArt(type, index) {
      const nextIdx = index + 1;
      let nextSrc = '';
      if (type === 'section' && HANDBOOK.sections[nextIdx]) {
        nextSrc = ART_ASSETS.sections[HANDBOOK.sections[nextIdx].num] || '';
      } else if (type === 'star' && HANDBOOK.stars[nextIdx]) {
        nextSrc = ART_ASSETS.stars[HANDBOOK.stars[nextIdx].num] || '';
      } else if (type === 'palace' && HANDBOOK.palaces[nextIdx]) {
        nextSrc = ART_ASSETS.palaces[HANDBOOK.palaces[nextIdx].id] || '';
      } else if (type === 'formation' && HANDBOOK.formations[nextIdx]) {
        nextSrc = ART_ASSETS.formations[HANDBOOK.formations[nextIdx].id] || '';
      }
      if (!nextSrc) return;
      const run = () => { const img = new Image(); img.decoding = 'async'; img.src = nextSrc; };
      if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2500 });
      else setTimeout(run, 900);
    }

    function applyPdfMode() {
      document.querySelectorAll('.pdf-opt-btn').forEach(btn => {
        const active = btn.dataset.pdfOpt === state.pdfMode;
        btn.className = 'pdf-opt-btn h-9 rounded-full text-xs font-semibold transition-colors ' +
          (active ? 'bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'text-[#6E6661] dark:text-[#A49B96]');
      });
    }

    function openPdfReader(title, viewUrl, pageHint) {
      if (viewUrl && !viewUrl.startsWith('blob:') && state.pdfMode === 'external') {
        window.open(viewUrl, '_blank', 'noopener,noreferrer');
        showToast('Đang mở PDF trên Google Drive');
        return;
      }
      const sheet = document.getElementById('pdf-sheet');
      const backdrop = document.getElementById('pdf-backdrop');
      const panel = document.getElementById('pdf-panel');
      const iframe = document.getElementById('pdf-iframe');
      const loading = document.getElementById('pdf-loading');
      const extLink = document.getElementById('pdf-external-link');

      document.getElementById('pdf-sheet-title').textContent = title || 'Đọc tài liệu PDF';
      document.getElementById('pdf-page-hint').textContent = pageHint || 'Xem trực tiếp từ Google Drive';

      if (viewUrl.startsWith('blob:')) {
        document.getElementById('pdf-badge').textContent = 'PDF MÁY';
        extLink.classList.add('hidden');
        iframe.src = viewUrl;
      } else {
        document.getElementById('pdf-badge').textContent = 'DRIVE PDF';
        extLink.classList.remove('hidden');
        extLink.href = viewUrl;
        iframe.src = toDrivePreviewUrl(viewUrl);
      }

      loading.classList.remove('hidden');
      iframe.onload = () => loading.classList.add('hidden');

      sheet.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        panel.classList.remove('translate-y-full', 'sm:translate-y-8');
      });
    }

    function closePdfReader() {
      const sheet = document.getElementById('pdf-sheet');
      const backdrop = document.getElementById('pdf-backdrop');
      const panel = document.getElementById('pdf-panel');
      const iframe = document.getElementById('pdf-iframe');
      backdrop.classList.add('opacity-0');
      panel.classList.add('translate-y-full', 'sm:translate-y-8');
      if (document.getElementById('article-sheet').classList.contains('hidden')) {
        document.body.style.overflow = '';
      }
      setTimeout(() => {
        sheet.classList.add('hidden');
        iframe.src = 'about:blank';
        if (state.activeBlobUrl) {
          URL.revokeObjectURL(state.activeBlobUrl);
          state.activeBlobUrl = null;
        }
      }, 240);
    }

    function updateProgressUI() {
      const readCount = Object.keys(state.readCore).filter(k => state.readCore[k]).length;
      const totalCore = HANDBOOK.sections.length + HANDBOOK.stars.length;
      const pct = totalCore > 0 ? Math.round((readCount / totalCore) * 100) : 0;

      const headerTxt = document.getElementById('header-progress-text');
      if (headerTxt) headerTxt.textContent = `${readCount}/${totalCore} mục`;

      const ovLabel = document.getElementById('overview-progress-label');
      if (ovLabel) ovLabel.textContent = `${readCount} / ${totalCore} mục (${pct}%)`;
      const ovFill = document.getElementById('overview-progress-fill');
      if (ovFill) ovFill.style.width = `${pct}%`;

      const bmKeys = Object.keys(state.bookmarks).filter(k => state.bookmarks[k]);
      const bmCountEl = document.getElementById('overview-bookmark-count');
      if (bmCountEl) bmCountEl.textContent = `${bmKeys.length} mục đã lưu`;
      const bmDot = document.getElementById('bookmark-dot');
      if (bmDot) bmDot.classList.toggle('hidden', bmKeys.length === 0);

      const volReadCount = Object.keys(state.readVols).filter(k => state.readVols[k]).length;
      const libBadge = document.getElementById('library-read-badge');
      if (libBadge) libBadge.textContent = `${volReadCount}/49 đã đọc`;

      const stageCount = Object.keys(state.checkedStages).filter(k => state.checkedStages[k]).length;
      const rmBadge = document.getElementById('roadmap-progress-badge');
      if (rmBadge) rmBadge.textContent = `${stageCount}/${HANDBOOK.practice.roadmap.length} chặng`;

      renderRecentStrip();
      renderBookmarksStrip();
      renderSettingsBookmarks();
      if (typeof renderSettingsNotes === 'function') renderSettingsNotes();
      if (typeof renderSettingsHighlights === 'function') renderSettingsHighlights();
    }

    function getItemMetaById(id) {
      if (id.startsWith('mang-')) {
        const idx = HANDBOOK.sections.findIndex(s => s.id === id);
        if (idx >= 0) return { type: 'section', index: idx, badge: `Mảng ${HANDBOOK.sections[idx].num}`, title: HANDBOOK.sections[idx].title };
      }
      if (id.startsWith('sao-')) {
        const idx = HANDBOOK.stars.findIndex(s => s.id === id);
        if (idx >= 0) return { type: 'star', index: idx, badge: `Chính tinh #${HANDBOOK.stars[idx].num}`, title: HANDBOOK.stars[idx].name };
      }
      if (id.startsWith('aux-')) {
        const idx = (HANDBOOK.auxStars || []).findIndex(a => a.id === id);
        if (idx >= 0) return { type: 'aux', index: idx, badge: HANDBOOK.auxStars[idx].group, title: HANDBOOK.auxStars[idx].name };
      }
      if (id.startsWith('pal-')) {
        const idx = (HANDBOOK.palaces || []).findIndex(p => p.id === id);
        if (idx >= 0) return { type: 'palace', index: idx, badge: HANDBOOK.palaces[idx].zoneLabel, title: HANDBOOK.palaces[idx].name };
      }
      if (id.startsWith('form-')) {
        const idx = (HANDBOOK.formations || []).findIndex(f => f.id === id);
        if (idx >= 0) {
          const fm = HANDBOOK.formations[idx];
          return { type: 'formation', index: idx, badge: fm.kind === 'cat' ? 'Cát cách' : 'Hung cách', title: fm.name };
        }
      }
      if (id.startsWith('app-')) {
        const idx = (HANDBOOK.appliedTopics || []).findIndex(a => a.id === id);
        if (idx >= 0) {
          const ap = HANDBOOK.appliedTopics[idx];
          return { type: 'applied', index: idx, badge: `Ứng dụng ${ap.domainCode} · ${ap.domainLabel}`, title: ap.name };
        }
      }
      return null;
    }

    function recordRecent(type, index, itemId, badge, title) {
      if (!itemId || !title) return;
      const key = type + ':' + itemId;
      state.recentItems = [
        { type, index, id: itemId, badge, title, key, ts: Date.now() },
        ...(state.recentItems || []).filter(it => it.key !== key)
      ].slice(0, 8);
      saveState();
      renderRecentStrip();
    }

    function renderRecentStrip() {
      renderContinueReadingStrip();
      const wrap = document.getElementById('overview-recent-wrap');
      const list = document.getElementById('overview-recent-list');
      if (!wrap || !list) return;
      const items = state.recentItems || [];
      if (items.length === 0) {
        wrap.classList.add('hidden');
        list.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');
      list.innerHTML = items.map(it => `
        <button type="button" data-open-type="${esc(it.type)}" data-open-idx="${it.index}"
          class="ios-card ios-card-press shrink-0 w-52 rounded-[18px] p-3.5 text-left space-y-1">
          <span class="text-[10.5px] font-semibold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D] block truncate">${esc(it.badge)}</span>
          <p class="text-[13px] font-semibold line-clamp-2 leading-snug">${esc(it.title)}</p>
        </button>
      `).join('');
    }

    function renderBookmarksStrip() {
      const wrap = document.getElementById('overview-bookmarks-wrap');
      const list = document.getElementById('overview-bookmarks-list');
      if (!wrap || !list) return;
      const keys = Object.keys(state.bookmarks).filter(k => state.bookmarks[k]);
      if (keys.length === 0) {
        wrap.classList.add('hidden');
        list.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');
      list.innerHTML = keys.map(id => {
        const info = getItemMetaById(id);
        if (!info) return '';
        return `
          <button type="button" data-open-type="${info.type}" data-open-idx="${info.index}"
            class="ios-card ios-card-press shrink-0 w-52 rounded-[18px] p-3.5 text-left space-y-1">
            <span class="text-[10.5px] font-semibold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">${esc(info.badge)}</span>
            <p class="text-[13px] font-semibold line-clamp-2 leading-snug">${esc(info.title)}</p>
          </button>
        `;
      }).join('');
    }

    function renderSettingsBookmarks() {
      const list = document.getElementById('settings-bookmarks-list');
      const cnt = document.getElementById('settings-bm-count');
      if (!list || !cnt) return;
      const keys = Object.keys(state.bookmarks).filter(k => state.bookmarks[k]);
      cnt.textContent = `${keys.length} mục`;
      if (keys.length === 0) {
        list.innerHTML = `<p class="text-xs text-[#6E6661] dark:text-[#A49B96] text-muted py-3 text-center rounded-[14px] bg-black/[0.03] dark:bg-white/[0.04]">Chưa có mục nào được lưu. Chạm biểu tượng dấu trang khi đọc Mảng hoặc Chính tinh.</p>`;
        return;
      }
      list.innerHTML = keys.map(id => {
        const info = getItemMetaById(id);
        if (!info) return '';
        return `
          <div class="flex items-center justify-between gap-2 p-2.5 rounded-[14px] bg-black/[0.035] dark:bg-white/[0.05] warm-surface">
            <button type="button" data-open-type="${info.type}" data-open-idx="${info.index}" data-close-settings="1" class="text-left min-w-0 flex-1">
              <span class="text-[10.5px] font-semibold text-[#8C2D3D] dark:text-[#E07A8E] block">${esc(info.badge)}</span>
              <span class="text-xs font-semibold truncate block">${esc(info.title)}</span>
            </button>
            <button type="button" data-remove-bm="${esc(id)}" aria-label="Bỏ lưu" class="w-7 h-7 rounded-full hover:bg-black/10 dark:hover:bg-white/10 flex items-center justify-center text-[#6E6661] dark:text-[#A49B96] shrink-0">
              ${SVG_UI.x}
            </button>
          </div>
        `;
      }).join('');
    }

    function runViewTransition(updateFn) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced && typeof document.startViewTransition === 'function') {
        try { document.startViewTransition(() => updateFn()); return; } catch (_) {}
      }
      updateFn();
    }

    function switchTab(tabName) {
      const changed = state.activeTab !== tabName;
      state.activeTab = tabName;
      const applySwitch = () => {
        ['overview', 'sections', 'stars', 'practice', 'library'].forEach(t => {
          const sec = document.getElementById('tab-' + t);
          if (sec) sec.classList.toggle('hidden', t !== tabName);
        });
      };
      if (changed) runViewTransition(applySwitch);
      else applySwitch();
      document.querySelectorAll('.nav-tab').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.className = 'nav-tab flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-full transition-colors ' +
          (active
            ? 'bg-[#8C2D3D]/12 dark:bg-[#E07A8E]/15 text-[#8C2D3D] dark:text-[#E07A8E] font-semibold'
            : 'text-[#7C7470] dark:text-[#A49B96] font-medium');
      });
      document.querySelectorAll('.side-tab').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.className = 'side-tab w-full flex items-center gap-2.5 px-3 h-10 rounded-[13px] text-[13px] transition-colors ' +
          (active
            ? 'bg-[#8C2D3D]/12 dark:bg-[#E07A8E]/15 text-[#8C2D3D] dark:text-[#E07A8E] font-semibold'
            : 'text-[#5C534E] dark:text-[#BDB5B0] font-medium hover:bg-black/[0.045] dark:hover:bg-white/[0.06]');
      });
      renderActiveTabIfDirty();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const ART_ASSETS = {
      hero: './assets/img/sections/hero-cover.webp',
      sections: {
        1: './assets/img/sections/mang-1.webp',
        2: './assets/img/sections/mang-2.webp',
        3: './assets/img/sections/mang-3.webp',
        4: './assets/img/sections/mang-4.webp',
        5: './assets/img/sections/mang-5.webp',
        6: './assets/img/sections/mang-6.webp',
        7: './assets/img/sections/mang-7.webp',
        8: './assets/img/sections/mang-8.webp'
      },
      stars: {
        1: './assets/img/stars/star-tu-vi.webp',
        2: './assets/img/stars/star-thien-phu.webp',
        3: './assets/img/stars/star-vu-khuc.webp',
        4: './assets/img/stars/star-thien-tuong.webp',
        5: './assets/img/stars/star-thien-co.webp',
        6: './assets/img/stars/star-thai-duong.webp',
        7: './assets/img/stars/star-thien-dong.webp',
        8: './assets/img/stars/star-thai-am.webp',
        9: './assets/img/stars/star-cu-mon.webp',
        10: './assets/img/stars/star-liem-trinh.webp',
        11: './assets/img/stars/star-tham-lang.webp',
        12: './assets/img/stars/star-that-sat.webp',
        13: './assets/img/stars/star-pha-quan.webp',
        14: './assets/img/stars/star-thien-luong.webp'
      },
      topics: {
        vcd: './assets/img/topics/vcd-guide.webp',
        tuHoa: './assets/img/topics/tu-hoa-overview.webp',
        aux: './assets/img/topics/aux-stars-balance.webp',
        chart12: './assets/img/topics/chart-12-geometry.webp',
        timing: './assets/img/topics/dynamic-timing-layers.webp',
        schools: './assets/img/topics/schools-4-overview.webp',
        starter: './assets/img/topics/starter-canchi-elements.webp',
        starterCuc: './assets/img/topics/starter-nguhanh-cuc.webp',
        starterTime: './assets/img/topics/starter-time-calendar.webp',
        rings: './assets/img/topics/rings-brightness-matrix.webp',
        ringsCycles: './assets/img/topics/rings-three-cycles.webp',
        ringsConfigs: './assets/img/topics/rings-12-configs.webp',
        palaces: './assets/img/topics/palaces-12-axes.webp',
        guide: './assets/img/topics/practice-5-steps.webp',
        applied: './assets/img/topics/applied-3-domains.webp',
        lab: './assets/img/topics/lab-interactive-studio.webp',
        library: './assets/img/topics/library-49-canonical.webp'
      },
      formations: {
        'form-cuc-huong-ly-minh': './assets/img/topics/form-cuc-huong-ly-minh.webp',
        'form-minh-chau-xuat-hai': './assets/img/topics/form-minh-chau-xuat-hai.webp',
        'form-duong-luong-xuong-loc': './assets/img/topics/form-duong-luong-xuong-loc.webp',
        'form-hoa-tham': './assets/img/topics/form-hoa-tham.webp',
        'form-phu-tuong-trieu-vien': './assets/img/formations/form-phu-tuong-trieu-vien.webp',
        'form-co-nguyet-dong-luong': './assets/img/formations/form-co-nguyet-dong-luong.webp',
        'form-nhat-chieu-loi-mon': './assets/img/formations/form-nhat-chieu-loi-mon.webp',
        'form-nguyet-lang-thien-mon': './assets/img/formations/form-nguyet-lang-thien-mon.webp',
        'form-cu-nhat-dong-cung': './assets/img/formations/form-cu-nhat-dong-cung.webp',
        'form-thach-trung-an-ngoc': './assets/img/formations/form-thach-trung-an-ngoc.webp',
        'form-song-loc-trieu-vien': './assets/img/formations/form-song-loc-trieu-vien.webp',
        'form-sat-pha-tham': './assets/img/formations/form-sat-pha-tham.webp',
        'form-tam-ky-gia-hoi': './assets/img/formations/form-tam-ky-gia-hoi.webp',
        'form-loc-ma-boi-an': './assets/img/formations/form-loc-ma-boi-an.webp',
        'form-tu-phu-trieu-vien': './assets/img/formations/form-tu-phu-trieu-vien.webp',
        'form-quan-than-khanh-hoi': './assets/img/formations/form-quan-than-khanh-hoi.webp',
        'form-that-sat-trieu-dau': './assets/img/formations/form-that-sat-trieu-dau.webp',
        'form-cu-co-dong-lam': './assets/img/formations/form-cu-co-dong-lam.webp',
        'form-duong-da-hoa-linh-ky-hinh': './assets/img/formations/form-duong-da-hoa-linh-ky-hinh.webp',
        'form-linh-xuong-da-vu': './assets/img/formations/form-linh-xuong-da-vu.webp',
        'form-that-sat-tu-sat': './assets/img/formations/form-that-sat-tu-sat.webp',
        'form-duong-da-giap-ky': './assets/img/formations/form-duong-da-giap-ky.webp',
        'form-hoa-linh-giap-menh': './assets/img/formations/form-hoa-linh-giap-menh.webp',
        'form-hinh-ky-giap-an': './assets/img/formations/form-hinh-ky-giap-an.webp',
        'form-ky-sat-giao-xung': './assets/img/formations/form-ky-sat-giao-xung.webp',
        'form-khong-kiep-tai-phuc': './assets/img/formations/form-khong-kiep-tai-phuc.webp',
        'form-nhat-nguyet-phan-boi': './assets/img/formations/form-nhat-nguyet-phan-boi.webp',
        'form-ma-dau-doi-kiem': './assets/img/formations/form-ma-dau-doi-kiem.webp',
        'form-menh-ly-phung-khong': './assets/img/formations/form-menh-ly-phung-khong.webp',
        'form-phiem-thuy-dao-hoa': './assets/img/formations/form-phiem-thuy-dao-hoa.webp',
        'form-cu-phung-tu-sat': './assets/img/formations/form-cu-phung-tu-sat.webp',
        'form-phong-luu-thai-truong': './assets/img/formations/form-phong-luu-thai-truong.webp'
      },
      palaces: {
        'pal-menh': './assets/img/palaces/palace-menh.webp',
        'pal-tai': './assets/img/palaces/palace-tai.webp',
        'pal-quan': './assets/img/palaces/palace-quan.webp',
        'pal-di': './assets/img/palaces/palace-di.webp',
        'pal-phu': './assets/img/palaces/palace-phu.webp',
        'pal-tu': './assets/img/palaces/palace-tu.webp',
        'pal-phumau': './assets/img/palaces/palace-phumau.webp',
        'pal-huynh': './assets/img/palaces/palace-huynh.webp',
        'pal-dien': './assets/img/palaces/palace-dien.webp',
        'pal-phuc': './assets/img/palaces/palace-phuc.webp',
        'pal-tat': './assets/img/palaces/palace-tat.webp',
        'pal-no': './assets/img/palaces/palace-no.webp'
      },
      aux: {
        'aux-ta-huu': './assets/img/aux/aux-ta-huu.webp',
        'aux-xuong-khuc': './assets/img/aux/aux-xuong-khuc.webp',
        'aux-khoi-viet': './assets/img/aux/aux-khoi-viet.webp',
        'aux-khong-kiep': './assets/img/aux/aux-khong-kiep.webp',
        'aux-kinh-da': './assets/img/aux/aux-kinh-da.webp',
        'aux-hoa-linh': './assets/img/aux/aux-hoa-linh.webp',
        'aux-thien-ma': './assets/img/aux/aux-thien-ma.webp',
        'aux-dao-hong-hy': './assets/img/aux/aux-dao-hong-hy.webp',
        'aux-co-qua': './assets/img/aux/aux-co-qua.webp',
        'aux-thien-hinh': './assets/img/aux/aux-thien-hinh.webp',
        'aux-quan-phuc': './assets/img/aux/aux-quan-phuc.webp',
        'aux-thai-phong': './assets/img/aux/aux-thai-phong.webp'
      }
    };

    function artThumbPath(src) {
      if (!src || typeof src !== 'string') return src;
      if (!src.startsWith('./assets/img/') || src.startsWith('./assets/img/thumbs/')) return src;
      return src.replace('./assets/img/', './assets/img/thumbs/');
    }

    function artImgTag(src, alt, cls = '', eager = false, useThumb = false) {
      if (!src) return '';
      const displaySrc = useThumb ? artThumbPath(src) : src;
      const fullAttr = (useThumb && displaySrc !== src) ? ` data-full-src="${src}"` : '';
      return `<img src="${displaySrc}"${fullAttr} alt="${esc(alt)}" class="${cls} art-fade" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.classList.add('is-loaded');this.closest('.art-frame')?.classList.add('art-loaded')" onerror="if(this.dataset.fullSrc && this.getAttribute('src')!==this.dataset.fullSrc){this.src=this.dataset.fullSrc;this.removeAttribute('data-full-src');return;}this.closest('.art-frame')?.classList.add('art-loaded');this.closest('figure') ? (this.closest('figure').style.display='none') : (this.style.display='none')" />`;
    }

    // ================================================================
    // GÓI 3: SAO LƯU JSON · THƯ VIỆN 96 TRANH · LƯU NHIỀU LÁ SỐ CÁ NHÂN
    // ================================================================
    const TOPIC_GALLERY_META = {
      vcd:          { title: 'Vô Chính Diệu & Nguyên tắc Mượn cung', sub: 'Vòng sao & Độ sáng', tab: 'rings', subKey: 'ringsSub', subVal: 'vcd' },
      tuHoa:        { title: '10 Can Tứ Hóa & Phi Tinh', sub: 'Khâm Thiên Tứ Hóa', tab: 'stars', subKey: 'starView', subVal: 'tuhoa' },
      aux:          { title: 'Cân bằng Cát tinh & Lục Sát', sub: 'Hệ thống Phụ tinh', tab: 'stars', subKey: 'starView', subVal: 'aux' },
      chart12:      { title: 'Hình học Bàn đồ 12 Cung & Tam Phương', sub: 'Bàn đồ tương tác', tab: 'stars', subKey: 'starView', subVal: 'chart' },
      timing:       { title: '4 Tầng Vận Hạn Động (Đại–Lưu–Nguyệt–Nhật)', sub: 'Vận hạn & Ứng kỳ', tab: 'practice', subKey: 'pracView', subVal: 'timing' },
      schools:      { title: 'Đối chiếu 4 Trường phái Tử Vi', sub: 'Nam Phái · Bắc Phái · Trung Châu · Khâm Thiên', tab: 'practice', subKey: 'pracView', subVal: 'schools' },
      starter:      { title: 'Tầng 0 — Thiên Can, Địa Chi & Ngũ Hành', sub: 'Nhập môn Tử Vi', tab: 'stars', subKey: 'starView', subVal: 'starter' },
      starterCuc:   { title: 'Tầng 0 — Ngũ Hành Cục & An Tử Vi', sub: 'Nhập môn Tử Vi', tab: 'stars', subKey: 'starView', subVal: 'starter' },
      starterTime:  { title: 'Tầng 0 — Hệ Lịch Âm Dương & 12 Giờ Sinh', sub: 'Nhập môn Tử Vi', tab: 'stars', subKey: 'starView', subVal: 'starter' },
      rings:        { title: 'Ma trận Miếu–Vượng–Đắc–Hãm', sub: 'Vòng sao & Độ sáng', tab: 'rings', subKey: 'ringsSub', subVal: 'matrix' },
      ringsCycles:  { title: '3 Đại Vòng Sao (Thái Tuế · Lộc Tồn · Tràng Sinh)', sub: 'Vòng sao & Độ sáng', tab: 'rings', subKey: 'ringsSub', subVal: 'cycles' },
      ringsConfigs: { title: '12 Thế đứng Tử Vi & Phân bố 14 Chính tinh', sub: 'Vòng sao & Độ sáng', tab: 'rings', subKey: 'ringsSub', subVal: 'configs' },
      palaces:      { title: '12 Cung Vị & 6 Trục Đối Xứng', sub: 'Hệ thống Cung vị', tab: 'stars', subKey: 'starView', subVal: 'palaces' },
      guide:        { title: 'Quy trình Luận giải 5 Bước Thực chiến', sub: 'Hướng dẫn thực hành', tab: 'practice', subKey: 'pracView', subVal: 'guide' },
      applied:      { title: '3 Mảng Ứng dụng (Sự nghiệp · Gia đạo · Tật ách)', sub: 'Thực chiến ứng dụng', tab: 'practice', subKey: 'pracView', subVal: 'applied' },
      lab:          { title: 'Phòng Lab Lập lá số & Ca mẫu 0→1', sub: 'Phòng luyện tập', tab: 'practice', subKey: 'pracView', subVal: 'lab' },
      library:      { title: 'Thư viện 49 Tuyển tập Tử Vi Chọn lọc', sub: 'Kho tư liệu PDF', tab: 'library', subKey: null, subVal: null }
    };

    function buildGalleryCatalog() {
      const items = [];
      items.push({
        id: 'art-hero',
        cat: 'hero_sections',
        badge: 'Ảnh bìa ứng dụng',
        title: 'Thiên bàn Tử Vi Đẩu Số (Bắc Đẩu · Nam Đẩu)',
        subtitle: 'Tranh bìa 16:9 · Trang Tổng quan',
        src: ART_ASSETS.hero,
        portrait: false,
        action: { kind: 'tab', tab: 'overview' }
      });
      (HANDBOOK.sections || []).forEach((sec, idx) => {
        const src = ART_ASSETS.sections && ART_ASSETS.sections[sec.num];
        if (!src) return;
        items.push({
          id: `art-sec-${sec.num}`,
          cat: 'hero_sections',
          badge: `Mảng ${sec.num}`,
          title: sec.title,
          subtitle: 'Kiến thức nền tảng · 16:9',
          src,
          portrait: false,
          action: { kind: 'sheet', type: 'section', index: idx }
        });
      });
      (HANDBOOK.stars || []).forEach((st, idx) => {
        const src = ART_ASSETS.stars && ART_ASSETS.stars[st.num];
        if (!src) return;
        items.push({
          id: `art-star-${st.num}`,
          cat: 'stars',
          badge: `Chính tinh #${st.num}`,
          title: st.name,
          subtitle: `${st.element || ''} · ${st.group || ''}`.replace(/^\s*·\s*|\s*·\s*$/g, ''),
          src,
          portrait: true,
          action: { kind: 'sheet', type: 'star', index: idx }
        });
      });
      (HANDBOOK.auxStars || []).forEach((ax, idx) => {
        const src = ART_ASSETS.aux && ART_ASSETS.aux[ax.id];
        if (!src) return;
        items.push({
          id: `art-aux-${ax.id}`,
          cat: 'aux',
          badge: ax.group || 'Phụ tinh',
          title: ax.name,
          subtitle: 'Thẻ Phụ tinh · 3:4',
          src,
          portrait: true,
          action: { kind: 'sheet', type: 'aux', index: idx }
        });
      });
      (HANDBOOK.palaces || []).forEach((pal, idx) => {
        const src = ART_ASSETS.palaces && ART_ASSETS.palaces[pal.id];
        if (!src) return;
        items.push({
          id: `art-pal-${pal.id}`,
          cat: 'palaces',
          badge: pal.zoneLabel || 'Cung vị',
          title: pal.name,
          subtitle: '12 Cung vị · 16:9',
          src,
          portrait: false,
          action: { kind: 'sheet', type: 'palace', index: idx }
        });
      });
      (HANDBOOK.formations || []).forEach((fm, idx) => {
        const src = ART_ASSETS.formations && ART_ASSETS.formations[fm.id];
        if (!src) return;
        items.push({
          id: `art-form-${fm.id}`,
          cat: 'formations',
          badge: fm.kind === 'cat' ? 'Cát cách' : 'Hung cách',
          title: fm.name,
          subtitle: fm.kind === 'cat' ? 'Cách cục Cát · 16:9' : 'Cách cục Hung · 16:9',
          src,
          portrait: false,
          action: { kind: 'sheet', type: 'formation', index: idx }
        });
      });
      Object.keys(ART_ASSETS.topics || {}).forEach((tk) => {
        const src = ART_ASSETS.topics[tk];
        const meta = TOPIC_GALLERY_META[tk] || { title: tk, sub: 'Chuyên đề · 16:9', tab: 'overview' };
        items.push({
          id: `art-topic-${tk}`,
          cat: 'topics',
          badge: 'Chuyên đề',
          title: meta.title,
          subtitle: meta.sub,
          src,
          portrait: false,
          action: { kind: 'tab', tab: meta.tab, subKey: meta.subKey, subVal: meta.subVal }
        });
      });
      return items;
    }

    function renderGallery() {
      const pillsEl = document.getElementById('gallery-cat-pills');
      const bodyEl = document.getElementById('gallery-grid-body');
      const countEl = document.getElementById('gallery-total-count');
      if (!pillsEl || !bodyEl) return;

      const allItems = buildGalleryCatalog();
      if (countEl) countEl.textContent = String(allItems.length);

      const cats = [
        { id: 'all', label: `Tất cả (${allItems.length})` },
        { id: 'hero_sections', label: `Bìa & 8 Mảng (${allItems.filter(i => i.cat === 'hero_sections').length})` },
        { id: 'stars', label: `14 Chính tinh (${allItems.filter(i => i.cat === 'stars').length})` },
        { id: 'aux', label: `12 Phụ tinh (${allItems.filter(i => i.cat === 'aux').length})` },
        { id: 'palaces', label: `12 Cung vị (${allItems.filter(i => i.cat === 'palaces').length})` },
        { id: 'formations', label: `32 Cách cục (${allItems.filter(i => i.cat === 'formations').length})` },
        { id: 'topics', label: `Chuyên đề & Sơ đồ (${allItems.filter(i => i.cat === 'topics').length})` }
      ];
      const activeCat = state.galleryCat || 'all';
      const q = (state.galleryQuery || '').trim().toLowerCase();

      pillsEl.innerHTML = cats.map(c => `
        <button type="button" data-gallery-cat="${c.id}" class="shrink-0 px-3 h-8 rounded-full text-[11.5px] transition-colors ${activeCat === c.id ? 'bg-[#8C2D3D] text-white font-semibold shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#BDB5B0] font-medium hover:bg-black/[0.08]'}">${esc(c.label)}</button>
      `).join('');

      const filtered = allItems.filter(it => {
        if (activeCat !== 'all' && it.cat !== activeCat) return false;
        if (q) {
          const hay = `${it.title} ${it.badge} ${it.subtitle}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        bodyEl.innerHTML = `<div class="py-12 text-center text-sm text-muted">Không tìm thấy tác phẩm phù hợp với từ khóa "${esc(state.galleryQuery)}".</div>`;
        return;
      }

      const isPortraitGrid = (activeCat === 'stars' || activeCat === 'aux');
      const gridCls = isPortraitGrid
        ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3'
        : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5';

      bodyEl.innerHTML = `
        <div class="${gridCls}">
          ${filtered.map(it => `
            <button type="button" data-gallery-jump="${esc(it.id)}" class="group text-left rounded-[16px] overflow-hidden bg-[#FAF7F2] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.09] hover:border-[#8C2D3D]/45 transition-colors shadow-sm hover:shadow-md flex flex-col">
              <div class="art-frame w-full overflow-hidden bg-[#EFE8DC] dark:bg-black/30 ${it.portrait ? 'aspect-[3/4]' : 'aspect-video'}">
                ${artImgTag(it.src, it.title, 'w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300', false, true)}
              </div>
              <div class="p-3 space-y-1 flex-1 flex flex-col justify-between">
                <div>
                  <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#8C2D3D]/10 text-[#8C2D3D] dark:text-[#E89AA9]">${esc(it.badge)}</span>
                  <h3 class="font-display text-[13.5px] font-bold leading-snug mt-1 line-clamp-2">${esc(it.title)}</h3>
                </div>
                <p class="text-[11px] text-muted truncate">${esc(it.subtitle)}</p>
              </div>
            </button>
          `).join('')}
        </div>
      `;
    }

    function openGallery(cat = 'all') {
      state.galleryCat = cat || 'all';
      state.galleryQuery = '';
      const input = document.getElementById('gallery-search-input');
      if (input) input.value = '';
      renderGallery();
      openModal('gallery-sheet', 'gallery-backdrop', 'gallery-panel');
      if (window.lucide) lucide.createIcons();
    }

    function closeGallery() {
      closeModal('gallery-sheet', 'gallery-backdrop', 'gallery-panel');
    }

    function jumpFromGallery(itemId) {
      const item = buildGalleryCatalog().find(i => i.id === itemId);
      if (!item || !item.action) return;
      closeGallery();
      setTimeout(() => {
        const act = item.action;
        if (act.kind === 'sheet') {
          openSheet(act.type, act.index);
        } else if (act.kind === 'tab') {
          if (act.subKey && act.subVal) state[act.subKey] = act.subVal;
          if (act.tab === 'rings') {
            state.starView = 'rings';
            markDirty('stars');
            switchTab('stars');
          } else {
            markDirty(act.tab);
            switchTab(act.tab);
          }
        }
      }, 180);
    }

    function sanitizeSavedChart(c) {
      if (!c || typeof c !== 'object') return null;
      const id = String(c.id ?? '').trim().slice(0, 64);
      const name = String(c.name ?? '').trim().slice(0, 48);
      if (!id || !name) return null;
      const clampInt = (v, min, max, fallback) => {
        const n = Number(v);
        if (!Number.isFinite(n)) return fallback;
        return Math.min(max, Math.max(min, Math.trunc(n)));
      };
      const tuHoa = ['khamthien', 'trungchau', 'toanthu'].includes(c.labTuHoaSchool) ? c.labTuHoaSchool : 'khamthien';
      const auxSchool = ['namphai', 'bacphai'].includes(c.labAuxSchool) ? c.labAuxSchool : 'namphai';
      return {
        id,
        name,
        labStemIdx: clampInt(c.labStemIdx, 0, 9, 0),
        labBranchIdx: clampInt(c.labBranchIdx, 0, 11, 0),
        labGender: c.labGender === 'nu' ? 'nu' : 'nam',
        labMonth: clampInt(c.labMonth, 1, 12, 1),
        labDay: clampInt(c.labDay, 1, 30, 15),
        labHourIdx: clampInt(c.labHourIdx, 0, 11, 0),
        labTuHoaSchool: tuHoa,
        labAuxSchool: auxSchool,
        savedAt: typeof c.savedAt === 'string' && c.savedAt.trim() ? c.savedAt.slice(0, 40) : new Date().toISOString()
      };
    }

    function sanitizeSavedChartsList(list) {
      if (!Array.isArray(list)) return [];
      const out = [];
      for (const item of list) {
        const clean = sanitizeSavedChart(item);
        if (clean) out.push(clean);
        if (out.length >= 30) break;
      }
      return out;
    }



    function sanitizeHighlightsList(raw) {
      if (!Array.isArray(raw)) return [];
      const out = [];
      for (const item of raw.slice(0, 120)) {
        if (!item || typeof item !== 'object') continue;
        const text = String(item.text || '').trim().slice(0, 600);
        const itemId = String(item.itemId || '').trim().slice(0, 64);
        if (!text || !itemId) continue;
        out.push({
          id: String(item.id || ('hl-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6))).slice(0, 48),
          itemId,
          text,
          createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString()
        });
      }
      return out;
    }

    function renderSettingsHighlights() {
      const list = document.getElementById('settings-hl-list');
      const cnt = document.getElementById('settings-hl-count');
      if (!list || !cnt) return;
      const items = Array.isArray(state.highlights) ? state.highlights : [];
      cnt.textContent = `${items.length} trích dẫn`;
      if (!items.length) {
        list.innerHTML = `<p class="text-xs text-[#6E6661] dark:text-[#A49B96] text-muted py-3 text-center rounded-[14px] bg-black/[0.03] dark:bg-white/[0.04]">Chưa có trích dẫn nào. Bôi đen đoạn văn hay trong bài đọc rồi bấm <strong>Lưu trích dẫn</strong>.</p>`;
        return;
      }
      list.innerHTML = items.map(hl => {
        const info = getItemMetaById(hl.itemId);
        return `
          <div class="flex items-start justify-between gap-2 p-2.5 rounded-[14px] bg-amber-500/[0.07] dark:bg-amber-500/[0.1] border border-amber-500/20">
            ${info ? `
              <button type="button" data-open-type="${info.type}" data-open-idx="${info.index}" data-close-settings="1" class="text-left min-w-0 flex-1">
                <span class="text-[10.5px] font-semibold text-amber-800 dark:text-amber-300 block">${esc(info.badge)} · ${esc(info.title)}</span>
                <span class="text-xs italic text-[#3D3530] dark:text-[#DFD8D3] line-clamp-2 block mt-0.5">“${esc(hl.text)}”</span>
              </button>
            ` : `
              <div class="text-left min-w-0 flex-1">
                <span class="text-xs italic text-[#3D3530] dark:text-[#DFD8D3] line-clamp-2 block">“${esc(hl.text)}”</span>
              </div>
            `}
            <button type="button" data-remove-hl="${esc(hl.id)}" aria-label="Xóa trích dẫn" class="w-7 h-7 rounded-full hover:bg-black/10 dark:hover:bg-white/10 flex items-center justify-center text-[#6E6661] dark:text-[#A49B96] shrink-0">${SVG_UI.x}</button>
          </div>
        `;
      }).join('');
    }

    function renderStudyAnalyticsCard() {
      const box = document.getElementById('overview-study-analytics');
      if (!box) return;
      const coreTotal = (HANDBOOK.sections || []).length + (HANDBOOK.stars || []).length;
      const coreDone = [...(HANDBOOK.sections || []), ...(HANDBOOK.stars || [])].filter(x => state.readCore[x.id]).length;
      const corePct = coreTotal ? Math.round((coreDone / coreTotal) * 100) : 0;

      const volsTotal = 49;
      const volsDone = Object.keys(state.readVols || {}).filter(k => state.readVols[k]).length;
      const volsPct = Math.min(100, Math.round((volsDone / volsTotal) * 100));

      const glTotal = (HANDBOOK.glossary || []).length || 100;
      const glDone = Object.keys(state.masteredGlossary || {}).filter(k => state.masteredGlossary[k]).length;
      const glPct = glTotal ? Math.round((glDone / glTotal) * 100) : 0;

      const quizzes = (HANDBOOK.practiceLab && HANDBOOK.practiceLab.quizzes) || [];
      const qTotal = quizzes.length || 26;
      const qAns = state.labQuizAnswers || {};
      const qDone = quizzes.filter(q => qAns[q.id] !== undefined).length;
      const qRight = quizzes.filter(q => qAns[q.id] === q.ans).length;
      const qPct = qTotal ? Math.round((qDone / qTotal) * 100) : 0;
      const qAcc = qDone ? Math.round((qRight / qDone) * 100) : 0;

      const notesCount = Object.keys(state.notes || {}).length;
      const hlCount = (state.highlights || []).length;
      const chartsCount = (state.savedCharts || []).length;

      box.innerHTML = `
        <div class="ios-card rounded-[22px] p-4 sm:p-5 space-y-3.5 border-[#B3833E]/25">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E89AA9]">Thống kê Học tập Cá nhân</span>
              <h3 class="font-editorial text-[17px] font-bold leading-snug">Tiến độ 4 Trụ cột Tử Vi</h3>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap text-[11px] font-semibold">
              <span class="px-2.5 py-1 rounded-full bg-black/[0.045] dark:bg-white/[0.08]">${notesCount} ghi chú</span>
              <span class="px-2.5 py-1 rounded-full bg-amber-500/12 text-amber-800 dark:text-amber-200">${hlCount} trích dẫn</span>
              <span class="px-2.5 py-1 rounded-full bg-teal-500/12 text-teal-800 dark:text-teal-200">${chartsCount} lá số</span>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-1.5">
              <div class="flex items-center justify-between text-[11px] font-semibold"><span class="text-muted">Mảng &amp; Sao</span><span class="text-[#8C2D3D] dark:text-[#E89AA9]">${coreDone}/${coreTotal}</span></div>
              <div class="h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden"><div class="h-full rounded-full bg-[#8C2D3D]" style="width:${corePct}%"></div></div>
            </div>
            <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-1.5">
              <div class="flex items-center justify-between text-[11px] font-semibold"><span class="text-muted">49 Tập PDF</span><span class="text-amber-700 dark:text-amber-300">${volsDone}/${volsTotal}</span></div>
              <div class="h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden"><div class="h-full rounded-full bg-amber-600" style="width:${volsPct}%"></div></div>
            </div>
            <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-1.5">
              <div class="flex items-center justify-between text-[11px] font-semibold"><span class="text-muted">Thuật ngữ</span><span class="text-teal-700 dark:text-teal-300">${glDone}/${glTotal}</span></div>
              <div class="h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden"><div class="h-full rounded-full bg-teal-600" style="width:${glPct}%"></div></div>
            </div>
            <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-1.5">
              <div class="flex items-center justify-between text-[11px] font-semibold"><span class="text-muted">Trắc nghiệm</span><span class="text-indigo-700 dark:text-indigo-300">${qDone}/${qTotal}${qDone ? ` · ${qAcc}%` : ''}</span></div>
              <div class="h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden"><div class="h-full rounded-full bg-indigo-600" style="width:${qPct}%"></div></div>
            </div>
          </div>
        </div>
      `;
    }

    function analyzeElementPair(elA, elB) {
      if (elA === elB) return { label: 'Bình hòa (Tỷ hòa)', cls: 'text-teal-700 dark:text-teal-300', desc: `Cùng hành ${elA} — dễ đồng điệu nhịp sống và cách tư duy.` };
      const gen = { 'Kim': 'Thủy', 'Thủy': 'Mộc', 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim' };
      const ke = { 'Kim': 'Mộc', 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim' };
      if (gen[elA] === elB) return { label: `Tương sinh (${elA} sinh ${elB})`, cls: 'text-emerald-700 dark:text-emerald-300', desc: 'Lá số A tự nhiên nâng đỡ, bồi đắp năng lượng cho Lá số B.' };
      if (gen[elB] === elA) return { label: `Tương sinh (${elB} sinh ${elA})`, cls: 'text-emerald-700 dark:text-emerald-300', desc: 'Lá số B tự nhiên hỗ trợ, bồi đắp năng lượng cho Lá số A.' };
      if (ke[elA] === elB) return { label: `Tương khắc (${elA} khắc ${elB})`, cls: 'text-rose-700 dark:text-rose-300', desc: 'A có xu hướng áp chế hoặc rèn giũa B; cần tiết chế khi phối hợp.' };
      if (ke[elB] === elA) return { label: `Tương khắc (${elB} khắc ${elA})`, cls: 'text-rose-700 dark:text-rose-300', desc: 'B có xu hướng chế ước A; cần tôn trọng ranh giới vai trò.' };
      return { label: 'Trung tính', cls: 'text-muted', desc: 'Quan hệ ngũ hành cân bằng.' };
    }

    function analyzeBranchPair(bA, bB) {
      if (bA === bB) return { label: 'Đồng cung', cls: 'text-indigo-700 dark:text-indigo-300' };
      const diff = (bB - bA + 12) % 12;
      if (diff === 4 || diff === 8) return { label: 'Tam hợp (Cát)', cls: 'text-emerald-700 dark:text-emerald-300' };
      if (diff === 6) return { label: 'Lục Xung (Đối xung)', cls: 'text-rose-700 dark:text-rose-300' };
      if (TV_BRANCHES[bA] && TV_BRANCHES[bA].nhiHop === bB) return { label: 'Nhị hợp (Âm trợ)', cls: 'text-teal-700 dark:text-teal-300' };
      return { label: 'Bình thường', cls: 'text-muted' };
    }

    function computeChartProfileForCompare(src) {
      const sIdx = Number(src.labStemIdx) || 0;
      let bIdx = Number(src.labBranchIdx) || 0;
      if ((bIdx % 2) !== (sIdx % 2)) bIdx = (bIdx + 1) % 12;
      const gender = src.labGender === 'nu' ? 'nu' : 'nam';
      const month = Math.min(12, Math.max(1, Number(src.labMonth) || 1));
      const day = Math.min(30, Math.max(1, Number(src.labDay) || 15));
      const hIdx = Number(src.labHourIdx) || 0;
      const tuHoaKey = TU_HOA_SCHOOLS[src.labTuHoaSchool] ? src.labTuHoaSchool : 'khamthien';
      const auxKey = src.labAuxSchool === 'toanthu' ? 'toanthu' : 'namphai';
      const isYang = (sIdx % 2 === 0);
      const isCW = (isYang && gender === 'nam') || (!isYang && gender === 'nu');
      const menhIdx = (2 + (month - 1) - hIdx + 12) % 12;
      const thanIdx = (2 + (month - 1) + hIdx) % 12;
      const danStem = ((sIdx % 5) * 2 + 2) % 10;
      const menhStem = (danStem + ((menhIdx - 2 + 12) % 12)) % 10;
      const napAm = getNapAm(sIdx, bIdx);
      const cucObj = CUC_BY_EL[getNapAm(menhStem, menhIdx).el] || CUC_BY_EL['Thổ'];
      const tvIdx = anTuViBranch(cucObj.num, day);
      const s14 = build14StarsMap(tvIdx);
      const auxMap = buildAuxStarsMap(sIdx, bIdx, month, hIdx, isCW, auxKey);
      const tuHoaRow = TU_HOA_SCHOOLS[tuHoaKey].stems[sIdx];
      const findStarBranch = (starName) => {
        for (let i = 0; i < 12; i++) {
          if ((s14.map[i] || []).includes(starName) || (auxMap[i] || []).includes(starName)) return i;
        }
        return -1;
      };
      return {
        name: src.name || `${LAB_STEMS[sIdx]} ${LAB_BRANCHES[bIdx]}`,
        canChi: `${LAB_STEMS[sIdx]} ${LAB_BRANCHES[bIdx]}`,
        genderLabel: gender === 'nu' ? 'Nữ' : 'Nam',
        birthMeta: `T${month} N${day} giờ ${LAB_BRANCHES[hIdx]}`,
        sIdx, bIdx, menhIdx, thanIdx, isCW, napAm, cucObj,
        menhStars: s14.map[menhIdx] || [],
        diStars: s14.map[(menhIdx + 6) % 12] || [],
        tuHoaRow,
        findStarBranch
      };
    }

    function sanitizeNotesMap(raw) {
      const out = {};
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
      Object.entries(raw).forEach(([k, v]) => {
        if (!k || typeof k !== 'string') return;
        const text = typeof v === 'string' ? v.trim() : (v && typeof v.text === 'string' ? v.text.trim() : '');
        if (!text) return;
        const updatedAt = (v && typeof v === 'object' && typeof v.updatedAt === 'string') ? v.updatedAt : new Date().toISOString();
        out[k.slice(0, 64)] = { text: text.slice(0, 4000), updatedAt };
      });
      return out;
    }

    function sanitizeQuizAnswersMap(raw) {
      const out = {};
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
      Object.entries(raw).forEach(([k, v]) => {
        const n = parseInt(v, 10);
        if (k && Number.isInteger(n) && n >= 0 && n <= 5) out[String(k).slice(0, 48)] = n;
      });
      return out;
    }

    function renderSettingsNotes() {
      const list = document.getElementById('settings-notes-list');
      const cnt = document.getElementById('settings-notes-count');
      if (!list || !cnt) return;
      const entries = Object.entries(state.notes || {}).filter(([, v]) => v && v.text && v.text.trim());
      cnt.textContent = `${entries.length} ghi chú`;
      if (entries.length === 0) {
        list.innerHTML = `<p class="text-xs text-[#6E6661] dark:text-[#A49B96] text-muted py-3 text-center rounded-[14px] bg-black/[0.03] dark:bg-white/[0.04]">Chưa có ghi chú nào. Mở bất kỳ bài học, chính tinh, cung vị hay cách cục nào để ghi chú riêng.</p>`;
        return;
      }
      entries.sort((a, b) => String(b[1].updatedAt || '').localeCompare(String(a[1].updatedAt || '')));
      list.innerHTML = entries.map(([id, noteObj]) => {
        const info = getItemMetaById(id);
        const title = info ? info.title : id;
        const badge = info ? info.badge : 'Ghi chú';
        const snippet = noteObj.text.length > 90 ? noteObj.text.slice(0, 90) + '…' : noteObj.text;
        return `
          <div class="flex items-start justify-between gap-2 p-2.5 rounded-[14px] bg-black/[0.035] dark:bg-white/[0.05] warm-surface">
            ${info ? `
              <button type="button" data-open-type="${info.type}" data-open-idx="${info.index}" data-close-settings="1" class="text-left min-w-0 flex-1">
                <span class="text-[10.5px] font-semibold text-[#8C2D3D] dark:text-[#E07A8E] block">${esc(badge)} · ${esc(title)}</span>
                <span class="text-xs text-[#4A433E] dark:text-[#D1C9C3] line-clamp-2 block mt-0.5">${esc(snippet)}</span>
              </button>
            ` : `
              <div class="text-left min-w-0 flex-1">
                <span class="text-[10.5px] font-semibold text-[#8C2D3D] dark:text-[#E07A8E] block">${esc(title)}</span>
                <span class="text-xs text-[#4A433E] dark:text-[#D1C9C3] line-clamp-2 block mt-0.5">${esc(snippet)}</span>
              </div>
            `}
            <button type="button" data-remove-note="${esc(id)}" aria-label="Xóa ghi chú" class="w-7 h-7 rounded-full hover:bg-black/10 dark:hover:bg-white/10 flex items-center justify-center text-[#6E6661] dark:text-[#A49B96] shrink-0">
              ${SVG_UI.x}
            </button>
          </div>
        `;
      }).join('');
    }

    // === BỘ CHUYỂN ĐỔI DƯƠNG LỊCH -> ÂM LỊCH VIỆT NAM (THUẬT TOÁN THIÊN VĂN HỒ NGỌC ĐỨC, UTC+7) ===
    const LUNAR_PI = Math.PI;
    function lunarInt(d) { return Math.floor(d); }
    function jdFromDate(dd, mm, yy) {
      const a = lunarInt((14 - mm) / 12);
      const y = yy + 4800 - a;
      const m = mm + 12 * a - 3;
      let jd = dd + lunarInt((153 * m + 2) / 5) + 365 * y + lunarInt(y / 4) - lunarInt(y / 100) + lunarInt(y / 400) - 32045;
      if (jd < 2299161) {
        jd = dd + lunarInt((153 * m + 2) / 5) + 365 * y + lunarInt(y / 4) - 32083;
      }
      return jd;
    }
    function getNewMoonDay(k, timeZone) {
      const T = k / 1236.85;
      const T2 = T * T;
      const T3 = T2 * T;
      const dr = LUNAR_PI / 180;
      let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
      const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
      C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
      C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
      C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
      C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
      C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
      C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
      let deltat;
      if (T < -11) {
        deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
      } else {
        deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
      }
      const JdNew = Jd1 + C1 - deltat;
      return lunarInt(JdNew + 0.5 + timeZone / 24);
    }
    function getSunLongitude(jdn, timeZone) {
      const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
      const T2 = T * T;
      const dr = LUNAR_PI / 180;
      const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
      const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
      let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
      DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
      let L = (L0 + DL) * dr;
      L = L - LUNAR_PI * 2 * lunarInt(L / (LUNAR_PI * 2));
      return lunarInt((L / LUNAR_PI) * 6);
    }
    function getLunarMonth11(yy, timeZone) {
      const off = jdFromDate(31, 12, yy) - 2415021;
      const k = lunarInt(off / 29.530588853);
      let nm = getNewMoonDay(k, timeZone);
      const sunLong = getSunLongitude(nm, timeZone);
      if (sunLong >= 9) nm = getNewMoonDay(k - 1, timeZone);
      return nm;
    }
    function getLeapMonthOffset(a11, timeZone) {
      const k = lunarInt((a11 - 2415021.076998695) / 29.530588853 + 0.5);
      let last = 0;
      let i = 1;
      let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
      do {
        last = arc;
        i++;
        arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
      } while (arc !== last && i < 14);
      return i - 1;
    }
    function convertSolar2Lunar(dd, mm, yy, timeZone = 7) {
      const dayNumber = jdFromDate(dd, mm, yy);
      const k = lunarInt((dayNumber - 2415021.076998695) / 29.530588853);
      let monthStart = getNewMoonDay(k + 1, timeZone);
      if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
      let a11 = getLunarMonth11(yy, timeZone);
      let b11 = a11;
      let lunarYear;
      if (a11 >= monthStart) {
        lunarYear = yy;
        a11 = getLunarMonth11(yy - 1, timeZone);
      } else {
        lunarYear = yy + 1;
        b11 = getLunarMonth11(yy + 1, timeZone);
      }
      const lunarDay = dayNumber - monthStart + 1;
      const diff = lunarInt((monthStart - a11) / 29);
      let lunarLeap = 0;
      let lunarMonth = diff + 11;
      if (b11 - a11 > 365) {
        const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
        if (diff >= leapMonthDiff) {
          lunarMonth = diff + 10;
          if (diff === leapMonthDiff) lunarLeap = 1;
        }
      }
      if (lunarMonth > 12) lunarMonth -= 12;
      if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
      const stemIdx = ((lunarYear + 6) % 10 + 10) % 10;
      const branchIdx = ((lunarYear + 8) % 12 + 12) % 12;
      return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: lunarLeap === 1, stemIdx, branchIdx };
    }

    function printChart12Sheet() {
      const menhIdx = state.chartMenhIdx ?? 2;
      const labStars = state.chartLabStars;
      const labTiming = state.chartLabTiming;
      const getPal = (bIdx) => TV_PALACES_CW[(bIdx - menhIdx + 12) % 12];
      const detectedForms = labStars ? detectChartFormations(menhIdx, labStars) : [];

      const cells = TV_BRANCHES.map(br => {
        const pal = getPal(br.idx);
        const majors = (labStars && labStars.major && labStars.major[br.idx]) || [];
        const aux = (labStars && labStars.aux && labStars.aux[br.idx]) || [];
        const tuHoa = (labStars && labStars.tuHoa && labStars.tuHoa[br.idx]) || [];
        const tBadges = [];
        if (labTiming) {
          if (!labTiming.isDongHan && labTiming.activeDecade && labTiming.activeDecade.brIdx === br.idx) tBadges.push(`ĐH ${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t`);
          if (labTiming.lnBranchIdx === br.idx) tBadges.push(`LN ${labTiming.targetYear}`);
          if (labTiming.tieuHanBr === br.idx) tBadges.push('Tiểu Hạn');
          if (labTiming.luuLoc === br.idx) tBadges.push('L.Lộc');
          if (labTiming.luuKinh === br.idx) tBadges.push('L.Kình');
          if (labTiming.luuDa === br.idx) tBadges.push('L.Đà');
          if (labTiming.luuMa === br.idx) tBadges.push('L.Mã');
        }
        const majorHtml = labStars
          ? (majors.length
              ? majors.map(s => { const b = getStarBrightness(s, br.idx); return `<strong>${esc(s)}</strong>${b ? ` <em>(${esc(b)})</em>` : ''}`; }).join(' · ')
              : '<em style="color:#777">Vô Chính Diệu</em>')
          : '';
        const auxHtml = aux.length ? `<div class="p-aux">${aux.map(s => esc(s)).join(', ')}</div>` : '';
        const hoaHtml = tuHoa.length ? `<div class="p-hoa">${tuHoa.map(h => `<span>${esc(h.star)} (${esc(h.short)})</span>`).join(' ')}</div>` : '';
        const timeHtml = tBadges.length ? `<div class="p-time">${tBadges.map(t => `<span>${esc(t)}</span>`).join(' ')}</div>` : '';
        return `
          <div class="cell" style="grid-row:${br.row};grid-column:${br.col};">
            <div class="p-top"><span>${esc(br.name)} (${esc(br.el)})</span><span>${esc(pal.side)}</span></div>
            <div class="p-name">${esc(pal.short)}</div>
            ${majorHtml ? `<div class="p-major">${majorHtml}</div>` : ''}
            ${hoaHtml}
            ${auxHtml}
            ${timeHtml}
          </div>
        `;
      }).join('');

      const centerTitle = labStars ? esc(labStars.label) : `Bàn đồ 12 Cung · Mệnh tại ${esc(TV_BRANCHES[menhIdx].name)}`;
      const timingSummary = labTiming
        ? `<p><strong>${labTiming.isDongHan ? 'Đồng Hạn' : 'Đại Hạn'}:</strong> ${labTiming.isDongHan ? `${labTiming.age}t (trước ĐH 1: ${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t)` : `${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t (${esc(labTiming.activeDecade.palName)} · ${esc(labTiming.activeDecade.canChi)})`}<br/><strong>Lưu Niên ${labTiming.targetYear}:</strong> ${esc(labTiming.lnCanChi)} tại ${esc(labTiming.lnPalName)}</p>`
        : '';
      const formsSummary = detectedForms.length
        ? `<p><strong>Cách cục tại Mệnh:</strong> ${detectedForms.map(f => esc(f.label)).join(' · ')}</p>`
        : '';

      const printHtml = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>Lá số Tử Vi — Cẩm Nang 49 Tuyển Tập</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1E1916; background: #FAF7F2; margin: 0; padding: 14px; }
          h1 { font-size: 16px; margin: 0 0 8px; color: #8C2D3D; text-align: center; letter-spacing: 0.02em; }
          .grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, minmax(112px, auto)); gap: 6px; max-width: 1080px; margin: 0 auto; }
          .cell { background: #FFFDF9; border: 1.2px solid #CBB9A6; border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 3px; }
          .center { grid-row: 2 / 4; grid-column: 2 / 4; background: #FFF9F0; border: 1.6px solid #8C2D3D; border-radius: 10px; padding: 14px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 6px; }
          .center h2 { margin: 0; font-size: 15px; color: #8C2D3D; }
          .center p { margin: 0; font-size: 11.5px; line-height: 1.45; color: #3D3530; }
          .p-top { display: flex; justify-content: space-between; font-size: 9.5px; color: #6E6661; font-weight: 600; }
          .p-name { font-size: 12.5px; font-weight: 800; color: #1E1916; border-bottom: 1px dashed #E2D5C5; padding-bottom: 2px; }
          .p-major { font-size: 11px; color: #8C2D3D; line-height: 1.3; }
          .p-major em { font-style: normal; font-size: 9.5px; color: #8A6126; }
          .p-hoa { display: flex; flex-wrap: wrap; gap: 3px; font-size: 9.5px; font-weight: 700; color: #0F766E; }
          .p-hoa span { background: #E6F4F1; padding: 1px 4px; border-radius: 4px; }
          .p-aux { font-size: 9.5px; color: #4A433E; line-height: 1.3; }
          .p-time { display: flex; flex-wrap: wrap; gap: 3px; margin-top: auto; padding-top: 2px; }
          .p-time span { font-size: 8.5px; font-weight: 700; background: #8C2D3D; color: #fff; padding: 1px 4px; border-radius: 4px; }
          .foot { text-align: center; font-size: 10px; color: #6E6661; margin-top: 8px; }
          @media print { body { background: #fff; padding: 0; } .no-print { display: none; } }
        </style>
      </head><body>
        <h1>CẨM NANG TỔNG HỢP CHUYÊN SÂU TỬ VI (49 TUYỂN TẬP) — BÀN ĐỒ 12 CUNG</h1>
        <div class="grid">
          ${cells}
          <div class="center">
            <h2>THIÊN BÀN LÁ SỐ</h2>
            <p><strong>${centerTitle}</strong></p>
            ${timingSummary}
            ${formsSummary}
            <p style="font-size:10px;color:#6E6661;">Xuất từ Phòng Lab Tử Vi PWA v2026.12.28.11</p>
            <button class="no-print" onclick="window.print()" style="margin-top:6px;padding:6px 14px;border:none;border-radius:8px;background:#8C2D3D;color:#fff;font-weight:700;cursor:pointer;">In / Lưu PDF ngay</button>
          </div>
        </div>
        <div class="foot">Quy tắc kiểm chứng: Luận Tam phương tứ chính · Giáp cung · Nhị hợp · Lục Nội vs. Lục Ngoại</div>
      </body></html>`;

      const win = window.open('', '_blank');
      if (!win) {
        showToast('Trình duyệt đang chặn cửa sổ bật lên. Hãy cho phép popup để in lá số.');
        return;
      }
      win.document.open();
      win.document.write(printHtml);
      win.document.close();
      setTimeout(() => { try { win.focus(); win.print(); } catch (_) {} }, 350);
    }

    function buildBackupPayload() {
      return {
        app: 'tu-vi-cam-nang',
        version: typeof APP_VERSION !== 'undefined' ? APP_VERSION : '2026.12.28.11',
        exportedAt: new Date().toISOString(),
        data: {
          theme: state.theme,
          fontScale: state.fontScale,
          fontFamily: state.fontFamily,
          lineHeight: state.lineHeight,
          readingWidth: state.readingWidth,
          compactCitations: state.compactCitations,
          starTooltips: state.starTooltips,
          scrollPos: state.scrollPos,
          scrollPct: state.scrollPct,
          chartStarDensity: state.chartStarDensity,
          pdfMode: state.pdfMode,
          readCore: state.readCore,
          readVols: state.readVols,
          bookmarks: state.bookmarks,
          notes: state.notes,
          highlights: state.highlights,
          labQuizAnswers: state.labQuizAnswers,
          checkedSteps: state.checkedSteps,
          checkedStages: state.checkedStages,
          recentItems: state.recentItems,
          masteredGlossary: state.masteredGlossary,
          savedCharts: state.savedCharts
        }
      };
    }

    function applyBackupPayload(rawObj) {
      if (!rawObj || typeof rawObj !== 'object' || Array.isArray(rawObj)) {
        return { ok: false, error: 'Định dạng JSON không hợp lệ.' };
      }
      const d = (rawObj.data && typeof rawObj.data === 'object' && !Array.isArray(rawObj.data)) ? rawObj.data : rawObj;
      const knownKeys = ['theme', 'fontScale', 'fontFamily', 'lineHeight', 'readingWidth', 'compactCitations', 'starTooltips', 'pdfMode', 'scrollPos', 'scrollPct', 'chartStarDensity', 'readCore', 'readVols', 'bookmarks', 'notes', 'highlights', 'labQuizAnswers', 'checkedSteps', 'checkedStages', 'recentItems', 'masteredGlossary', 'savedCharts'];
      const hasAny = knownKeys.some(k => Object.prototype.hasOwnProperty.call(d, k));
      if (!hasAny) {
        return { ok: false, error: 'Tệp JSON không chứa dữ liệu sao lưu của Cẩm Nang Tử Vi.' };
      }
      if (['light', 'sepia', 'warm-dim', 'dark'].includes(d.theme)) state.theme = d.theme;
      if (['compact', 'normal', 'relaxed'].includes(d.lineHeight)) state.lineHeight = d.lineHeight;
      if (['narrow', 'wide'].includes(d.readingWidth)) state.readingWidth = d.readingWidth;
      if (['sm', 'md', 'lg', 'xl'].includes(d.fontScale)) state.fontScale = d.fontScale;
      if (['sans', 'serif'].includes(d.fontFamily)) state.fontFamily = d.fontFamily;
      if (typeof d.compactCitations === 'boolean') state.compactCitations = d.compactCitations;
      if (typeof d.starTooltips === 'boolean') state.starTooltips = d.starTooltips;
      if (['embed', 'external'].includes(d.pdfMode)) state.pdfMode = d.pdfMode;
      if (d.scrollPos && typeof d.scrollPos === 'object' && !Array.isArray(d.scrollPos)) state.scrollPos = d.scrollPos;
      if (d.scrollPct && typeof d.scrollPct === 'object' && !Array.isArray(d.scrollPct)) state.scrollPct = d.scrollPct;
      if (d.chartStarDensity === 'basic' || d.chartStarDensity === 'advanced') state.chartStarDensity = d.chartStarDensity;
      if (d.readCore && typeof d.readCore === 'object' && !Array.isArray(d.readCore)) state.readCore = d.readCore;
      if (d.readVols && typeof d.readVols === 'object' && !Array.isArray(d.readVols)) state.readVols = d.readVols;
      if (d.bookmarks && typeof d.bookmarks === 'object' && !Array.isArray(d.bookmarks)) state.bookmarks = d.bookmarks;
      if (d.notes && typeof d.notes === 'object' && !Array.isArray(d.notes)) state.notes = sanitizeNotesMap(d.notes);
      if (Array.isArray(d.highlights)) state.highlights = sanitizeHighlightsList(d.highlights);
      if (d.labQuizAnswers && typeof d.labQuizAnswers === 'object' && !Array.isArray(d.labQuizAnswers)) state.labQuizAnswers = sanitizeQuizAnswersMap(d.labQuizAnswers);
      if (d.checkedSteps && typeof d.checkedSteps === 'object' && !Array.isArray(d.checkedSteps)) state.checkedSteps = d.checkedSteps;
      if (d.checkedStages && typeof d.checkedStages === 'object' && !Array.isArray(d.checkedStages)) state.checkedStages = d.checkedStages;
      if (Array.isArray(d.recentItems)) state.recentItems = d.recentItems.slice(0, 8);
      if (d.masteredGlossary && typeof d.masteredGlossary === 'object' && !Array.isArray(d.masteredGlossary)) state.masteredGlossary = d.masteredGlossary;
      if (Array.isArray(d.savedCharts)) {
        state.savedCharts = sanitizeSavedChartsList(d.savedCharts);
      }

      saveState();
      if (typeof applyTheme === 'function') applyTheme();
      if (typeof applyFontScale === 'function') applyFontScale();
      if (typeof applyFontFamily === 'function') applyFontFamily();
      if (typeof applyReadingRhythm === 'function') applyReadingRhythm();
      if (typeof applyCompactCitationsUI === 'function') applyCompactCitationsUI();
      if (typeof applyPdfMode === 'function') applyPdfMode();
      updateProgressUI();
      markDirty('overview', 'sections', 'stars', 'practice', 'library');
      renderActiveTabIfDirty();

      return {
        ok: true,
        summary: {
          readCore: Object.keys(state.readCore).filter(k => state.readCore[k]).length,
          readVols: Object.keys(state.readVols).filter(k => state.readVols[k]).length,
          bookmarks: Object.keys(state.bookmarks).filter(k => state.bookmarks[k]).length,
          notes: Object.keys(state.notes || {}).length,
          highlights: (state.highlights || []).length,
          masteredGlossary: Object.keys(state.masteredGlossary).filter(k => state.masteredGlossary[k]).length,
          savedCharts: state.savedCharts.length
        }
      };
    }

    function exportUserDataJSON() {
      const payload = buildBackupPayload();
      const jsonStr = JSON.stringify(payload, null, 2);
      const now = new Date();
      const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
      const filename = `tu_vi_cam_nang_backup_${stamp}.json`;
      try {
        const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (e) {}
      const statusEl = document.getElementById('backup-status-msg');
      if (statusEl) {
        statusEl.className = 'rounded-[12px] px-3 py-2 text-[11.5px] leading-relaxed bg-emerald-500/10 border border-emerald-600/25 text-emerald-800 dark:text-emerald-200';
        statusEl.textContent = `Đã xuất tệp ${filename} (${Object.keys(state.bookmarks).filter(k => state.bookmarks[k]).length} mục lưu, ${state.savedCharts.length} lá số cá nhân).`;
      }
      showToast('Đã xuất bản sao lưu JSON');
      return filename;
    }

    function saveCurrentLabChart(rawName) {
      const cleanName = String(rawName || '').trim() || `Lá số ${LAB_STEMS[Number(state.labStemIdx) || 0]} ${LAB_BRANCHES[Number(state.labBranchIdx) || 0]}`;
      if (!Array.isArray(state.savedCharts)) state.savedCharts = [];
      const entry = {
        id: 'lc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
        name: cleanName.slice(0, 48),
        labStemIdx: Number(state.labStemIdx) || 0,
        labBranchIdx: Number(state.labBranchIdx) || 0,
        labGender: state.labGender === 'nu' ? 'nu' : 'nam',
        labMonth: Math.min(12, Math.max(1, Number(state.labMonth) || 1)),
        labDay: Math.min(30, Math.max(1, Number(state.labDay) || 15)),
        labHourIdx: Number(state.labHourIdx) || 0,
        labTuHoaSchool: state.labTuHoaSchool || 'khamthien',
        labAuxSchool: state.labAuxSchool || 'namphai',
        savedAt: new Date().toISOString()
      };
      state.savedCharts = [entry, ...state.savedCharts.filter(c => c.name.toLowerCase() !== entry.name.toLowerCase())].slice(0, 30);
      saveState();
      renderLabView();
      showToast(`Đã lưu lá số "${entry.name}"`);
      return entry;
    }

    function loadSavedLabChart(chartId) {
      const found = (state.savedCharts || []).find(c => c.id === chartId);
      if (!found) return false;
      state.labStemIdx = found.labStemIdx;
      state.labBranchIdx = found.labBranchIdx;
      state.labGender = found.labGender;
      state.labMonth = found.labMonth;
      state.labDay = found.labDay;
      state.labHourIdx = found.labHourIdx;
      state.labTuHoaSchool = found.labTuHoaSchool || 'khamthien';
      state.labAuxSchool = found.labAuxSchool || 'namphai';
      renderLabView();
      showToast(`Đã nạp lá số "${found.name}"`);
      return true;
    }

    function deleteSavedLabChart(chartId) {
      const prevLen = (state.savedCharts || []).length;
      state.savedCharts = (state.savedCharts || []).filter(c => c.id !== chartId);
      if (state.savedCharts.length === prevLen) return false;
      saveState();
      renderLabView();
      showToast('Đã xóa lá số đã lưu');
      return true;
    }


    // === Gói C: Đọc tiếp bài đang dở (1 chạm + % cuộn) & Thẻ Chính tinh/Cách cục Hôm nay ===
    function renderContinueReadingStrip() {
      const wrap = document.getElementById('overview-continue-reading');
      if (!wrap) return;
      const recents = Array.isArray(state.recentItems) ? state.recentItems : [];
      // Pick the most recent item not yet marked completed (or fallback to most recent with progress > 0)
      const candidate = recents.find(r => !state.readCore[r.id]) || recents.find(r => (state.scrollPct && state.scrollPct[r.id] > 0) || (state.scrollPos && state.scrollPos[r.id] > 0));
      if (!candidate) {
        wrap.classList.add('hidden');
        wrap.innerHTML = '';
        return;
      }
      const pct = (state.scrollPct && typeof state.scrollPct[candidate.id] === 'number')
        ? state.scrollPct[candidate.id]
        : ((state.scrollPos && state.scrollPos[candidate.id] > 0) ? 15 : 0);
      const preview = getSheetPreviewMeta(candidate.type, candidate.index);
      const thumbHtml = preview && preview.art
        ? `<div class="w-12 h-14 rounded-[11px] overflow-hidden shrink-0 bg-black/10 border border-black/[0.06] dark:border-white/[0.08]">${artImgTag(preview.art, candidate.title, 'w-full h-full object-cover', false, true)}</div>`
        : `<div class="w-11 h-11 rounded-[12px] bg-[#8C2D3D]/12 dark:bg-[#E07A8E]/15 text-[#8C2D3D] dark:text-[#E89AA9] flex items-center justify-center shrink-0 font-editorial font-bold text-base">✦</div>`;
      wrap.classList.remove('hidden');
      wrap.innerHTML = `
        <button type="button" data-open-type="${esc(candidate.type)}" data-open-idx="${candidate.index}"
          class="ios-card ios-card-press w-full rounded-[22px] p-3.5 sm:p-4 text-left flex items-center gap-3.5 border border-[#8C2D3D]/20 dark:border-[#E07A8E]/25 bg-gradient-to-r from-[#8C2D3D]/[0.06] via-transparent to-[#B3833E]/[0.06]">
          ${thumbHtml}
          <div class="min-w-0 flex-1 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E89AA9]">Đọc tiếp bài đang dở · ${esc(candidate.badge)}</span>
              <span class="text-[11px] font-bold text-[#8A6126] dark:text-[#E2BC7D] shrink-0">${pct}%</span>
            </div>
            <div class="font-editorial text-[15px] sm:text-[16px] font-bold leading-snug truncate text-[#1F1815] dark:text-[#F6F1EC]">${esc(candidate.title)}</div>
            <div class="h-1.5 rounded-full bg-black/[0.08] dark:bg-white/[0.1] overflow-hidden">
              <div class="h-full rounded-full bg-gradient-to-r from-[#8C2D3D] to-[#C88E4B]" style="width:${Math.max(4, pct)}%"></div>
            </div>
          </div>
          <span class="shrink-0 px-3 py-1.5 rounded-full bg-[#8C2D3D] text-white text-[11.5px] font-semibold shadow-sm">Đọc tiếp →</span>
        </button>
      `;
    }

    function renderDailySpotlightCard() {
      const wrap = document.getElementById('overview-daily-card');
      if (!wrap) return;
      const pool = [];
      (HANDBOOK.stars || []).forEach((st, idx) => {
        pool.push({
          kind: 'star',
          idx,
          label: 'Chính tinh Hôm nay',
          pill: `Hành ${st.primaryElement}`,
          pillCls: `element-seal ${elementSealClass(st.primaryElement)}`,
          title: st.header,
          excerpt: st.likesDislikes || st.element,
          art: ART_ASSETS.stars[st.num] || null
        });
      });
      (HANDBOOK.formations || []).forEach((fm, idx) => {
        pool.push({
          kind: 'formation',
          idx,
          label: 'Cách cục Hôm nay',
          pill: fm.kind === 'cat' ? 'Cát cách' : 'Hung cách',
          pillCls: fm.kind === 'cat'
            ? 'px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
            : 'px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300',
          title: fm.name,
          excerpt: fm.setup || fm.meaning,
          art: ART_ASSETS.formations[fm.id] || null
        });
      });
      if (!pool.length) return;
      const now = new Date();
      const daySeed = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
      const pickIdx = ((daySeed + (state.dailyCardOffset || 0)) % pool.length + pool.length) % pool.length;
      const item = pool[pickIdx];
      const dd = String(now.getDate()).padStart(2, '0');
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const yyyy = now.getFullYear();

      wrap.innerHTML = `
        <div class="ios-card filigree-frame rounded-[24px] p-4 sm:p-5 overflow-hidden">
          <span class="filigree-corners filigree-corners-tight" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <div class="relative z-10 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            ${item.art ? `
              <button type="button" data-open-type="${esc(item.kind)}" data-open-idx="${item.idx}" class="daily-art-wrap shrink-0 relative group border border-[#B3833E]/30 shadow-sm">
                ${artImgTag(item.art, item.title, 'w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105', false, true)}
              </button>
            ` : ''}
            <div class="min-w-0 flex-1 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#B3833E]/15 text-[#8A6126] dark:text-[#E2BC7D]">✦ ${esc(item.label)} · ${dd}/${mm}/${yyyy}</span>
                  <span class="${item.pillCls}">${esc(item.pill)}</span>
                </div>
                <button type="button" data-daily-shuffle="1" title="Đổi gợi ý khác"
                  class="px-2.5 h-7 rounded-full text-[11px] font-semibold bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1] text-[#5C534E] dark:text-[#C4BCB7] transition-colors">
                  Đổi gợi ý ↻
                </button>
              </div>
              <h3 class="font-editorial text-[18px] sm:text-[20px] font-bold leading-snug text-[#1F1815] dark:text-[#F6F1EC]">${esc(item.title)}</h3>
              <p class="text-[12.5px] sm:text-[13px] text-[#5C534E] dark:text-[#BDB5B0] text-muted line-clamp-2 leading-relaxed">${esc(item.excerpt)}</p>
              <div class="pt-1 flex items-center gap-2">
                <button type="button" data-open-type="${esc(item.kind)}" data-open-idx="${item.idx}"
                  class="px-3.5 h-8 rounded-full bg-[#8C2D3D] hover:bg-[#742230] text-white text-xs font-semibold transition-colors">
                  Đọc chuyên sâu →
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderOverview() {
      document.getElementById('meta-source-note').textContent = HANDBOOK.meta.sourceNote;
      document.getElementById('meta-citation-rule').textContent = HANDBOOK.meta.citationRule;
      document.getElementById('hero-doc-link').href = HANDBOOK.meta.docUrl;
      document.getElementById('hero-folder-link').href = HANDBOOK.meta.folderUrl;

      renderContinueReadingStrip();
      renderDailySpotlightCard();
      renderStudyAnalyticsCard();
      const grid = document.getElementById('overview-map-grid');
      grid.innerHTML = HANDBOOK.overviewRows.map((row) => {
        const isSection = row.targetType === 'section';
        const secIdx = isSection ? HANDBOOK.sections.findIndex(s => s.id === row.targetId) : -1;
        const secNum = secIdx >= 0 ? HANDBOOK.sections[secIdx].num : null;
        const iconSpec = secNum ? SECTION_ICONS[secNum] : (row.targetId === 'stars' ? SECTION_ICONS.stars : SECTION_ICONS.practice);
        const isRead = isSection && state.readCore[row.targetId];
        const secArt = secNum ? ART_ASSETS.sections[secNum] : null;
        return `
          <button type="button"
            data-map-type="${esc(row.targetType)}"
            data-map-target="${esc(row.targetId)}"
            data-map-idx="${secIdx}"
            class="ios-card ios-card-press perf-card rounded-[22px] p-4 text-left flex flex-col justify-between gap-2.5">
            <div class="space-y-2.5">
              ${secArt ? `<figure class="art-frame art-section-thumb rounded-[14px]">${artImgTag(secArt, row.topic, '', false, true)}</figure>` : ''}
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="w-8 h-8 rounded-[11px] flex items-center justify-center shrink-0 ${iconSpec.bg}">${iconSpec.svg}</span>
                  <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isSection ? 'bg-[#F6E7EA] dark:bg-[#8C2D3D]/25 text-[#8C2D3D] dark:text-[#E07A8E]' : 'bg-[#B3833E]/15 text-[#8A6126] dark:text-[#E2BC7D]'}">${esc(row.key)}</span>
                </div>
                ${isRead ? `<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">${SVG_UI.checkCircle}Đã đọc</span>` : `<span class="text-[#9E9590]">${SVG_UI.chevRight}</span>`}
              </div>
              <h3 class="text-[14.5px] font-semibold leading-snug">${esc(row.topic)}</h3>
            </div>
            <div class="pt-2 border-t border-black/[0.05] dark:border-white/[0.06] text-[11.5px] text-[#6E6661] dark:text-[#A49B96] text-muted space-y-0.5">
              <p><strong class="font-medium text-[#1F1815] dark:text-[#E8E2DD]">Đọc sâu:</strong> ${esc(row.deep)}</p>
              <p><strong class="font-medium text-[#1F1815] dark:text-[#E8E2DD]">Bổ trợ:</strong> ${esc(row.support)}</p>
            </div>
          </button>
        `;
      }).join('');
    }

    function renderSectionBodyHTML(sec, inSheet) {
      resetCiteCounter();
      let html = '';
      const secArt = ART_ASSETS.sections[sec.num];
      if (secArt) {
        html += `<figure class="art-frame art-section-thumb rounded-[18px] mb-4 shadow-sm">${artImgTag(secArt, 'Minh họa Mảng ' + sec.num + ': ' + sec.title)}</figure>`;
      }
      if (inSheet && sec.subsections.length > 1) {
        html += `
          <div data-no-swipe="true" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mt-1">
            ${sec.subsections.map((sub, si) => {
              const shortH = sub.heading.replace(/^\d+\.\d+\.\s*/, '');
              return `<button type="button" data-sheet-jump="sub-${sec.num}-${si}"
                class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold bg-black/[0.045] dark:bg-white/[0.07] hover:bg-[#8C2D3D] hover:text-white transition-colors">${esc(shortH)}</button>`;
            }).join('')}
            ${sec.citations && sec.citations.length > 0 ? `<button type="button" data-sheet-jump="sub-${sec.num}-cites"
              class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold bg-[#B3833E]/15 text-[#8A6126] dark:text-[#E2BC7D] hover:bg-[#B3833E] hover:text-white transition-colors">Nguồn PDF (${sec.citations.length})</button>` : ''}
          </div>
        `;
      }
      sec.subsections.forEach((sub, si) => {
        const isTrap = sub.heading.toLowerCase().includes('bẫy');
        const useDropCap = inSheet && si === 0 && !isTrap && sub.items && sub.items.length > 0;
        const leadItem = useDropCap ? sub.items[0] : null;
        const restItems = useDropCap ? sub.items.slice(1) : (sub.items || []);
        html += `
          <div id="sub-${sec.num}-${si}" class="space-y-3 scroll-mt-3 ${isTrap ? 'kb-block kb-hung rounded-[18px] p-4 bg-rose-500/[0.06] dark:bg-rose-500/[0.09] border border-rose-500/20' : ''}">
            <h4 class="font-editorial text-[17px] font-bold tracking-tight ${isTrap ? 'text-rose-800 dark:text-rose-300' : 'text-[#8C2D3D] dark:text-[#E89AA9]'}">${esc(sub.heading)}</h4>
            ${leadItem ? `<p class="editorial-dropcap text-[#2D2522] dark:text-[#E6DFDA] leading-[1.82]">${formatBulletHTML(leadItem)}</p>` : ''}
            ${restItems.length ? `
              <ul class="space-y-3.5">
                ${restItems.map(it => `
                  <li class="flex items-start gap-2.5">
                    <span class="w-1.5 h-1.5 rounded-full ${isTrap ? 'bg-rose-600 dark:bg-rose-400' : 'bg-[#8C2D3D] dark:bg-[#E07A8E]'} mt-2.5 shrink-0"></span>
                    <span class="text-[#2D2522] dark:text-[#E6DFDA]">${formatBulletHTML(it)}</span>
                  </li>
                `).join('')}
              </ul>
            ` : ''}
          </div>
        `;
      });

      if (sec.citations && sec.citations.length > 0) {
        html += `
          <details id="sub-${sec.num}-cites" class="cite-accordion rounded-[18px] bg-[#FAF7F2] dark:bg-white/[0.035] warm-surface border border-black/[0.06] dark:border-white/[0.08] p-3.5 sm:p-4 mt-2 scroll-mt-3" ${state.compactCitations ? '' : 'open'}>
            <summary class="flex items-center justify-between gap-2 select-none">
              <span class="font-editorial text-[15.5px] font-bold tracking-tight text-[#1F1815] dark:text-[#F6F1EC] flex items-center gap-2">
                <span class="text-[#B3833E] dark:text-[#E2BC7D]">${SVG_UI.fileCheck}</span>
                Bảng trích dẫn chuẩn xác (${sec.citations.length} nguồn)
              </span>
              <span class="cite-acc-chev text-[#6E6661] dark:text-[#A49B96] text-xs font-semibold">▾</span>
            </summary>
            <div class="space-y-2 pt-3">
              ${sec.citations.map(c => `
                <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5">
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#8C2D3D]/12 dark:bg-[#E07A8E]/20 text-[#8C2D3D] dark:text-[#E07A8E]">${esc(c.vol)}</span>
                      <span class="text-[11px] font-medium text-[#6E6661] dark:text-[#A49B96] text-muted">Trang PDF: ${esc(c.pages)}</span>
                    </div>
                    ${c.url ? `
                      <div class="flex items-center gap-1.5">
                        <button type="button"
                          data-pdf-url="${esc(c.url)}"
                          data-pdf-title="${esc(c.vol + ' · ' + c.article)}"
                          data-pdf-hint="Trang PDF: ${esc(c.pages)}"
                          class="inline-flex items-center gap-1 text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-[#8C2D3D] text-white hover:bg-[#772432] transition-colors">
                          ${SVG_UI.pdf}
                          Đọc PDF
                        </button>
                        <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="Mở trên Drive" title="${esc(c.sourceLabel)}"
                          class="w-7 h-7 rounded-full bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1] flex items-center justify-center text-[#5C534E] dark:text-[#C4BCB7]">
                          ${SVG_UI.ext}
                        </a>
                      </div>
                    ` : ''}
                  </div>
                  <p class="text-[13px] font-semibold leading-snug">${esc(c.article)}</p>
                  <p class="text-[12.5px] text-[#5C534E] dark:text-[#BDB5B0] text-muted leading-relaxed">${esc(c.point)}</p>
                </div>
              `).join('')}
            </div>
          </details>
        `;
      }
      return html;
    }

    function renderSections() {
      const jumpBar = document.getElementById('sections-jump-bar');
      jumpBar.innerHTML = HANDBOOK.sections.map((s, idx) => `
        <button type="button" data-sec-jump="${idx}"
          class="jump-pill-btn px-3 py-1.5 rounded-full text-[11.5px] font-semibold bg-black/[0.05] dark:bg-white/[0.08] hover:bg-[#8C2D3D] hover:text-white transition-colors">
          Mảng ${s.num}
        </button>
      `).join('');

      document.querySelectorAll('.sec-mode-btn').forEach(btn => {
        const active = btn.dataset.secMode === state.secMode;
        btn.className = 'sec-mode-btn px-3 py-1 rounded-full text-[11.5px] transition-colors ' +
          (active ? 'font-semibold bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'font-medium text-[#6E6661] dark:text-[#A49B96]');
      });

      const container = document.getElementById('sections-container');
      if (state.secMode === 'cards') {
        container.innerHTML = HANDBOOK.sections.map((s, idx) => {
          const isRead = !!state.readCore[s.id];
          const isBm = !!state.bookmarks[s.id];
          const iconSpec = SECTION_ICONS[s.num] || SECTION_ICONS[1];
          const totalBullets = s.subsections.reduce((acc, sub) => acc + sub.items.length, 0);
          const preview = s.subsections[0]?.items[0] || '';
          const secArt = ART_ASSETS.sections[s.num];
          return `
            <article id="sec-card-${s.num}" class="ios-card ios-card-press perf-card rounded-[24px] p-5 scroll-mt-32 cursor-pointer" data-open-type="section" data-open-idx="${idx}">
              ${secArt ? `<figure class="art-frame art-section-thumb rounded-[16px] mb-4">${artImgTag(secArt, 'Minh họa Mảng ' + s.num + ': ' + s.title)}</figure>` : ''}
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0">
                  <div class="w-10 h-10 rounded-[13px] flex items-center justify-center shrink-0 mt-0.5 ${iconSpec.bg}">
                    ${iconSpec.svg}
                  </div>
                  <div class="space-y-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F6E7EA] dark:bg-[#8C2D3D]/25 text-[#8C2D3D] dark:text-[#E07A8E]">Mảng ${s.num}</span>
                      <span class="text-[11px] text-[#6E6661] dark:text-[#A49B96] text-muted">${totalBullets} luận điểm · ${s.citations.length} nguồn PDF</span>
                      ${isRead ? '<span class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">· Đã đọc</span>' : ''}
                    </div>
                    <h3 class="font-editorial text-[17.5px] font-bold leading-snug pt-0.5">${esc(s.title)}</h3>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  ${isBm ? `<span class="text-[#8C2D3D] dark:text-[#E07A8E]">${SVG_UI.bookmarkFill}</span>` : ''}
                  <span class="w-8 h-8 rounded-full bg-black/[0.045] dark:bg-white/[0.08] flex items-center justify-center text-[#8C2D3D] dark:text-[#E07A8E]">
                    ${SVG_UI.arrowUpRight}
                  </span>
                </div>
              </div>
              <p class="text-[13px] text-[#5C534E] dark:text-[#BDB5B0] text-muted mt-2.5 line-clamp-2 leading-relaxed">${esc(stripCitationsForPreview(preview))}</p>
              <div class="flex flex-wrap gap-1.5 mt-3">
                ${s.subsections.map(sub => `<span class="text-[11px] px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#5C534E] dark:text-[#C4BCB7]">${esc(sub.heading)}</span>`).join('')}
              </div>
            </article>
          `;
        }).join('');
      } else {
        container.innerHTML = HANDBOOK.sections.map((s) => {
          const isRead = !!state.readCore[s.id];
          const iconSpec = SECTION_ICONS[s.num] || SECTION_ICONS[1];
          return `
            <article id="sec-card-${s.num}" class="ios-card perf-card rounded-[24px] p-5 sm:p-6 scroll-mt-32 space-y-4 article-prose">
              <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-[13px] flex items-center justify-center shrink-0 ${iconSpec.bg}">${iconSpec.svg}</div>
                  <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">Mảng ${s.num}</span>
                    <h3 class="font-editorial text-[20px] font-bold leading-snug mt-0.5">${esc(s.title)}</h3>
                  </div>
                </div>
                <button type="button" data-toggle-read="${esc(s.id)}" class="h-8 px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 ${isRead ? 'bg-emerald-600 text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
                  ${SVG_UI.checkCircle}
                  ${isRead ? 'Đã đọc' : 'Đánh dấu đã đọc'}
                </button>
              </div>
              ${renderSectionBodyHTML(s)}
            </article>
          `;
        }).join('');
      }
    }

    function renderStarBodyHTML(st) {
      resetCiteCounter();
      const elIcon = ELEMENT_ICONS[st.primaryElement] || '';
      return `
        <div class="rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full ${elementBadgeClass(st.primaryElement)}">${elIcon}${esc(st.element)}</span>
            <span class="text-[11.5px] text-[#6E6661] dark:text-[#A49B96] text-muted">${esc(st.groupTitle)}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-[13px]">
            <div class="kb-block kb-essence rounded-[14px] p-3 bg-white/85 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D] block mb-1">Ưa / Kỵ cốt lõi</span>
              <p class="leading-relaxed">${esc(st.likesDislikes)}</p>
            </div>
            <div class="kb-block kb-cat rounded-[14px] p-3 bg-white/85 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block mb-1">Định hướng nghề nghiệp</span>
              <p class="leading-relaxed">${esc(st.careers)}</p>
            </div>
          </div>
        </div>

        <div class="space-y-3.5">
          <h4 class="font-editorial text-[16.5px] font-bold text-[#8C2D3D] dark:text-[#E89AA9]">Phân tích trích đọc chuyên sâu</h4>
          ${st.bullets && st.bullets.length ? `<p class="editorial-dropcap text-[#2D2522] dark:text-[#E6DFDA] leading-[1.82]">${formatBulletHTML(st.bullets[0])}</p>` : ''}
          ${st.bullets && st.bullets.length > 1 ? `
            <ul class="space-y-3">
              ${st.bullets.slice(1).map(b => `
                <li class="flex items-start gap-2.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#8C2D3D] dark:bg-[#E07A8E] mt-2.5 shrink-0"></span>
                  <span class="text-[#2D2522] dark:text-[#E6DFDA]">${formatBulletHTML(b)}</span>
                </li>
              `).join('')}
            </ul>
          ` : ''}
        </div>

        ${st.citationRef ? `
          <details class="cite-accordion rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]" ${state.compactCitations ? '' : 'open'}>
            <summary class="flex items-center justify-between gap-2 select-none">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D] flex items-center gap-1.5">
                ${SVG_UI.fileCheck}
                Nguồn trọng điểm đã kiểm chứng (${(st.citationLinks || []).length} tập PDF)
              </span>
              <span class="cite-acc-chev text-[#6E6661] dark:text-[#A49B96] text-xs font-semibold">▾</span>
            </summary>
            <div class="space-y-2.5 pt-3">
              <p class="text-[13px] font-medium leading-relaxed">${esc(st.citationRef)}</p>
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${(st.citationLinks || []).map(l => `
                  <button type="button"
                    data-pdf-url="${esc(l.url)}"
                    data-pdf-title="${esc(st.name + ' — ' + l.label)}"
                    data-pdf-hint="${esc(st.citationRef)}"
                    class="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-[#8C2D3D] text-white hover:bg-[#772432] transition-colors">
                    ${SVG_UI.pdf}
                    Đọc ${esc(l.label)}
                  </button>
                `).join('')}
              </div>
            </div>
          </details>
        ` : ''}
      `;
    }

    // ==================== INTERACTIVE 12-PALACE CHART (BÀN ĐỒ 12 CUNG) ====================
    // Standard Tử Vi 12 Earthly Branches (index 0=Tý .. 11=Hợi) with exact Ngũ Hành, Group, Nhị Hợp & 4x4 grid position
    const TV_BRANCHES = [
      { idx: 0,  name: 'Tý',   el: 'Thủy', group: 'Tứ Bại',  nhiHop: 1,  row: 4, col: 3, hours: '23h–01h' },
      { idx: 1,  name: 'Sửu',  el: 'Thổ',  group: 'Tứ Mộ',   nhiHop: 0,  row: 4, col: 2, hours: '01h–03h' },
      { idx: 2,  name: 'Dần',  el: 'Mộc',  group: 'Tứ Sinh', nhiHop: 11, row: 4, col: 1, hours: '03h–05h' },
      { idx: 3,  name: 'Mão',  el: 'Mộc',  group: 'Tứ Bại',  nhiHop: 10, row: 3, col: 1, hours: '05h–07h' },
      { idx: 4,  name: 'Thìn', el: 'Thổ',  group: 'Tứ Mộ',   nhiHop: 9,  row: 2, col: 1, hours: '07h–09h' },
      { idx: 5,  name: 'Tỵ',   el: 'Hỏa',  group: 'Tứ Sinh', nhiHop: 8,  row: 1, col: 1, hours: '09h–11h' },
      { idx: 6,  name: 'Ngọ',  el: 'Hỏa',  group: 'Tứ Bại',  nhiHop: 7,  row: 1, col: 2, hours: '11h–13h' },
      { idx: 7,  name: 'Mùi',  el: 'Thổ',  group: 'Tứ Mộ',   nhiHop: 6,  row: 1, col: 3, hours: '13h–15h' },
      { idx: 8,  name: 'Thân', el: 'Kim',  group: 'Tứ Sinh', nhiHop: 5,  row: 1, col: 4, hours: '15h–17h' },
      { idx: 9,  name: 'Dậu',  el: 'Kim',  group: 'Tứ Bại',  nhiHop: 4,  row: 2, col: 4, hours: '17h–19h' },
      { idx: 10, name: 'Tuất', el: 'Thổ',  group: 'Tứ Mộ',   nhiHop: 3,  row: 3, col: 4, hours: '19h–21h' },
      { idx: 11, name: 'Hợi',  el: 'Thủy', group: 'Tứ Sinh', nhiHop: 2,  row: 4, col: 4, hours: '21h–23h' },
    ];

    // 12 Palaces ordered clockwise (+1) from Mệnh per Tử Vi Đẩu Số Toàn Thư & 49 Drive PDFs
    const TV_PALACES_CW = [
      { offset: 0,  short: 'Mệnh',      palId: 'pal-menh',   side: 'Lục Nội',   cluster: '1–5–9 (Mệnh–Quan–Tài)' },
      { offset: 1,  short: 'Phụ Mẫu',   palId: 'pal-phumau', side: 'Lục Ngoại', cluster: '2–6–10 (Phụ–Nô–Tử)' },
      { offset: 2,  short: 'Phúc Đức',  palId: 'pal-phuc',   side: 'Lục Nội',   cluster: '3–7–11 (Phúc–Di–Phối)' },
      { offset: 3,  short: 'Điền Trạch',palId: 'pal-dien',   side: 'Lục Nội',   cluster: '4–8–12 (Điền–Ách–Bào)' },
      { offset: 4,  short: 'Quan Lộc',  palId: 'pal-quan',   side: 'Lục Nội',   cluster: '1–5–9 (Mệnh–Quan–Tài)' },
      { offset: 5,  short: 'Nô Bộc',    palId: 'pal-no',     side: 'Lục Ngoại', cluster: '2–6–10 (Phụ–Nô–Tử)' },
      { offset: 6,  short: 'Thiên Di',  palId: 'pal-di',     side: 'Lục Ngoại', cluster: '3–7–11 (Phúc–Di–Phối)' },
      { offset: 7,  short: 'Tật Ách',   palId: 'pal-tat',    side: 'Lục Nội',   cluster: '4–8–12 (Điền–Ách–Bào)' },
      { offset: 8,  short: 'Tài Bạch',  palId: 'pal-tai',    side: 'Lục Nội',   cluster: '1–5–9 (Mệnh–Quan–Tài)' },
      { offset: 9,  short: 'Tử Tức',    palId: 'pal-tu',     side: 'Lục Ngoại', cluster: '2–6–10 (Phụ–Nô–Tử)' },
      { offset: 10, short: 'Phu Thê',   palId: 'pal-phu',    side: 'Lục Ngoại', cluster: '3–7–11 (Phúc–Di–Phối)' },
      { offset: 11, short: 'Huynh Đệ',  palId: 'pal-huynh',  side: 'Lục Ngoại', cluster: '4–8–12 (Điền–Ách–Bào)' },
    ];

    function getCellCenterPct(row, col) {
      // Centers of 4x4 grid cells in 0..100 SVG viewBox
      return { x: (col - 0.5) * 25, y: (row - 0.5) * 25 };
    }

    
    function brightnessBadgeCls(code) {
      switch (code) {
        case 'M': return 'bg-emerald-600/15 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200 font-bold';
        case 'V': return 'bg-teal-600/15 text-teal-800 dark:bg-teal-400/20 dark:text-teal-200 font-bold';
        case 'Đ': return 'bg-sky-600/15 text-sky-800 dark:bg-sky-400/20 dark:text-sky-200 font-semibold';
        case 'L': return 'bg-indigo-500/12 text-indigo-800 dark:bg-indigo-400/20 dark:text-indigo-200 font-medium';
        case 'B': return 'bg-stone-500/12 text-stone-700 dark:bg-stone-400/15 dark:text-stone-300';
        case 'Bt': return 'bg-amber-500/15 text-amber-800 dark:bg-amber-400/20 dark:text-amber-200';
        case 'H': return 'bg-rose-600/15 text-rose-800 dark:bg-rose-400/20 dark:text-rose-200 font-bold';
        default: return 'bg-black/[0.05] text-[#6E6661]';
      }
    }

    function getStarBrightness(starName, branchIdx) {
      const rows = HANDBOOK.starterPack && HANDBOOK.starterPack.brightnessRows;
      if (!rows || branchIdx < 0 || branchIdx > 11) return '';
      const r = rows.find(x => x.star === starName);
      if (!r || !r.vals) return '';
      const v = r.vals[branchIdx];
      return (v && v !== '—') ? v : '';
    }

    function detectChartFormations(menhIdx, labStars) {
      if (!labStars || !labStars.major) return [];
      const res = [];
      const add = (formId, label, kind) => {
        const idx = (HANDBOOK.formations || []).findIndex(f => f.id === formId);
        if (!res.some(x => x.formId === formId)) res.push({ formId, idx, label, kind });
      };
      const mMaj = labStars.major[menhIdx] || [];
      const mAux = (labStars.aux && labStars.aux[menhIdx]) || [];
      const oppIdx = (menhIdx + 6) % 12;
      const t1 = (menhIdx + 4) % 12, t2 = (menhIdx + 8) % 12;
      const g1 = (menhIdx + 11) % 12, g2 = (menhIdx + 1) % 12;
      const g1Aux = (labStars.aux && labStars.aux[g1]) || [];
      const g2Aux = (labStars.aux && labStars.aux[g2]) || [];
      const triMaj = [...mMaj, ...(labStars.major[t1] || []), ...(labStars.major[t2] || []), ...(labStars.major[oppIdx] || [])];
      const triAux = [...mAux, ...((labStars.aux && labStars.aux[t1]) || []), ...((labStars.aux && labStars.aux[t2]) || []), ...((labStars.aux && labStars.aux[oppIdx]) || [])];
      const triHoa = [
        ...((labStars.tuHoa && labStars.tuHoa[menhIdx]) || []),
        ...((labStars.tuHoa && labStars.tuHoa[t1]) || []),
        ...((labStars.tuHoa && labStars.tuHoa[t2]) || []),
        ...((labStars.tuHoa && labStars.tuHoa[oppIdx]) || [])
      ].map(h => h.tag);
      const hasM = s => mMaj.includes(s);
      const hasTri = s => triMaj.includes(s) || triAux.includes(s);

      // 1. Mệnh Vô Chính Diệu & Minh Châu Xuất Hải
      if (mMaj.length === 0) {
        if (menhIdx === 7 && (labStars.major[3] || []).includes('Thái Dương') && (labStars.major[11] || []).includes('Thái Âm')) {
          add('form-minh-chau-xuat-hai', 'Minh Châu Xuất Hải', 'cat');
        } else {
          res.push({ formId: '__vcd__', idx: -1, label: 'Mệnh Vô Chính Diệu', kind: 'vcd' });
        }
      }
      const mHasKy = ((labStars.tuHoa && labStars.tuHoa[menhIdx]) || []).some(h => h.tag === 'Hóa Kỵ');
      const mHasTuSat = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'].some(s => mAux.includes(s));
      const mHasHoaLinh = mAux.includes('Hỏa Tinh') || mAux.includes('Linh Tinh');
      const t1Maj = labStars.major[t1] || [], t2Maj = labStars.major[t2] || [];

      // 2. Cực Hướng Ly Minh (Tử Vi độc tọa Ngọ, không bị Tứ Sát / Hóa Kỵ đồng cung phá cách)
      if (menhIdx === 6 && mMaj.length === 1 && hasM('Tử Vi') && !mHasTuSat && !mHasKy) add('form-cuc-huong-ly-minh', 'Cực Hướng Ly Minh', 'cat');
      // 3. Tử Phủ Triều Viên / Đồng Cung
      if ((menhIdx === 2 || menhIdx === 8) && hasM('Tử Vi') && hasM('Thiên Phủ')) {
        add('form-tu-phu-trieu-vien', 'Tử Phủ Đồng Cung', 'cat');
      } else {
        const hasTuPhuTri = (t1Maj.includes('Tử Vi') && t2Maj.includes('Thiên Phủ'))
          || (t2Maj.includes('Tử Vi') && t1Maj.includes('Thiên Phủ'));
        if (hasTuPhuTri) add('form-tu-phu-trieu-vien', 'Tử Phủ Triều Viên', 'cat');
      }
      // 3b. Phủ Tướng Triều Viên (Mệnh không có Phủ/Tướng, hai cung Tam hợp Tài–Quan có Thiên Phủ và Thiên Tướng củng chiếu)
      if (!hasM('Thiên Phủ') && !hasM('Thiên Tướng')) {
        const hasPhuTuongTri = (t1Maj.includes('Thiên Phủ') && t2Maj.includes('Thiên Tướng'))
          || (t2Maj.includes('Thiên Phủ') && t1Maj.includes('Thiên Tướng'));
        if (hasPhuTuongTri) add('form-phu-tuong-trieu-vien', 'Phủ Tướng Triều Viên', 'cat');
      }
      // 4. Quân Thần Khánh Hội (Tử Vi + Tả Phù + Hữu Bật trong tam phương/giáp)
      const taHuuGiap = (g1Aux.includes('Tả Phù') && g2Aux.includes('Hữu Bật')) || (g1Aux.includes('Hữu Bật') && g2Aux.includes('Tả Phù'));
      if (hasM('Tử Vi') && ((hasTri('Tả Phù') && hasTri('Hữu Bật')) || taHuuGiap)) add('form-quan-than-khanh-hoi', 'Quân Thần Khánh Hội', 'cat');
      // 5. Nhật Chiếu Lôi Môn (Thái Dương tại Mão, không bị Kỵ + Sát đồng cung phá nặng)
      if (menhIdx === 3 && hasM('Thái Dương') && !(mHasKy && mHasTuSat)) add('form-nhat-chieu-loi-mon', 'Nhật Chiếu Lôi Môn', 'cat');
      // 6. Dương Lương Xương Lộc (Thái Dương + Thiên Lương tại Mão + Văn Xương + Lộc)
      if (menhIdx === 3 && hasM('Thái Dương') && hasM('Thiên Lương') && hasTri('Văn Xương') && (hasTri('Lộc Tồn') || triHoa.includes('Hóa Lộc'))) {
        add('form-duong-luong-xuong-loc', 'Dương Lương Xương Lộc', 'cat');
      }
      // 7. Nguyệt Lãng Thiên Môn (Thái Âm tại Hợi, tránh Hỏa/Linh đồng cung phá cách "phản thành thập ác")
      if (menhIdx === 11 && hasM('Thái Âm') && !mHasHoaLinh) add('form-nguyet-lang-thien-mon', 'Nguyệt Lãng Thiên Môn', 'cat');
      // 8. Cự Nhật Đồng Cung (Dần/Thân)
      if ((menhIdx === 2 || menhIdx === 8) && hasM('Cự Môn') && hasM('Thái Dương')) add('form-cu-nhat-dong-cung', 'Cự Nhật Đồng Cung', 'cat');
      // 9. Cự Cơ Đồng Lâm (Mão/Dậu)
      if ((menhIdx === 3 || menhIdx === 9) && hasM('Cự Môn') && hasM('Thiên Cơ')) add('form-cu-co-dong-lam', 'Cự Cơ Đồng Lâm', 'cat');
      // 10. Thất Sát Triều Đẩu / Ngưỡng Đẩu (Dần/Thân/Tý/Ngọ)
      if ([0, 2, 6, 8].includes(menhIdx) && mMaj.length === 1 && hasM('Thất Sát')) add('form-that-sat-trieu-dau', 'Thất Sát Triều Đẩu', 'cat');
      // 11. Cơ Nguyệt Đồng Lương
      if (['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'].every(s => triMaj.includes(s))) add('form-co-nguyet-dong-luong', 'Cơ Nguyệt Đồng Lương', 'cat');
      // 12. Sát Phá Tham
      if (['Thất Sát', 'Phá Quân', 'Tham Lang'].every(s => triMaj.includes(s))) add('form-sat-pha-tham', 'Sát Phá Tham', 'cat');
      // 13. Tam Kỳ Gia Hội (Hóa Lộc + Hóa Quyền + Hóa Khoa hội Mệnh tam phương)
      if (triHoa.includes('Hóa Lộc') && triHoa.includes('Hóa Quyền') && triHoa.includes('Hóa Khoa')) add('form-tam-ky-gia-hoi', 'Tam Kỳ Gia Hội', 'cat');
      // 14. Song Lộc Triều Viên
      if (hasTri('Lộc Tồn') && triHoa.includes('Hóa Lộc')) add('form-song-loc-trieu-vien', 'Song Lộc Triều Viên', 'cat');
      // 15. Hỏa Tham / Linh Tham
      if (hasM('Tham Lang') && (mAux.includes('Hỏa Tinh') || mAux.includes('Linh Tinh'))) add('form-hoa-tham', 'Hỏa/Linh Tham Cách', 'cat');
      // 16. Hung: Phiếm Thủy Đào Hoa (Tham Lang tại Tý/Hợi hội Kình/Đà/Văn Khúc/Hóa Kỵ)
      if ((menhIdx === 0 || menhIdx === 11) && hasM('Tham Lang') && (hasTri('Kình Dương') || hasTri('Đà La') || hasTri('Văn Khúc') || triHoa.includes('Hóa Kỵ'))) add('form-phiem-thuy-dao-hoa', 'Phiếm Thủy Đào Hoa', 'hung');
      // 17. Hung: Phong Lưu Thái Trượng (Tham Lang + Đà La tại Dần)
      if (menhIdx === 2 && hasM('Tham Lang') && mAux.includes('Đà La')) add('form-phong-luu-thai-truong', 'Phong Lưu Thái Trượng', 'hung');
      // 18. Mã Đầu Đới Kiếm / Mã Đầu Đới Tiễn (Tham Lang hoặc Thiên Đồng + Kình Dương tại Ngọ — phân loại hung/biến cách khớp data.js)
      if (menhIdx === 6 && mAux.includes('Kình Dương') && (hasM('Tham Lang') || hasM('Thiên Đồng'))) add('form-ma-dau-doi-kiem', 'Mã Đầu Đới Kiếm', 'hung');
      // 18b. Thạch Trung Ẩn Ngọc (Cự Môn độc tọa Tý/Ngọ hội Lộc / Tam Hóa / Lục Cát)
      if ((menhIdx === 0 || menhIdx === 6) && mMaj.length === 1 && hasM('Cự Môn') && (hasTri('Lộc Tồn') || triHoa.includes('Hóa Lộc') || triHoa.includes('Hóa Quyền') || triHoa.includes('Hóa Khoa'))) {
        add('form-thach-trung-an-ngoc', 'Thạch Trung Ẩn Ngọc', 'cat');
      }
      // 18c. Nhật Nguyệt Phản Bối (Thái Dương tại Tuất, Thái Âm tại Thìn khi Mệnh nằm trên trục Thìn–Tuất)
      if ((menhIdx === 4 || menhIdx === 10) && (labStars.major[10] || []).includes('Thái Dương') && (labStars.major[4] || []).includes('Thái Âm')) {
        add('form-nhat-nguyet-phan-boi', 'Nhật Nguyệt Phản Bối', 'hung');
      }
      // 18d. Linh Xương Đà Vũ (Linh Tinh + Văn Xương + Đà La + Vũ Khúc hội tụ tam phương tứ chính Mệnh)
      if (hasTri('Linh Tinh') && hasTri('Văn Xương') && hasTri('Đà La') && hasTri('Vũ Khúc')) {
        add('form-linh-xuong-da-vu', 'Linh Xương Đà Vũ', 'hung');
      }
      // 18e. Hỏa Linh Giáp Mệnh
      if ((g1Aux.includes('Hỏa Tinh') && g2Aux.includes('Linh Tinh')) || (g1Aux.includes('Linh Tinh') && g2Aux.includes('Hỏa Tinh'))) {
        add('form-hoa-linh-giap-menh', 'Hỏa Linh Giáp Mệnh', 'hung');
      }
      // 18f. Thất Sát Tứ Sát (Thất Sát tọa Mệnh hội đủ Kình, Đà, Hỏa, Linh)
      if (hasM('Thất Sát') && ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'].every(s => hasTri(s))) {
        add('form-that-sat-tu-sat', 'Thất Sát Tứ Sát', 'hung');
      }
      // 18g. Cự Phùng Tứ Sát (Cự Môn hãm Tứ Mộ tọa Mệnh hội từ 2 sát tinh trở lên trong Tứ Sát)
      if ([1, 4, 7, 10].includes(menhIdx) && hasM('Cự Môn')) {
        const satCnt = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'].filter(s => hasTri(s)).length;
        if (satCnt >= 2) add('form-cu-phung-tu-sat', 'Cự Phùng Tứ Sát', 'hung');
      }
      // 19. Hung: Không Kiếp Giáp Mệnh hoặc Mệnh Lý Phùng Không
      if ((g1Aux.includes('Địa Không') && g2Aux.includes('Địa Kiếp')) || (g1Aux.includes('Địa Kiếp') && g2Aux.includes('Địa Không'))) {
        add('form-khong-kiep-tai-phuc', 'Không Kiếp Giáp Mệnh', 'hung');
      } else if ((mAux.includes('Địa Không') || mAux.includes('Địa Kiếp')) && ![2, 5, 8, 11].includes(menhIdx)) {
        add('form-menh-ly-phung-khong', 'Mệnh Lý Phùng Không', 'hung');
      }
      // 20. Hung: Dương Đà Giáp Mệnh / Giáp Kỵ
      if ((g1Aux.includes('Kình Dương') && g2Aux.includes('Đà La')) || (g1Aux.includes('Đà La') && g2Aux.includes('Kình Dương'))) {
        const hasKyAtMenh = ((labStars.tuHoa && labStars.tuHoa[menhIdx]) || []).some(h => h.tag === 'Hóa Kỵ');
        if (hasKyAtMenh) add('form-duong-da-giap-ky', 'Dương Đà Giáp Kỵ', 'hung');
      }
      return res;
    }


    function renderStarterView(wrap) {
      const sp = HANDBOOK.starterPack;
      if (!sp) return;
      const sub = state.starterSub || 'canchi';
      const subTabs = [
        { id: 'canchi', label: 'Can Chi & Giờ sinh' },
        { id: 'cuc', label: 'Ngũ Hành & 5 Cục' },
        { id: 'guide', label: 'Đọc lá số 30 giây' },
        { id: 'time', label: 'Định giờ & Tháng nhuận' }
      ];

      let bodyHtml = '';
      if (sub === 'canchi') {
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 class="font-display text-[17px] font-bold">10 Thiên Can &amp; Ngũ Hổ Độn</h3>
                <p class="text-[12px] text-muted">Âm/Dương, Ngũ hành, 5 cặp hóa hợp &amp; Can khởi cung Dần</p>
              </div>
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#8C2D3D]/10 text-[#8C2D3D] dark:text-[#E07A8E]">Tập 25 · 36 · Toàn Thư</span>
            </div>
            <div class="overflow-x-auto no-scrollbar -mx-1 px-1" data-no-swipe="true">
              <table class="w-full min-w-[520px] text-left border-collapse text-[12.5px]">
                <thead>
                  <tr class="border-b border-black/[0.08] dark:border-white/[0.1] text-[11px] uppercase tracking-wider text-muted">
                    <th class="py-2 pr-2 font-semibold">Can</th>
                    <th class="py-2 px-2 font-semibold">Âm/Dương</th>
                    <th class="py-2 px-2 font-semibold">Ngũ hành</th>
                    <th class="py-2 px-2 font-semibold">Ngũ Hợp</th>
                    <th class="py-2 pl-2 font-semibold">Khởi cung Dần</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                  ${sp.stems.map(s => `
                    <tr>
                      <td class="py-2 pr-2 font-bold text-[#8C2D3D] dark:text-[#E07A8E]">${esc(s.can)}</td>
                      <td class="py-2 px-2">${esc(s.yy)}</td>
                      <td class="py-2 px-2"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${elementBadge(s.el)}">${esc(s.el)}</span></td>
                      <td class="py-2 px-2 text-[#4A433E] dark:text-[#D1C9C3]">${esc(s.hop)}</td>
                      <td class="py-2 pl-2 font-semibold">${esc(s.danCan)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] bg-black/[0.025] dark:bg-white/[0.03] rounded-[14px] p-3">
              ${formatWithCitations(sp.nguHoDonNote)}
            </p>
          </div>

          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 class="font-display text-[17px] font-bold">12 Địa Chi &amp; Quy đổi 12 Giờ sinh</h3>
                <p class="text-[12px] text-muted">Tra giờ sinh hiện đại, Tứ Sinh/Bại/Mộ, Tam Hợp, Nhị Hợp &amp; Lục Xung</p>
              </div>
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-500/12 text-teal-700 dark:text-teal-300">Tập 6 · 30 · Toàn Thư</span>
            </div>
            <div class="overflow-x-auto no-scrollbar -mx-1 px-1" data-no-swipe="true">
              <table class="w-full min-w-[600px] text-left border-collapse text-[12.5px]">
                <thead>
                  <tr class="border-b border-black/[0.08] dark:border-white/[0.1] text-[11px] uppercase tracking-wider text-muted">
                    <th class="py-2 pr-2 font-semibold">Chi</th>
                    <th class="py-2 px-2 font-semibold">Giờ sinh</th>
                    <th class="py-2 px-2 font-semibold">Hành</th>
                    <th class="py-2 px-2 font-semibold">Nhóm cung</th>
                    <th class="py-2 px-2 font-semibold">Tam Hợp</th>
                    <th class="py-2 pl-2 font-semibold">Hợp / Xung</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                  ${sp.branches.map(b => `
                    <tr>
                      <td class="py-2 pr-2 font-bold">${esc(b.chi)} <span class="text-[10.5px] font-normal text-muted">(${b.yy === 'Dương' ? '+' : '−'})</span></td>
                      <td class="py-2 px-2 font-mono text-[11.5px] text-[#8C2D3D] dark:text-[#E07A8E]">${esc(b.time)}</td>
                      <td class="py-2 px-2"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${elementBadge(b.el)}">${esc(b.el)}</span></td>
                      <td class="py-2 px-2 text-[11.5px]">${esc(b.group)}</td>
                      <td class="py-2 px-2 text-[11.5px] text-[#4A433E] dark:text-[#D1C9C3]">${esc(b.tamHop)}</td>
                      <td class="py-2 pl-2 text-[11.5px]"><span class="text-teal-700 dark:text-teal-300 font-medium">${esc(b.nhiHop)}</span> · <span class="text-rose-700 dark:text-rose-300 font-medium">${esc(b.xung)}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] bg-black/[0.025] dark:bg-white/[0.03] rounded-[14px] p-3">
              ${formatWithCitations(sp.branchGroupsNote)}
            </p>
          </div>
        `;
      } else if (sub === 'cuc') {
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3">
            <h3 class="font-display text-[17px] font-bold">Ngũ Hành Tương Sinh – Tương Khắc</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="rounded-[14px] p-3.5 bg-emerald-500/8 border border-emerald-600/15">
                <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">Vòng Tương Sinh (Nuôi dưỡng)</p>
                <p class="text-[13px] font-medium leading-relaxed">${esc(sp.elements.sinh)}</p>
              </div>
              <div class="rounded-[14px] p-3.5 bg-rose-500/8 border border-rose-600/15">
                <p class="text-[11px] font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">Vòng Tương Khắc (Chế ước)</p>
                <p class="text-[13px] font-medium leading-relaxed">${esc(sp.elements.khac)}</p>
              </div>
            </div>
            <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] bg-amber-500/8 border border-amber-600/20 rounded-[14px] p-3">
              ${formatWithCitations(sp.elements.caution)}
            </p>
          </div>

          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 class="font-display text-[17px] font-bold">5 Cục Ngũ Hành &amp; Tuổi khởi Đại hạn</h3>
                <p class="text-[12px] text-muted">Cục quy định tuổi bắt đầu Đại hạn 10 năm đầu tiên và vị trí an Tử Vi</p>
              </div>
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-500/12 text-amber-800 dark:text-amber-300">Tập 30 Bài 4–5</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${sp.cucTable.map(c => `
                <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[14px] font-bold">${esc(c.name)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${elementBadge(c.el)}">Khởi ${esc(c.startAge)}</span>
                  </div>
                  <p class="text-[12px] font-semibold text-[#8C2D3D] dark:text-[#E07A8E]">Đại hạn 1: ${esc(c.firstDecade)}</p>
                  <p class="text-[12px] text-[#5C534E] dark:text-[#BDB5B0] leading-relaxed">${formatWithCitations(c.note)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-2.5">
            <h3 class="font-display text-[17px] font-bold">Tương quan Cục – Mệnh &amp; Chiều chạy Đại hạn</h3>
            <div class="space-y-2">
              ${sp.cucMenhRules.map(r => `
                <div class="rounded-[14px] p-3 bg-black/[0.025] dark:bg-white/[0.035] border border-black/[0.04] dark:border-white/[0.06]">
                  <p class="text-[13px] font-bold text-[#8C2D3D] dark:text-[#E07A8E] mb-0.5">${esc(r.label)}</p>
                  <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(r.desc)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (sub === 'time') {
        const tr = sp.timeRules;
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3">
            <h3 class="font-display text-[17px] font-bold">Mốc đổi năm &amp; Quy ước Tháng nhuận</h3>
            <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] bg-amber-500/8 border border-amber-600/20 rounded-[14px] p-3">
              ${formatWithCitations(tr.yearBoundary)}
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              ${tr.leapMonth.map(lm => `
                <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1">
                  <p class="text-[13px] font-bold text-[#8C2D3D] dark:text-[#E07A8E]">${esc(lm.method)}</p>
                  <p class="text-[12px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(lm.desc)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-2.5">
            <h3 class="font-display text-[17px] font-bold">Giờ Tý sớm · Hiệu chỉnh giờ sinh &amp; Song sinh</h3>
            ${tr.tyHourAndTwins.map(item => `
              <div class="rounded-[14px] p-3.5 bg-black/[0.025] dark:bg-white/[0.035] border border-black/[0.05] dark:border-white/[0.06] space-y-1">
                <p class="text-[13.5px] font-bold text-teal-700 dark:text-teal-300">${esc(item.title)}</p>
                <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(item.desc)}</p>
              </div>
            `).join('')}
          </div>

          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3">
            <h3 class="font-display text-[17px] font-bold">Bảng tra nhanh An Phụ tinh cốt lõi</h3>
            <div class="space-y-2">
              ${tr.quickAuxRules.map(q => `
                <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <span class="text-[13.5px] font-bold text-[#8C2D3D] dark:text-[#E07A8E]">${esc(q.pair)}</span>
                    <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08]">${esc(q.basis)}</span>
                  </div>
                  <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] mt-1">${formatWithCitations(q.rule)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3.5">
            <div>
              <h3 class="font-display text-[18px] font-bold">Đọc một lá số 12 ô trong 30 giây</h3>
              <p class="text-[12.5px] text-muted mt-0.5">Quy trình 4 bước giúp người mới không bị choáng ngợp trước hơn 100 tên sao trên lá số</p>
            </div>
            <div class="space-y-2.5">
              ${sp.readingGuide.map(g => `
                <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-[#8C2D3D] text-white text-[13px] font-bold flex items-center justify-center shrink-0 mt-0.5">${esc(g.step)}</span>
                  <div class="min-w-0 space-y-1">
                    <p class="text-[14px] font-bold leading-snug">${esc(g.title)}</p>
                    <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(g.desc)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="pt-1 flex flex-wrap gap-2">
              <button type="button" data-shortcut="chart" class="px-3.5 h-10 rounded-[14px] bg-[#0F766E] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm">
                <i data-lucide="grid-2x2" class="w-4 h-4"></i> Thực hành trên Bàn đồ 12 Cung
              </button>
              <button type="button" data-shortcut="rings" class="px-3.5 h-10 rounded-[14px] bg-[#B3833E]/15 text-[#8A6124] dark:text-[#E2BC7D] text-[12.5px] font-semibold inline-flex items-center gap-1.5">
                <i data-lucide="table-2" class="w-4 h-4"></i> Tra bảng Đắc/Hãm &amp; 3 Vòng sao
              </button>
            </div>
          </div>
        `;
      }

      wrap.innerHTML = `
        <div class="space-y-4">
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3 border-[#8C2D3D]/20">
            <figure class="art-frame art-section-thumb rounded-[14px] shadow-sm">${artImgTag(sub === 'cuc' ? ART_ASSETS.topics.starterCuc : (sub === 'time' ? ART_ASSETS.topics.starterTime : ART_ASSETS.topics.starter), sub === 'cuc' ? 'Ngũ Hành Cục & Tương sinh khắc Cục–Mệnh' : (sub === 'time' ? 'Mốc Lập Xuân, Giờ Tý & Tháng Nhuận' : 'Hệ 10 Thiên Can, 12 Địa Chi & Ngũ Hổ Độn'))}</figure>
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">Tầng 0 · Nền tảng nhập môn</span>
                <h2 class="font-display text-[20px] font-bold mt-0.5">Học Tử Vi từ con số 0</h2>
              </div>
              <button type="button" data-shortcut="rings" class="shrink-0 text-[11.5px] font-semibold px-3 h-8 rounded-full bg-amber-500/12 text-amber-800 dark:text-amber-300">Bảng Đắc/Hãm →</button>
            </div>
            <p class="text-[13px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(sp.intro)}</p>
            <div class="flex gap-1.5 overflow-x-auto no-scrollbar pt-1" data-no-swipe="true">
              ${subTabs.map(t => `
                <button type="button" data-starter-sub="${t.id}" class="shrink-0 px-3.5 h-9 rounded-[12px] text-[12.5px] transition-colors ${sub === t.id ? 'bg-[#8C2D3D] text-white font-semibold shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0] font-medium'}">${esc(t.label)}</button>
              `).join('')}
            </div>
          </div>
          ${bodyHtml}
        </div>
      `;
      if (window.lucide) lucide.createIcons();
    }

    function renderRingsView(wrap) {
      const sp = HANDBOOK.starterPack;
      if (!sp) return;
      const sub = state.ringsSub || 'matrix';
      const subTabs = [
        { id: 'matrix', label: 'Bảng Đắc/Hãm 27×12' },
        { id: 'vcd', label: 'Chuyên đề Vô Chính Diệu' },
        { id: 'rings', label: '3 Vòng sao (36 sao)' },
        { id: 'minor', label: '12 bộ Trung/Tiểu tinh' },
        { id: 'configs', label: '12 Thế đứng Tử Vi' }
      ];

      let bodyHtml = '';
      if (sub === 'matrix') {
        const grp = state.ringsMatrixGroup || 'all';
        const colSel = typeof state.ringsBranchCol === 'number' ? state.ringsBranchCol : -1;
        const rows = grp === 'all'
          ? sp.brightnessRows
          : (grp === 'major'
            ? sp.brightnessRows.filter(r => !r.isAux)
            : sp.brightnessRows.filter(r => r.group === grp));
        const showDiff = !!state.ringsShowDiff;
        const dispMap = {};
        (sp.brightnessDisputes || []).forEach(d => { dispMap[d.star + ':' + d.branchIdx] = d; });
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3.5">
            <div class="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 class="font-display text-[17px] font-bold">Ma trận Miếu · Vượng · Đắc · Hãm (14 Chính tinh + 13 Phụ tinh × 12 Cung)</h3>
                <p class="text-[12px] text-muted">Chạm vào tên sao để mở hồ sơ chi tiết · Chạm tên Chi (Tý..Hợi) để tô sáng cột cung</p>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <button type="button" data-rings-diff="1" class="text-[11px] font-semibold px-2.5 h-7 rounded-full transition-colors ${showDiff ? 'bg-violet-600 text-white shadow-sm' : 'bg-violet-500/12 text-violet-700 dark:text-violet-300'}">${showDiff ? '✓ Đang bật dị bản VN' : 'Đối chiếu dị bản VN'}</button>
                ${colSel >= 0 ? `<button type="button" data-rings-col="-1" class="text-[11px] font-semibold px-2.5 h-7 rounded-full bg-black/[0.06] dark:bg-white/[0.1]">Bỏ chọn cột ${esc(sp.brightnessBranches[colSel])}</button>` : ''}</div>
            </div>

            <div class="flex gap-1.5 overflow-x-auto no-scrollbar" data-no-swipe="true">
              ${[
                { k: 'all', l: 'Tất cả 27 sao' },
                { k: 'major', l: '14 Chính tinh' },
                { k: 'cat', l: 'Lục Cát & Lộc Tồn (7)' },
                { k: 'sat', l: 'Lục Sát tinh (6)' },
                { k: '1', l: 'Tử · Phủ · Vũ · Tướng' },
                { k: '2', l: 'Cơ · Dương · Đồng · Âm · Cự' },
                { k: '3', l: 'Liêm · Tham · Sát · Phá · Lương' }
              ].map(g => `
                <button type="button" data-rings-grp="${g.k}" class="shrink-0 px-3 h-8 rounded-full text-[11.5px] transition-colors ${grp === g.k ? 'bg-[#8C2D3D] text-white font-semibold' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0]'}">${esc(g.l)}</button>
              `).join('')}
            </div>

            <div class="overflow-x-auto no-scrollbar -mx-1 px-1" data-no-swipe="true">
              <table class="w-full min-w-[660px] text-center border-collapse text-[12px]">
                <thead>
                  <tr class="border-b border-black/[0.08] dark:border-white/[0.1]">
                    <th class="py-2 pr-2 text-left font-semibold text-[11px] uppercase tracking-wider text-muted sticky left-0 bg-white dark:bg-[#1F1A1D] z-10 min-w-[110px]">Tên sao</th>
                    ${sp.brightnessBranches.map((br, bi) => `
                      <th class="py-1.5 px-1">
                        <button type="button" data-rings-col="${colSel === bi ? -1 : bi}" class="w-full py-1 rounded-[8px] text-[11.5px] font-bold transition-colors ${colSel === bi ? 'bg-[#8C2D3D] text-white' : 'hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[#4A433E] dark:text-[#D1C9C3]'}">${esc(br)}</button>
                      </th>
                    `).join('')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                  ${rows.map(r => `
                    <tr>
                      <td class="py-2 pr-2 text-left sticky left-0 bg-white dark:bg-[#1F1A1D] z-10">
                        ${r.isAux
                          ? (r.auxIdx >= 0
                            ? `<button type="button" data-open-type="aux" data-open-idx="${r.auxIdx}" class="text-left font-bold ${r.group === 'sat' ? 'text-rose-700 dark:text-rose-300' : 'text-teal-700 dark:text-teal-300'} hover:underline leading-tight block">${esc(r.star)}</button>`
                            : `<button type="button" data-rings-sub="rings" class="text-left font-bold text-amber-700 dark:text-amber-300 hover:underline leading-tight block">${esc(r.star)}</button>`)
                          : `<button type="button" data-open-type="star" data-open-idx="${r.starIdx}" class="text-left font-bold text-[#8C2D3D] dark:text-[#E07A8E] hover:underline leading-tight block">${esc(r.star)}</button>`}
                        <span class="text-[10px] text-muted">${esc(r.el)}</span>
                      </td>
                      ${r.vals.map((v, bi) => `
                        <td class="py-1.5 px-0.5 ${colSel === bi ? 'bg-[#8C2D3D]/[0.07] dark:bg-[#E07A8E]/[0.1]' : ''}">
                          ${(() => {
                            const d = showDiff ? dispMap[r.star + ':' + bi] : null;
                            return `<span title="${d ? esc('Toàn Thư: ' + d.toanThu + ' · Thái Thứ Lang: ' + d.vn) : ''}" class="relative inline-flex items-center justify-center w-7 h-7 rounded-[8px] text-[11px] ${brightnessBadgeCls(v)} ${d ? 'ring-2 ring-violet-500' : ''}">${esc(v)}${d ? '<span class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-violet-600"></span>' : ''}</span>`;
                          })()}
                        </td>
                      `).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-1">
              ${sp.brightnessLegend.map(lg => `
                <span class="inline-flex items-center gap-1 px-2 py-1 rounded-[8px] text-[11px] bg-black/[0.03] dark:bg-white/[0.04]">
                  <span class="px-1.5 py-0.2 rounded text-[10.5px] ${brightnessBadgeCls(lg.code)}">${esc(lg.code)}</span>
                  <span class="font-medium">${esc(lg.label)}</span>
                </span>
              `).join('')}
            </div>

            <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] bg-black/[0.025] dark:bg-white/[0.03] rounded-[14px] p-3">
              ${formatWithCitations(sp.brightnessNote)}
            </p>
            ${showDiff && sp.brightnessDisputes ? `
              <div class="rounded-[15px] p-3.5 bg-violet-500/8 border border-violet-600/20 space-y-2">
                <p class="text-[11.5px] font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">Đối chiếu các ô dị bản trọng yếu (Toàn Thư vs. Thái Thứ Lang / Trung Châu)</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${sp.brightnessDisputes.map(d => `
                    <div class="rounded-[12px] p-2.5 bg-white/80 dark:bg-white/[0.05] text-[12px] space-y-0.5">
                      <p class="font-bold">${esc(d.star)} tại ${esc(d.branch)} <span class="text-muted font-normal">· Toàn Thư:</span> <span class="text-teal-700 dark:text-teal-300">${esc(d.toanThu)}</span> <span class="text-muted font-normal">vs. VN:</span> <span class="text-violet-700 dark:text-violet-300">${esc(d.vn)}</span></p>
                      ${d.note ? `<p class="text-[11.5px] text-[#4A433E] dark:text-[#D1C9C3]">${esc(d.note)}</p>` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      } else if (sub === 'rings') {
        const activeId = state.ringsActiveRing || 'thai-tue';
        const curRing = sp.threeRings.find(r => r.id === activeId) || sp.threeRings[0];
        const qNorm = stripDiacritics((state.ringsFilterQ || '').trim());
        const stars = qNorm
          ? curRing.stars.filter(st => stripDiacritics(`${st.name} ${st.el} ${st.tone} ${st.meaning}`).includes(qNorm))
          : curRing.stars;
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3.5">
            <div class="flex gap-1.5 overflow-x-auto no-scrollbar" data-no-swipe="true">
              ${sp.threeRings.map(r => `
                <button type="button" data-rings-id="${r.id}" class="shrink-0 px-3.5 h-9 rounded-[12px] text-[12px] transition-colors ${r.id === curRing.id ? 'bg-[#8C2D3D] text-white font-semibold shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0] font-medium'}">${esc(r.title)}</button>
              `).join('')}
            </div>

            <div class="rounded-[15px] p-3.5 bg-amber-500/8 border border-amber-600/20 space-y-1">
              <p class="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">${esc(curRing.pillar)}</p>
              <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(curRing.rule)}</p>
            </div>

            <div class="relative">
              <input id="rings-filter-input" type="search" value="${esc(state.ringsFilterQ || '')}" placeholder="Lọc nhanh trong 12 sao ${esc(curRing.title)}..."
                class="w-full h-10 pl-3.5 pr-3 rounded-[13px] bg-black/[0.04] dark:bg-white/[0.07] text-[13px] focus:outline-none focus:ring-2 focus:ring-[#8C2D3D]/35">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${stars.map(st => `
                <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[14px] font-bold"><span class="text-[11.5px] text-muted mr-1">#${st.num}</span>${esc(st.name)}</span>
                    <div class="flex items-center gap-1 shrink-0">
                      <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${elementBadge(st.el)}">${esc(st.el)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]">${esc(st.tone)}</span>
                    </div>
                  </div>
                  <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(st.meaning)}</p>
                </div>
              `).join('')}
              ${stars.length === 0 ? '<p class="text-[13px] text-muted py-4 text-center col-span-full">Không tìm thấy sao phù hợp trong vòng này.</p>' : ''}
            </div>
          </div>
        `;
      } else if (sub === 'configs') {
        const tvSel = typeof state.ringsConfigTvIdx === 'number' ? state.ringsConfigTvIdx : 6;
        const cfg = (sp.tuViConfigs || []).find(c => c.tvIdx === tvSel) || (sp.tuViConfigs || [])[0];
        const s14 = build14StarsMap(cfg.tvIdx);
        const brNames = sp.brightnessBranches;
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div>
              <h3 class="font-display text-[17px] font-bold">Bản đồ 12 Thế đứng cố định của Tử Vi (60 Tinh hệ song tinh)</h3>
              <p class="text-[12px] text-muted mt-0.5">Mọi lá số Tử Vi đều rơi vào 1 trong 12 khung bố cục cố định theo vị trí sao Tử Vi</p>
            </div>
            <div class="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
              ${(sp.tuViConfigs || []).map(c => `
                <button type="button" data-rings-cfg="${c.tvIdx}" class="px-2 py-2 rounded-[11px] text-[11.5px] font-semibold transition-colors text-center ${c.tvIdx === cfg.tvIdx ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#4A433E] dark:text-[#D1C9C3]'}">Tử Vi ${esc(brNames[c.tvIdx])}</button>
              `).join('')}
            </div>

            <div class="rounded-[15px] p-3.5 bg-amber-500/8 border border-amber-600/20 space-y-1.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <span class="text-[10.5px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Trục ${esc(cfg.axis)} · ${esc(cfg.pair)}</span>
                  <h4 class="font-display text-[16.5px] font-bold">${esc(cfg.title)}</h4>
                </div>
                <button type="button" data-cfg-push-chart="${cfg.tvIdx}" class="px-3 h-8 rounded-[10px] bg-[#0F766E] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 shadow-sm">
                  <i data-lucide="grid-2x2" class="w-3.5 h-3.5"></i> Xem trên Bàn đồ 12 Cung
                </button>
              </div>
              <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(cfg.note)}</p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              ${brNames.map((br, bi) => {
                const stList = s14.map[bi];
                const isSong = stList.length === 2;
                const isVcd = stList.length === 0;
                return `
                  <div class="rounded-[13px] p-3 border ${bi === cfg.tvIdx ? 'border-[#8C2D3D]/50 bg-[#8C2D3D]/8' : isVcd ? 'border-dashed border-black/[0.12] dark:border-white/[0.14] bg-black/[0.02] dark:bg-white/[0.02]' : 'border-black/[0.06] dark:border-white/[0.08] bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-[11px] font-bold text-muted">Cung ${esc(br)}</span>
                      <span class="text-[9.5px] font-semibold px-1.5 py-0.5 rounded ${isSong ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : isVcd ? 'bg-stone-500/15 text-stone-600 dark:text-stone-300' : 'bg-teal-500/15 text-teal-800 dark:text-teal-300'}">${isSong ? 'Song tinh' : isVcd ? 'Vô Chính Diệu' : 'Độc tọa'}</span>
                    </div>
                    <p class="text-[13px] font-bold mt-1 ${isVcd ? 'text-muted italic font-normal' : 'text-[#8C2D3D] dark:text-[#E07A8E]'}">${stList.length ? esc(stList.join(' – ')) : 'Mượn ' + esc(s14.map[(bi + 6) % 12].join(' – '))}</p>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      } else if (sub === 'minor') {
        const qNorm = stripDiacritics((state.ringsFilterQ || '').trim());
        const list = qNorm
          ? sp.minorStars.filter(ms => stripDiacritics(`${ms.name} ${ms.group} ${ms.el} ${ms.role}`).includes(qNorm))
          : sp.minorStars;
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3.5">
            <div>
              <h3 class="font-display text-[17px] font-bold">12 bộ Trung &amp; Tiểu tinh thường gặp trên lá số</h3>
              <p class="text-[12px] text-muted">Các sao hay xuất hiện ở phần giải đoán thực chiến ngoài 14 Chính tinh &amp; 14 Phụ tinh nòng cốt</p>
            </div>
            <div class="relative">
              <input id="rings-filter-input" type="search" value="${esc(state.ringsFilterQ || '')}" placeholder="Lọc tên sao (vd: Tuần, Triệt, Long Trì, Đào Hoa, Giải Thần)..."
                class="w-full h-10 pl-3.5 pr-3 rounded-[13px] bg-black/[0.04] dark:bg-white/[0.07] text-[13px] focus:outline-none focus:ring-2 focus:ring-[#8C2D3D]/35">
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${list.map(ms => `
                <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <p class="text-[14px] font-bold leading-snug">${esc(ms.name)}</p>
                      <p class="text-[11px] text-[#8C2D3D] dark:text-[#E07A8E] font-medium">${esc(ms.group)}</p>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-black/[0.05] dark:bg-white/[0.08] shrink-0">${esc(ms.el)}</span>
                  </div>
                  <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(ms.role)}</p>
                </div>
              `).join('')}
              ${list.length === 0 ? '<p class="text-[13px] text-muted py-4 text-center col-span-full">Không tìm thấy bộ sao phù hợp.</p>' : ''}
            </div>
          </div>
        `;
      } else if (sub === 'vcd' && sp.vcdGuide) {
        const vg = sp.vcdGuide;
        const toneMap = {
          emerald: 'bg-emerald-500/8 border-emerald-600/25 text-emerald-800 dark:text-emerald-300',
          amber:   'bg-amber-500/8 border-amber-600/25 text-amber-800 dark:text-amber-300',
          teal:    'bg-teal-500/8 border-teal-600/25 text-teal-800 dark:text-teal-300',
          rose:    'bg-rose-500/8 border-rose-600/25 text-rose-800 dark:text-rose-300'
        };
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div>
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">Chuyên đề học thuật · Giai đoạn 2</span>
              <h3 class="font-display text-[18px] font-bold mt-0.5">${esc(vg.title)}</h3>
              <p class="text-[12px] text-muted mt-0.5">${esc(vg.subtitle)}</p>
            </div>
            <figure class="art-frame art-section-thumb rounded-[16px] shadow-sm">${artImgTag(ART_ASSETS.topics.vcd, vg.title)}</figure>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="rounded-[15px] p-3.5 bg-sky-500/8 border border-sky-600/20 space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">Phân bố trong 12 Tinh bàn</p>
                <p class="text-[12.5px] leading-relaxed text-[#3D3530] dark:text-[#DFD8D3]">${esc(vg.statsNote)}</p>
              </div>
              <div class="rounded-[15px] p-3.5 bg-amber-500/8 border border-amber-600/20 space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Đính chính cổ quyết &amp; Bản chất</p>
                <p class="text-[12.5px] leading-relaxed text-[#3D3530] dark:text-[#DFD8D3]">${esc(vg.mythBusting)}</p>
              </div>
            </div>

            <div class="space-y-2">
              <p class="text-[12px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">Nguyên tắc Mượn sao (Tá tinh an cung)</p>
              <div class="grid grid-cols-1 gap-2">
                ${vg.borrowingRules.map(r => `
                  <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
                    <p class="text-[13px] font-bold">${esc(r.title)}</p>
                    <p class="text-[12.5px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3] mt-0.5">${esc(r.body)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="space-y-2">
              <p class="text-[12px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">4 Thế Đắc cách &amp; Thất cách kinh điển</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${vg.keyPatterns.map(p => `
                  <div class="rounded-[15px] p-3.5 border ${toneMap[p.tone] || toneMap.teal} space-y-1.5">
                    <div class="flex items-start justify-between gap-2">
                      <p class="text-[13.5px] font-bold leading-snug text-[#1F1A17] dark:text-[#F5F0EC]">${esc(p.name)}</p>
                      <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/70 dark:bg-black/25">${esc(p.tag)}</span>
                    </div>
                    <p class="text-[12.5px] leading-relaxed text-[#3D3530] dark:text-[#DFD8D3]">${esc(p.desc)}</p>
                    <p class="text-[11px] opacity-80 italic">Nguồn: ${esc(p.source)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="space-y-2">
              <p class="text-[12px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">Bảng quy chiếu 12 thế cung Mệnh Vô Chính Diệu</p>
              <div class="overflow-x-auto no-scrollbar -mx-1 px-1" data-no-swipe="true">
                <table class="w-full min-w-[540px] text-left border-collapse text-[12px]">
                  <thead>
                    <tr class="border-b border-black/[0.08] dark:border-white/[0.1] text-[11px] uppercase tracking-wider text-muted">
                      <th class="py-2 pr-3">Trục cung Mệnh VCD</th>
                      <th class="py-2 pr-3">Bộ Chính tinh mượn (Thiên Di)</th>
                      <th class="py-2">Trọng tâm luận giải &amp; điều kiện đắc cách</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                    ${vg.palaceMatrix.map(row => `
                      <tr>
                        <td class="py-2.5 pr-3 font-bold text-[#8C2D3D] dark:text-[#E07A8E] align-top whitespace-nowrap">${esc(row.palace)}</td>
                        <td class="py-2.5 pr-3 font-semibold align-top whitespace-nowrap">${esc(row.borrowed)}</td>
                        <td class="py-2.5 text-[#4A433E] dark:text-[#D1C9C3] leading-relaxed align-top">${esc(row.focus)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="rounded-[15px] p-3.5 bg-violet-500/8 border border-violet-600/20 space-y-1.5">
              <p class="text-[12px] font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">Quy trình 5 bước thực hành luận lá số Mệnh VCD</p>
              <ol class="space-y-1 text-[12.5px] leading-relaxed text-[#3D3530] dark:text-[#DFD8D3] list-decimal pl-5">
                ${vg.fiveSteps.map(st => `<li>${esc(st)}</li>`).join('')}
              </ol>
            </div>
          </div>
        `;
      }

      wrap.innerHTML = `
        <div class="space-y-4">
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3 border-amber-600/20">
            ${sub !== 'vcd' ? `<figure class="art-frame art-section-thumb rounded-[14px] shadow-sm">${artImgTag(sub === 'rings' ? ART_ASSETS.topics.ringsCycles : (sub === 'configs' ? ART_ASSETS.topics.ringsConfigs : ART_ASSETS.topics.rings), sub === 'rings' ? '3 Vòng sao: Thái Tuế · Lộc Tồn · Tràng Sinh' : (sub === 'configs' ? '12 Tinh bàn Tử Vi & 6 thế đứng đối xứng' : 'Phổ độ sáng Miếu · Vượng · Đắc · Bình · Hãm'))}</figure>` : ''}
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D]">Bảng tra cứu chuẩn · Gói B</span>
                <h2 class="font-display text-[20px] font-bold mt-0.5">Đắc/Hãm 27 Sao, Vô Chính Diệu &amp; 3 Vòng sao</h2>
              </div>
              <button type="button" data-shortcut="starter" class="shrink-0 text-[11.5px] font-semibold px-3 h-8 rounded-full bg-[#8C2D3D]/10 text-[#8C2D3D] dark:text-[#E07A8E]">← Nhập môn 0→1</button>
            </div>
            <div class="flex gap-1.5 overflow-x-auto no-scrollbar" data-no-swipe="true">
              ${subTabs.map(t => `
                <button type="button" data-rings-sub="${t.id}" class="shrink-0 px-3.5 h-9 rounded-[12px] text-[12.5px] transition-colors ${sub === t.id ? 'bg-[#B3833E] text-white font-semibold shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0] font-medium'}">${esc(t.label)}</button>
              `).join('')}
            </div>
          </div>
          ${bodyHtml}
        </div>
      `;
      if (window.lucide) lucide.createIcons();
    }

    function renderChart12View(wrap) {
      const menhIdx = state.chartMenhIdx ?? 2;
      const selIdx = state.chartSelectedIdx ?? menhIdx;
      const mode = state.chartMode || 'relations';

      const getPalaceAtBranch = (bIdx) => {
        const off = (bIdx - menhIdx + 12) % 12;
        return TV_PALACES_CW[off];
      };

      const selBranch = TV_BRANCHES[selIdx];
      const selPal = getPalaceAtBranch(selIdx);
      const tamHop1 = (selIdx + 4) % 12;
      const tamHop2 = (selIdx + 8) % 12;
      const doiXung = (selIdx + 6) % 12;
      const giap1 = (selIdx + 1) % 12;
      const giap2 = (selIdx + 11) % 12;
      const nhiHop = selBranch.nhiHop;

      const modes = [
        { id: 'relations', label: 'Tam phương · Giáp · Nhị hợp' },
        { id: 'innerouter', label: 'Lục Nội vs. Lục Ngoại' },
        { id: 'groups', label: 'Tứ Sinh · Tứ Bại · Tứ Mộ' },
        { id: 'elements', label: 'Ngũ Hành 12 Địa Chi' },
      ];

      // Build SVG overlay lines for 'relations' mode
      let svgLines = '';
      if (mode === 'relations') {
        const p0 = getCellCenterPct(selBranch.row, selBranch.col);
        const pT1 = getCellCenterPct(TV_BRANCHES[tamHop1].row, TV_BRANCHES[tamHop1].col);
        const pT2 = getCellCenterPct(TV_BRANCHES[tamHop2].row, TV_BRANCHES[tamHop2].col);
        const pOpp = getCellCenterPct(TV_BRANCHES[doiXung].row, TV_BRANCHES[doiXung].col);
        const pNh = getCellCenterPct(TV_BRANCHES[nhiHop].row, TV_BRANCHES[nhiHop].col);
        svgLines = `
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none z-[1]">
            <polygon points="${p0.x},${p0.y} ${pT1.x},${pT1.y} ${pT2.x},${pT2.y}" fill="rgba(179,131,62,0.09)" stroke="rgba(179,131,62,0.65)" stroke-width="0.65" />
            <line x1="${p0.x}" y1="${p0.y}" x2="${pOpp.x}" y2="${pOpp.y}" stroke="rgba(37,99,235,0.65)" stroke-width="0.7" stroke-dasharray="2 1.5" />
            <line x1="${p0.x}" y1="${p0.y}" x2="${pNh.x}" y2="${pNh.y}" stroke="rgba(5,150,105,0.55)" stroke-width="0.6" stroke-dasharray="1.2 1.2" />
          </svg>
        `;
      }

      const cellsHtml = TV_BRANCHES.map(br => {
        const pal = getPalaceAtBranch(br.idx);
        let styleCls = '';
        let tagHtml = '';

        if (mode === 'relations') {
          if (br.idx === selIdx) {
            styleCls = '!border-[#8C2D3D] !bg-[#8C2D3D]/14 dark:!bg-[#8C2D3D]/30 shadow-sm ring-2 ring-[#8C2D3D]/25';
            tagHtml = '<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-[#8C2D3D] text-white">Bản cung</span>';
          } else if (br.idx === tamHop1 || br.idx === tamHop2) {
            styleCls = '!border-[#B3833E] !bg-[#B3833E]/14 dark:!bg-[#B3833E]/22';
            tagHtml = '<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-[#B3833E] text-white">Tam hợp</span>';
          } else if (br.idx === doiXung) {
            styleCls = '!border-blue-600/70 !bg-blue-500/12 dark:!bg-blue-500/20';
            tagHtml = '<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-blue-600 text-white">Đối xung</span>';
          } else if (br.idx === giap1 || br.idx === giap2) {
            const alsoNh = br.idx === nhiHop;
            styleCls = '!border-violet-500/60 !bg-violet-500/10 dark:!bg-violet-500/18';
            tagHtml = `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-violet-600 text-white">${alsoNh ? 'Giáp · Nhị hợp' : 'Giáp cung'}</span>`;
          } else if (br.idx === nhiHop) {
            styleCls = '!border-emerald-600/65 !bg-emerald-500/12 dark:!bg-emerald-500/20';
            tagHtml = '<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-emerald-600 text-white">Nhị hợp</span>';
          }
        } else if (mode === 'innerouter') {
          const isInner = pal.side === 'Lục Nội';
          styleCls = isInner
            ? '!border-[#8C2D3D]/55 !bg-[#8C2D3D]/10 dark:!bg-[#8C2D3D]/22'
            : '!border-sky-600/45 !bg-sky-500/10 dark:!bg-sky-500/18';
          tagHtml = `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold ${isInner ? 'bg-[#8C2D3D] text-white' : 'bg-sky-600 text-white'}">${pal.side}</span>`;
        } else if (mode === 'groups') {
          const gMap = {
            'Tứ Sinh': { cls: '!border-emerald-600/55 !bg-emerald-500/10', pill: 'bg-emerald-600 text-white' },
            'Tứ Bại':  { cls: '!border-rose-500/55 !bg-rose-500/10', pill: 'bg-rose-600 text-white' },
            'Tứ Mộ':   { cls: '!border-amber-600/55 !bg-amber-500/12', pill: 'bg-amber-700 text-white' },
          };
          const gm = gMap[br.group];
          styleCls = gm.cls;
          tagHtml = `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold ${gm.pill}">${br.group}</span>`;
        } else if (mode === 'elements') {
          const eMap = {
            'Kim':  '!border-slate-500/55 !bg-slate-400/15',
            'Mộc':  '!border-emerald-600/55 !bg-emerald-500/12',
            'Thủy': '!border-sky-600/55 !bg-sky-500/12',
            'Hỏa':  '!border-rose-600/55 !bg-rose-500/12',
            'Thổ':  '!border-amber-600/55 !bg-amber-500/14',
          };
          styleCls = eMap[br.el] || '';
          tagHtml = `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold ${getElementBadgeClass(br.el)}">${br.el}</span>`;
        }

        const isSelRing = (mode !== 'relations' && br.idx === selIdx) ? ' ring-2 ring-[#8C2D3D]' : '';
        const cellAuxList = (state.chartLabStars && state.chartLabStars.aux && state.chartLabStars.aux[br.idx]) ? state.chartLabStars.aux[br.idx] : [];
        const cellSeals = cellAuxList.filter(s => s === 'Tuần' || s === 'Triệt');
        const cellCatAux = cellAuxList.filter(s => classifyChartAuxStar(s) === 'cat');
        const cellSatAux = cellAuxList.filter(s => classifyChartAuxStar(s) === 'sat');
        const cellNeuAux = cellAuxList.filter(s => classifyChartAuxStar(s) === 'neutral');
        const cellAuxOrdered = [...cellCatAux, ...cellSatAux, ...cellNeuAux];
        return `
          <button type="button" data-chart-select="${br.idx}"
            style="grid-row:${br.row};grid-column:${br.col};"
            class="tv-cell ${styleCls}${isSelRing}">
            <div class="flex items-center justify-between gap-1 w-full">
              <span class="text-[10.5px] font-bold text-[#6E6661] dark:text-[#BFB7B1]">${br.name}</span>
              <div class="flex items-center gap-0.5">
                ${cellSeals.map(s => renderChartAuxBadge(s, true)).join('')}
                ${!cellSeals.length ? `<span class="text-[9.5px] text-[#8E8681] hidden sm:inline">${br.el}</span>` : ''}
              </div>
            </div>
            <div class="font-bold text-[12px] sm:text-[13px] leading-tight my-0.5 truncate w-full">${pal.short}</div>
            ${state.chartLabStars && state.chartLabStars.major[br.idx] ? `
              <div class="font-editorial text-[10.5px] leading-tight font-bold text-[#8C2D3D] dark:text-[#E89AA9] truncate w-full">${state.chartLabStars.major[br.idx].length ? state.chartLabStars.major[br.idx].map(renderClickableMajorStar).join(' · ') : '<span class="font-sans text-[#8E8681] font-normal italic">Vô Chính Diệu</span>'}</div>
              ${(state.chartLabStars.tuHoa && state.chartLabStars.tuHoa[br.idx] && state.chartLabStars.tuHoa[br.idx].length) ? `
                <div class="flex flex-wrap gap-0.5 mt-0.5">${state.chartLabStars.tuHoa[br.idx].map(h => `<span class="text-[8.5px] font-bold px-1 rounded bg-black/[0.06] dark:bg-white/[0.12] ${h.cls}">${esc(h.short)}</span>`).join('')}</div>
              ` : ''}
              ${state.chartStarDensity !== 'basic' && cellAuxOrdered.length ? `
                <div class="flex flex-wrap gap-0.5 mt-0.5">${cellAuxOrdered.slice(0, state.chartExpanded ? 8 : 3).map(s => renderChartAuxBadge(s, true)).join('')}${!state.chartExpanded && cellAuxOrdered.length > 3 ? `<span class="text-[8px] font-semibold text-[#8E8681]">+${cellAuxOrdered.length - 3}</span>` : ''}</div>
              ` : ''}
            ` : ''}
            ${state.chartLabTiming ? (() => {
              const tm = state.chartLabTiming;
              const pills = [];
              if (!tm.isDongHan && tm.activeDecade && tm.activeDecade.brIdx === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-[#8C2D3D] text-white">ĐH</span>');
              if (tm.lnBranchIdx === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-teal-700 text-white">LN</span>');
              if (tm.tieuHanBr === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-violet-600 text-white">TH</span>');
              if (tm.luuLoc === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-emerald-600/15 text-emerald-800 dark:text-emerald-200">L.Lộc</span>');
              if (tm.luuKinh === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-rose-600/15 text-rose-700 dark:text-rose-200">L.Kình</span>');
              if (tm.luuDa === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-rose-600/15 text-rose-700 dark:text-rose-200">L.Đà</span>');
              if (tm.luuMa === br.idx) pills.push('<span class="text-[8px] font-bold px-1 rounded bg-amber-600/15 text-amber-800 dark:text-amber-200">L.Mã</span>');
              const ovs = (tm.overlaps || []).filter(o => o.br === br.idx);
              ovs.forEach(o => {
                pills.push(o.kind === 'ky'
                  ? '<span class="text-[8px] font-bold px-1 rounded bg-rose-600 text-white">⚠ Kỵ</span>'
                  : '<span class="text-[8px] font-bold px-1 rounded bg-emerald-600 text-white">★ Lộc</span>');
              });
              return pills.length ? `<div class="flex flex-wrap gap-0.5 mt-0.5">${pills.join('')}</div>` : '';
            })() : ''}
            <div class="min-h-[16px] flex items-center">${tagHtml}</div>
          </button>
        `;
      }).join('');

      const palIdxInHandbook = (HANDBOOK.palaces || []).findIndex(p => p.id === selPal.palId);

      const labStars = state.chartLabStars;
      const detectedForms = labStars ? detectChartFormations(menhIdx, labStars) : [];
      const labTiming = state.chartLabTiming;
      const autoSynthHtml = labStars ? (() => {
        const mStars = labStars.major[menhIdx] || [];
        const oppM = labStars.major[(menhIdx + 6) % 12] || [];
        const mSummary = mStars.length
          ? mStars.map(s => { const b = getStarBrightness(s, menhIdx); return b ? `${s} (${b})` : s; }).join(' – ')
          : `Vô Chính Diệu (mượn Thiên Di: ${oppM.join(' – ') || '—'})`;
        const catCount = detectedForms.filter(f => f.kind === 'cat').length;
        const hungCount = detectedForms.filter(f => f.kind === 'hung').length;
        const ovText = labTiming && labTiming.overlaps && labTiming.overlaps.length
          ? labTiming.overlaps.map(o => `${o.kind === 'ky' ? '⚠ Song/Tam Kỵ' : '★ Song/Tam Lộc'} tại ${o.palName} (${o.branchName})`).join(' · ')
          : '';
        return `
          <details class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-[#B3833E]/25 text-[12px]">
            <summary class="cursor-pointer select-none font-bold text-[#8A6126] dark:text-[#E2BC7D] flex items-center justify-between gap-2">
              <span>Tổng hợp Luận giải Sơ bộ Tự động (Mệnh · Cách cục · Vận hạn)</span>
              <span class="text-[11px] font-medium opacity-80">Mở / Thu gọn ▾</span>
            </summary>
            <div class="mt-2 pt-2 border-t border-black/[0.06] dark:border-white/[0.08] space-y-1.5 text-[#3D3530] dark:text-[#DFD8D3] leading-relaxed">
              <p><strong>1. Mệnh tại ${esc(TV_BRANCHES[menhIdx].name)} (${esc(TV_BRANCHES[menhIdx].el)}):</strong> ${esc(mSummary)}.</p>
              <p><strong>2. Quét Cách cục tự động:</strong> Phát hiện ${detectedForms.length ? `<strong>${catCount}</strong> Cát cách / tín hiệu tốt và <strong>${hungCount}</strong> Hung cách cần lưu ý cứu giải` : 'chưa rơi vào mẫu cách cực đoan cố định — cần xét kỹ Tam phương tứ chính và Tứ Hóa'}.</p>
              ${labTiming ? `<p><strong>3. Lớp Vận hạn Động (${labTiming.targetYear}):</strong> ${labTiming.isDongHan ? `<strong>Đồng Hạn (${labTiming.age}t)</strong> — chưa vào Đại Hạn 1 (${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t)` : `Đại Hạn <strong>${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t</strong> tại ${esc(labTiming.activeDecade.palName)} (${esc(labTiming.activeDecade.canChi)})`} · Lưu Niên tại <strong>${esc(labTiming.lnPalName)}</strong> (${esc(labTiming.lnCanChi)})${ovText ? ` · <strong>Trùng điệp:</strong> ${esc(ovText)}` : ''}.</p>` : ''}
            </div>
          </details>
        `;
      })() : '';

      const labBannerHtml = labStars ? `
        <div class="rounded-[16px] p-3 bg-teal-500/10 border border-teal-600/25 flex items-center justify-between gap-2 flex-wrap">
          <div class="text-[12px] leading-snug">
            <span class="font-bold text-teal-800 dark:text-teal-200">Đang hiển thị sao từ Lab:</span>
            <span class="text-[#3D3530] dark:text-[#DFD8D3]">${esc(labStars.label)}</span>
            ${labTiming ? `<span class="block text-[11px] font-semibold text-[#8C2D3D] dark:text-[#E89AA9] mt-0.5">+ Lớp Vận hạn Động: ${labTiming.isDongHan ? `Đồng Hạn ${labTiming.age}t` : `ĐH ${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t (${esc(labTiming.activeDecade.palName)})`} · LN ${labTiming.targetYear} (${esc(labTiming.lnCanChi)})</span>` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-chart-print="1" class="text-[11px] font-semibold px-2.5 h-7 rounded-full bg-[#8C2D3D] text-white hover:bg-[#742230] transition-colors">In / Xuất PDF</button>
            <button type="button" data-chart-clear-lab="1" class="text-[11px] font-semibold px-2.5 h-7 rounded-full bg-white/80 dark:bg-white/10 text-rose-700 dark:text-rose-300 border border-rose-500/25">Xóa lớp sao</button>
          </div>
        </div>
        ${autoSynthHtml}
        ${detectedForms.length ? `
          <div class="rounded-[14px] p-2.5 bg-amber-500/8 border border-amber-600/20 flex items-center gap-1.5 flex-wrap text-[11.5px]">
            <span class="font-bold text-amber-800 dark:text-amber-300 shrink-0">Cách cục phát hiện tại Mệnh:</span>
            ${detectedForms.map(df => df.formId === '__vcd__'
              ? `<button type="button" data-open-vcd-guide="1" class="px-2 py-0.5 rounded-full font-semibold bg-violet-500/15 text-violet-800 dark:text-violet-200 hover:bg-violet-500/25">${esc(df.label)} →</button>`
              : (df.idx >= 0
                ? `<button type="button" data-open-type="formation" data-open-idx="${df.idx}" class="px-2 py-0.5 rounded-full font-semibold ${df.kind === 'hung' ? 'bg-rose-500/15 text-rose-800 dark:text-rose-200 hover:bg-rose-500/25' : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/25'}">${esc(df.label)} →</button>`
                : `<span class="px-2 py-0.5 rounded-full font-semibold bg-black/[0.06] dark:bg-white/[0.1]">${esc(df.label)}</span>`)
            ).join('')}
          </div>
        ` : ''}
        ${labStars.major[selIdx] || labStars.aux[selIdx] ? (() => {
          const fmtStarB = (name, bIdx) => {
            const b = getStarBrightness(name, bIdx);
            const linked = renderClickableMajorStar(name);
            return b ? `${linked} <span class="inline-block px-1 py-0 rounded text-[10px] ${brightnessBadgeCls(b)}">${esc(b)}</span>` : linked;
          };
          const oppIdx = (selIdx + 6) % 12;
          const oppBrName = TV_BRANCHES[oppIdx] ? TV_BRANCHES[oppIdx].name : '';
          const oppMajors = (labStars.major[oppIdx] || []);
          const isVcdPal = !labStars.major[selIdx].length;
          return `
          <div class="rounded-[14px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] text-[12px] space-y-1.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <p class="font-bold text-[#8C2D3D] dark:text-[#E07A8E]">Sao tại cung ${esc(selPal.short)} (${esc(selBranch.name)}):</p>
              ${isVcdPal ? `<button type="button" data-open-vcd-guide="1" class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-violet-500/12 text-violet-700 dark:text-violet-300 hover:bg-violet-500/20">Chuyên đề Vô Chính Diệu →</button>` : ''}
            </div>
            <p><strong>Chính tinh:</strong> ${!isVcdPal ? labStars.major[selIdx].map(s => fmtStarB(s, selIdx)).join(' · ') : `<span class="italic text-muted">Vô Chính Diệu</span> — mượn đối cung (${esc(oppBrName)}): ${oppMajors.length ? oppMajors.map(s => fmtStarB(s, oppIdx)).join(' · ') : '—'}`}</p>
            ${labStars.aux[selIdx] && labStars.aux[selIdx].length ? `<div class="flex flex-wrap items-center gap-1.5"><strong>Phụ tinh &amp; Tuần–Triệt:</strong> ${labStars.aux[selIdx].map(s => {
              const b = getStarBrightness(s, selIdx);
              const badge = renderChartAuxBadge(s, false);
              return b ? `${badge}<span class="inline-block px-1 py-0 rounded text-[9.5px] -ml-1 ${brightnessBadgeCls(b)}">${esc(b)}</span>` : badge;
            }).join('')}</div>` : ''}
            ${labStars.tuHoa && labStars.tuHoa[selIdx] && labStars.tuHoa[selIdx].length ? `<p><strong>Tứ Hóa năm sinh tại cung:</strong> ${labStars.tuHoa[selIdx].map(h => `<span class="font-bold ${h.cls}">${esc(h.star)} (${esc(h.tag)})</span>`).join(' · ')}</p>` : ''}
            ${labTiming ? (() => {
              const items = [];
              if (!labTiming.isDongHan && labTiming.activeDecade && labTiming.activeDecade.brIdx === selIdx) items.push(`Đại Hạn ${labTiming.activeDecade.startAge}–${labTiming.activeDecade.endAge}t (${labTiming.activeDecade.canChi})`);
              if (labTiming.lnBranchIdx === selIdx) items.push(`Lưu Niên ${labTiming.targetYear} (${labTiming.lnCanChi})`);
              if (labTiming.tieuHanBr === selIdx) items.push('Tiểu Hạn Nam Phái');
              if (labTiming.luuLoc === selIdx) items.push('Lưu Lộc Tồn');
              if (labTiming.luuKinh === selIdx) items.push('Lưu Kình Dương');
              if (labTiming.luuDa === selIdx) items.push('Lưu Đà La');
              if (labTiming.luuMa === selIdx) items.push('Lưu Thiên Mã');
              const ovs = (labTiming.overlaps || []).filter(o => o.br === selIdx);
              ovs.forEach(o => items.push(`${o.kind === 'ky' ? '⚠ Trùng Kỵ' : '★ Trùng Lộc'} (${o.layers.join(' + ')})`));
              return items.length ? `<p class="text-[#8C2D3D] dark:text-[#E89AA9]"><strong>Vận hạn Động tại cung này:</strong> ${esc(items.join(' · '))}</p>` : '';
            })() : ''}
          </div>
          `;
        })() : ''}
      ` : '';

      wrap.innerHTML = `
        <div class="ios-card rounded-[24px] p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Gói A · Trực quan hóa Không gian Lá số</span>
              <h2 class="font-editorial text-[20px] font-bold tracking-tight mt-0.5">Bàn đồ 12 Cung Tương Tác</h2>
              <p class="text-xs text-[#6E6661] dark:text-[#A49B96] text-muted mt-0.5">Chạm vào bất kỳ cung nào để thấy ngay Tam phương tứ chính, Giáp cung, Nhị hợp và phân vùng Lục Nội/Lục Ngoại.</p>
            </div>
            <details class="w-full rounded-[16px] bg-[#FAF7F2] dark:bg-white/[0.035] border border-black/[0.05] dark:border-white/[0.07] p-2.5">
              <summary class="text-[11.5px] font-semibold text-[#8C2D3D] dark:text-[#E2BC7D] cursor-pointer select-none flex items-center justify-between px-1">
                <span>Sơ đồ Kiến trúc Tam Phương Tứ Chính (Minh họa 2K)</span>
                <span class="text-[11px] opacity-75">Mở / Thu gọn ▾</span>
              </summary>
              <figure class="art-frame art-section-thumb rounded-[12px] mt-2">${artImgTag(ART_ASSETS.topics.chart12, 'Bàn đồ 12 Cung & Tam Phương Tứ Chính')}</figure>
            </details>
            <label class="inline-flex items-center gap-2 text-xs font-semibold bg-black/[0.045] dark:bg-white/[0.08] px-3 h-9 rounded-[13px]">
              <span class="text-[#6E6661] dark:text-[#B4ACA6]">An Mệnh tại:</span>
              <select id="chart-menh-select" class="bg-transparent font-bold text-[#8C2D3D] dark:text-[#E89AA9] outline-none cursor-pointer">
                ${TV_BRANCHES.map(b => `<option value="${b.idx}" ${b.idx === menhIdx ? 'selected' : ''} class="text-black">${b.name} (${b.el})</option>`).join('')}
              </select>
            </label>
          </div>

          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div data-no-swipe="true" class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 flex-1 min-w-0">
              ${modes.map(m => `
                <button type="button" data-chart-mode="${m.id}"
                  class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${mode === m.id ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#C4BCB7] hover:bg-black/[0.08]'}">${esc(m.label)}</button>
              `).join('')}
            </div>
            <button type="button" data-chart-expand="1" class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${state.chartExpanded ? 'bg-teal-700 text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7] hover:bg-black/[0.09]'}">
              ${state.chartExpanded ? 'Thu gọn bàn đồ' : 'Phóng to đủ chữ'}
            </button>
          </div>

          ${labBannerHtml}
          ${labStars ? `
            <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-[14px] bg-[#FAF7F2] dark:bg-white/[0.035] warm-surface border border-black/[0.05] dark:border-white/[0.07] text-[10.5px]">
              <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span class="font-bold text-[#6E6661] dark:text-[#A49B96] uppercase tracking-wider text-[9.5px]">Lớp sao (chạm tên sao để đọc):</span>
                <span class="inline-flex items-center gap-1 font-editorial font-bold text-[#8C2D3D] dark:text-[#E89AA9]">● Chính tinh</span>
                ${state.chartStarDensity !== 'basic' ? `
                  <span class="inline-flex items-center gap-1 font-semibold px-1.5 py-0 rounded tv-star-cat">Cát tinh</span>
                  <span class="inline-flex items-center gap-1 font-semibold px-1.5 py-0 rounded tv-star-sat">Sát tinh</span>
                  <span class="inline-flex items-center gap-1 font-semibold px-1.5 py-0 rounded tv-star-neutral">Phụ tinh</span>
                ` : ''}
                <span class="inline-flex items-center gap-1"><span class="tv-seal-badge tv-seal-tuan">Tuần</span><span class="tv-seal-badge tv-seal-triet">Triệt</span></span>
              </div>
              <div class="inline-flex items-center gap-1 p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] shrink-0">
                <button type="button" data-chart-density="basic" class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold transition-colors ${state.chartStarDensity === 'basic' ? 'bg-[#8C2D3D] text-white shadow-sm' : 'text-[#5C534E] dark:text-[#C4BCB7]'}">Cơ bản</button>
                <button type="button" data-chart-density="advanced" class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold transition-colors ${state.chartStarDensity !== 'basic' ? 'bg-[#8C2D3D] text-white shadow-sm' : 'text-[#5C534E] dark:text-[#C4BCB7]'}">Chuyên sâu</button>
              </div>
            </div>
          ` : ''}
          <div class="${state.chartExpanded ? 'tv-grid-scroll-wrap' : ''}" data-no-swipe="true">
          <div class="tv-grid ${state.chartExpanded ? 'tv-grid-expanded' : ''}">
            ${svgLines}
            ${cellsHtml}
            <div class="tv-center filigree-frame space-y-1.5">
              <span class="filigree-corners filigree-corners-tight" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              <span class="text-[10px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">Thiên Bàn · Đang chọn</span>
              <div class="font-editorial text-[17px] sm:text-[20px] font-bold leading-tight">${selPal.short} tại ${selBranch.name}</div>
              <div class="flex flex-wrap items-center justify-center gap-1">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${getElementBadgeClass(selBranch.el)}">Hành ${selBranch.el}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/[0.06] dark:bg-white/[0.1]">${selBranch.group}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/[0.06] dark:bg-white/[0.1]">${selPal.side}</span>
              </div>
              <p class="text-[10.5px] text-[#6E6661] dark:text-[#A49B96] hidden sm:block">Giờ ${selBranch.hours} · Cụm ${selPal.cluster}</p>
              ${palIdxInHandbook >= 0 ? `
                <button type="button" data-open-type="palace" data-open-idx="${palIdxInHandbook}"
                  class="mt-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#8C2D3D] text-white hover:bg-[#732331] transition-colors">
                  Đọc chi tiết cung →
                </button>
              ` : ''}
            </div>
          </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-[12.5px]">
            <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
              <div class="font-bold text-[12px] uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D]">Tam phương tứ chính của ${selPal.short}</div>
              <p><strong>2 cung Tam hợp:</strong> ${getPalaceAtBranch(tamHop1).short} (${TV_BRANCHES[tamHop1].name}) &amp; ${getPalaceAtBranch(tamHop2).short} (${TV_BRANCHES[tamHop2].name})</p>
              <p><strong>1 cung Đối xung (Chiếu/Xung):</strong> ${getPalaceAtBranch(doiXung).short} (${TV_BRANCHES[doiXung].name})</p>
            </div>
            <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
              <div class="font-bold text-[12px] uppercase tracking-wider text-violet-700 dark:text-violet-300">Giáp cung &amp; Nhị hợp (Lục hợp)</div>
              <p><strong>2 cung Giáp (Kẹp):</strong> ${getPalaceAtBranch(giap2).short} (${TV_BRANCHES[giap2].name}) &amp; ${getPalaceAtBranch(giap1).short} (${TV_BRANCHES[giap1].name})</p>
              <p><strong>1 cung Nhị hợp ngầm:</strong> ${getPalaceAtBranch(nhiHop).short} (${TV_BRANCHES[nhiHop].name})</p>
            </div>
          </div>

          <p class="text-[11.5px] text-[#6E6661] dark:text-[#A49B96] text-muted leading-relaxed">
            <strong>Quy tắc kiểm chứng từ 49 PDF:</strong> Không luận đơn độc một cung mà phải xét Tam phương tứ chính và Giáp cung (Tập 30, Bài 34); Mệnh không bao giờ Nhị hợp với Tài, Di, Quan, Phúc (Tập 3, Bài 1); Lục Nội (Mệnh–Tật–Tài–Quan–Điền–Phúc) và Lục Ngoại luôn đối xung nhau tạo 6 trục (Tập 35, Bài 91).
          </p>
        </div>
      `;
      refreshIcons();
    }


    // === Gói A Helpers: Ngũ hành Seal & 4-Layer Chart 12 Classifier ===
    function inferPrimaryElement(elText) {
      const s = String(elText || '');
      if (/Hỏa/i.test(s)) return 'Hỏa';
      if (/Thổ/i.test(s)) return 'Thổ';
      if (/Kim/i.test(s)) return 'Kim';
      if (/Thủy/i.test(s)) return 'Thủy';
      if (/Mộc/i.test(s)) return 'Mộc';
      return 'Thổ';
    }
    function elementSealClass(el) {
      const map = { 'Thổ': 'element-seal-tho', 'Kim': 'element-seal-kim', 'Thủy': 'element-seal-thuy', 'Mộc': 'element-seal-moc', 'Hỏa': 'element-seal-hoa' };
      return map[el] || 'element-seal-tho';
    }
    function splitStarHeader(header) {
      const m = String(header || '').match(/^([^(]+?)\s*\((.+)\)\s*$/);
      if (m) return { title: m[1].trim(), subtitle: m[2].trim() };
      return { title: String(header || '').trim(), subtitle: '' };
    }
    const CHART_CAT_STARS = new Set(['Lộc Tồn', 'Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Thiên Mã', 'Hồng Loan', 'Đào Hoa', 'Thiên Hỷ']);
    const CHART_SAT_STARS = new Set(['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Tang Môn', 'Bạch Hổ', 'Cô Thần', 'Quả Tú']);
    function classifyChartAuxStar(name) {
      if (name === 'Tuần' || name === 'Triệt') return 'seal';
      if (CHART_CAT_STARS.has(name)) return 'cat';
      if (CHART_SAT_STARS.has(name)) return 'sat';
      return 'neutral';
    }
    function findStarHandbookTarget(starName) {
      const clean = String(starName || '').trim();
      if (!clean) return null;
      const majorIdx = (HANDBOOK.stars || []).findIndex(s => s.name === clean || (s.header && s.header.startsWith(clean + ' ')));
      if (majorIdx >= 0) return { type: 'star', idx: majorIdx };
      const auxMap = [
        ['Tả Phù', 'aux-ta-huu'], ['Hữu Bật', 'aux-ta-huu'],
        ['Văn Xương', 'aux-xuong-khuc'], ['Văn Khúc', 'aux-xuong-khuc'],
        ['Thiên Khôi', 'aux-khoi-viet'], ['Thiên Việt', 'aux-khoi-viet'],
        ['Địa Không', 'aux-khong-kiep'], ['Địa Kiếp', 'aux-khong-kiep'],
        ['Kình Dương', 'aux-kinh-da'], ['Đà La', 'aux-kinh-da'],
        ['Hỏa Tinh', 'aux-hoa-linh'], ['Linh Tinh', 'aux-hoa-linh'],
        ['Thiên Mã', 'aux-thien-ma'], ['Đào Hoa', 'aux-dao-hong-hy'],
        ['Hồng Loan', 'aux-dao-hong-hy'], ['Thiên Hỷ', 'aux-dao-hong-hy'],
        ['Cô Thần', 'aux-co-qua'], ['Quả Tú', 'aux-co-qua'],
        ['Thiên Hình', 'aux-thien-hinh'], ['Thiên Quan', 'aux-quan-phuc'],
        ['Thiên Phúc', 'aux-quan-phuc'], ['Thai Phụ', 'aux-thai-phong'], ['Phong Cáo', 'aux-thai-phong']
      ];
      const hit = auxMap.find(([nm]) => nm === clean);
      if (hit) {
        const aIdx = (HANDBOOK.auxStars || []).findIndex(a => a.id === hit[1]);
        if (aIdx >= 0) return { type: 'aux', idx: aIdx };
      }
      const glMap = {
        'Lộc Tồn': 'lộc tồn',
        'Thái Tuế': 'vòng thái tuế',
        'Tuần': 'tuần không',
        'Triệt': 'tuần không'
      };
      const glKey = glMap[clean];
      if (glKey) {
        const gIdx = (HANDBOOK.glossary || []).findIndex(g => g.term && g.term.toLowerCase().includes(glKey));
        if (gIdx >= 0) return { type: 'glossary', idx: gIdx };
      }
      return null;
    }

    function renderClickableMajorStar(name) {
      const target = findStarHandbookTarget(name);
      if (!target) return esc(name);
      return `<span role="button" tabindex="0" data-chart-star-open="${target.type}:${target.idx}" title="Mở phân tích sao ${esc(name)}" class="tv-star-link">${esc(name)}</span>`;
    }

    function renderChartAuxBadge(name, compact) {
      const kind = classifyChartAuxStar(name);
      if (kind === 'seal') {
        const cls = name === 'Tuần' ? 'tv-seal-badge tv-seal-tuan' : 'tv-seal-badge tv-seal-triet';
        const sTarget = findStarHandbookTarget(name);
        if (sTarget) {
          return `<span role="button" tabindex="0" data-chart-star-open="${sTarget.type}:${sTarget.idx}" class="tv-star-link ${cls}" title="Mở phân tích ${name === 'Tuần' ? 'Tuần Trung Không Vong' : 'Triệt Lộ Không Vong'}">${esc(name)}</span>`;
        }
        return `<span class="${cls}" title="${name === 'Tuần' ? 'Tuần Trung Không Vong' : 'Triệt Lộ Không Vong'}">${esc(name)}</span>`;
      }
      const cls = kind === 'cat' ? 'tv-star-cat' : (kind === 'sat' ? 'tv-star-sat' : 'tv-star-neutral');
      const sz = compact ? 'text-[8px] px-1 py-0 rounded' : 'text-[10.5px] px-1.5 py-0.5 rounded-md';
      const target = findStarHandbookTarget(name);
      if (target) {
        return `<span role="button" tabindex="0" data-chart-star-open="${target.type}:${target.idx}" title="Mở phân tích ${esc(name)}" class="tv-star-link inline-block font-semibold leading-tight ${sz} ${cls}">${esc(name)}</span>`;
      }
      return `<span class="inline-block font-semibold leading-tight ${sz} ${cls}">${esc(name)}</span>`;
    }

    function renderStars() {
      resetCiteCounter();
      document.getElementById('stars-intro-text').textContent = HANDBOOK.starsIntro;

      document.querySelectorAll('.star-view-btn').forEach(btn => {
        const active = btn.dataset.starView === state.starView;
        btn.className = 'star-view-btn shrink-0 px-3 h-9 rounded-[14px] text-xs transition-colors ' +
          (active ? 'font-semibold bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'font-medium text-[#6E6661] dark:text-[#A49B96]');
      });

      const filtersWrap = document.getElementById('stars-filters-wrap');
      filtersWrap.classList.toggle('hidden', state.starView === 'citations' || state.starView === 'aux' || state.starView === 'tuhoa' || state.starView === 'palaces' || state.starView === 'chart' || state.starView === 'starter' || state.starView === 'rings');

      const groups = [
        { k: 'all', label: 'Tất cả 14 sao' },
        { k: '1', label: 'Nhóm 1: Tử · Phủ · Vũ · Tướng' },
        { k: '2', label: 'Nhóm 2: Cơ · Dương · Đồng · Âm · Cự' },
        { k: '3', label: 'Nhóm 3: Liêm · Tham · Sát · Phá · Lương' },
      ];
      document.getElementById('star-group-pills').innerHTML = groups.map(g => `
        <button type="button" data-star-group="${g.k}"
          class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${state.starGroup === g.k ? 'bg-[#8C2D3D] text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
          ${esc(g.label)}
        </button>
      `).join('');

      const elements = ['all', 'Thổ', 'Kim', 'Thủy', 'Mộc', 'Hỏa'];
      document.getElementById('star-element-pills').innerHTML = elements.map(el => `
        <button type="button" data-star-el="${el}"
          class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${state.starElement === el ? 'bg-[#B3833E] text-white font-semibold' : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#6E6661] dark:text-[#A49B96]'}">
          ${el !== 'all' ? (ELEMENT_ICONS[el] || '') : ''}
          ${el === 'all' ? 'Mọi Ngũ hành' : 'Hành ' + el}
        </button>
      `).join('');

      const filtered = HANDBOOK.stars.filter(st => {
        if (state.starGroup !== 'all' && String(st.groupNum) !== state.starGroup) return false;
        if (state.starElement !== 'all' && st.primaryElement !== state.starElement) return false;
        return true;
      });

      const content = document.getElementById('stars-content');
      if (state.starView === 'aux') {
        const auxList = HANDBOOK.auxStars || [];
        const auxGroups = [
          { k: 'all', label: `Tất cả (${auxList.length})` },
          { k: 'cat', label: 'Lục Cát Tinh (3 cặp)' },
          { k: 'sat', label: 'Lục Sát Tinh (3 cặp)' },
          { k: 'app', label: 'Phụ tinh ứng dụng (6 nhóm)' },
        ];
        const filteredAux = auxList.filter(ax => state.auxGroup === 'all' || ax.groupKey === state.auxGroup);
        const badgeStyle = (gk) => gk === 'cat'
          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
          : gk === 'sat'
            ? 'bg-rose-500/12 text-rose-700 dark:text-rose-300'
            : 'bg-amber-500/12 text-amber-800 dark:text-amber-300';
        content.innerHTML = `
          <figure class="art-frame art-section-thumb rounded-[18px] shadow-sm mb-3">${artImgTag(ART_ASSETS.topics.aux, 'Lục Cát Tinh vs. Lục Sát Tinh & Tuần–Triệt')}</figure>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${auxGroups.map(g => `
              <button type="button" data-aux-group="${g.k}"
                class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${state.auxGroup === g.k ? 'bg-[#8C2D3D] text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
                ${esc(g.label)}
              </button>
            `).join('')}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">
            ${filteredAux.map(ax => {
              const origIdx = auxList.findIndex(x => x.id === ax.id);
              const isBm = !!state.bookmarks[ax.id];
              const auxArt = ART_ASSETS.aux[ax.id];
              const elPrimary = inferPrimaryElement(ax.element);
              const groupShort = ax.groupKey === 'cat' ? 'Lục Cát' : (ax.groupKey === 'sat' ? 'Lục Sát' : 'Ứng dụng');
              const groupPillCls = ax.groupKey === 'cat'
                ? 'bg-emerald-900/75 text-emerald-200 border-emerald-400/35'
                : (ax.groupKey === 'sat'
                  ? 'bg-rose-950/80 text-rose-200 border-rose-400/35'
                  : 'bg-amber-950/75 text-amber-200 border-amber-400/35');
              return `
                <button type="button" data-open-type="aux" data-open-idx="${origIdx}" data-el="${esc(elPrimary)}"
                  class="star-poster-card perf-card group">
                  ${auxArt ? artImgTag(auxArt, ax.name, 'star-poster-img', false, true) : ''}
                  <span class="star-poster-scrim" aria-hidden="true"></span>
                  <span class="star-poster-frame-inset" aria-hidden="true"></span>
                  <div class="star-poster-content">
                    <div class="flex items-start justify-between gap-1.5">
                      <div class="flex flex-col items-start gap-1">
                        <span class="element-seal ${elementSealClass(elPrimary)}">${esc(elPrimary)}</span>
                        <span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold border backdrop-blur-sm ${groupPillCls}">${esc(groupShort)}</span>
                      </div>
                      ${isBm ? `<span class="w-6 h-6 rounded-full bg-black/45 backdrop-blur-sm flex items-center justify-center text-[#F5B0BE] border border-white/15">${SVG_UI.bookmarkFill}</span>` : ''}
                    </div>
                    <div class="space-y-1">
                      <h3 class="font-editorial text-[15.5px] sm:text-[17px] font-bold leading-snug text-[#FAF7F2] drop-shadow">${esc(ax.name)}</h3>
                      <p class="text-[10.5px] font-medium text-[#E2BC7D] line-clamp-1">${esc(ax.element)}</p>
                      <p class="text-[11px] text-[#E6DFDA]/90 line-clamp-2 leading-snug">${esc(ax.tagline)}</p>
                      <div class="pt-1.5 mt-1 border-t border-white/15 flex items-center justify-between text-[10px] text-[#D8CFC8]/90">
                        <span>${ax.citations.length} nguồn PDF</span>
                        <span class="font-semibold text-[#F0D399]">Chi tiết →</span>
                      </div>
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else if (state.starView === 'tuhoa') {
        const th = HANDBOOK.tuHoa || { stems: [], rules: [], traps: [] };
        const cur = th.stems.find(s => s.can === state.tuHoaStem) || th.stems[0];
        const pdfBtnFor = (c) => {
          const url = HANDBOOK.selectedUrls[String(c.vol)];
          if (!url) return `<span class="text-[11px] px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08]">${esc(c.ref)}</span>`;
          return `<button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="ios-card-press inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#8C2D3D]/10 dark:bg-[#E07A8E]/15 text-[#8C2D3D] dark:text-[#F09BAD] hover:bg-[#8C2D3D]/20 transition-colors">
            ${SVG_UI.pdf} ${esc(c.ref)}
          </button>`;
        };
        content.innerHTML = `
          <div class="ios-card rounded-[24px] p-4 sm:p-5 space-y-4">
            <figure class="art-frame art-section-thumb rounded-[16px] shadow-sm">${artImgTag(ART_ASSETS.topics.tuHoa, 'Hệ thống Tứ Hóa: Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ')}</figure>
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#B3833E]">Tra cứu tương tác</span>
              <h3 class="font-editorial text-[19px] font-bold mt-0.5">Chọn Thiên Can (Giáp → Quý)</h3>
              <p class="text-[12.5px] text-[#5C534E] dark:text-[#BDB5B0] text-muted mt-1">${esc(th.intro)}</p>
            </div>
            <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
              ${th.stems.map(s => `
                <button type="button" data-tuhoa-can="${esc(s.can)}"
                  class="h-10 rounded-[14px] text-xs font-bold transition-colors ${s.can === cur.can ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#4E4641] dark:text-[#D5CECA] hover:bg-black/[0.09]'}">
                  ${esc(s.can)}
                </button>
              `).join('')}
            </div>

            ${cur ? `
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <div class="rounded-[16px] p-3 bg-emerald-500/10 border border-emerald-500/20">
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Hóa Lộc</div>
                  <div class="font-editorial text-[16px] font-bold mt-1">${esc(cur.loc)}</div>
                </div>
                <div class="rounded-[16px] p-3 bg-amber-500/10 border border-amber-500/20">
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Hóa Quyền</div>
                  <div class="font-editorial text-[16px] font-bold mt-1">${esc(cur.quyen)}</div>
                </div>
                <div class="rounded-[16px] p-3 bg-sky-500/10 border border-sky-500/20">
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">Hóa Khoa</div>
                  <div class="font-editorial text-[16px] font-bold mt-1">${esc(cur.khoa)}</div>
                </div>
                <div class="rounded-[16px] p-3 bg-rose-500/10 border border-rose-500/20">
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">Hóa Kỵ</div>
                  <div class="font-editorial text-[16px] font-bold mt-1">${esc(cur.ky)}</div>
                </div>
              </div>

              <div class="rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-2.5">
                <p class="text-[13.5px] leading-relaxed"><strong class="text-[#8C2D3D] dark:text-[#E07A8E]">Đặc trưng Can ${esc(cur.can)}:</strong> ${formatProseHTML(cur.summary)}</p>
                <p class="text-[12.5px] text-[#5C534E] dark:text-[#BDB5B0] text-muted leading-relaxed"><strong>Lưu ý nguồn / Dị biệt:</strong> ${formatProseHTML(cur.note)}</p>
                <div class="flex flex-wrap gap-1.5 pt-1">${cur.citations.map(pdfBtnFor).join('')}</div>
              </div>
            ` : ''}
          </div>

          <div class="space-y-3">
            <h3 class="font-editorial text-[18px] font-bold px-1">Tượng Pháp 4 Hóa, Lai Nhân Cung &amp; Tự Hóa Khâm Thiên</h3>
            ${th.rules.map(r => `
              <article class="ios-card rounded-[22px] p-4 sm:p-5 space-y-2">
                <h4 class="font-semibold text-[15px] text-[#8C2D3D] dark:text-[#E89AA9]">${esc(r.title)}</h4>
                <p class="text-[13.5px] leading-relaxed text-[#3A3430] dark:text-[#DDD6D1]">${formatProseHTML(r.body)}</p>
                <div class="pt-1">${pdfBtnFor({ vol: r.vol, ref: r.ref })}</div>
              </article>
            `).join('')}
          </div>

          ${th.schoolDivergence ? `
            <div class="ios-card rounded-[22px] p-4 sm:p-5 space-y-3 border-violet-600/20">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">Đối chiếu Dị bản Học thuật · Gói D</span>
                <h3 class="font-editorial text-[17px] font-bold mt-0.5">So sánh 4 Can Tứ Hóa có dị bản giữa các phái (Mậu · Canh · Nhâm · Quý)</h3>
              </div>
              <div class="overflow-x-auto no-scrollbar -mx-1 px-1" data-no-swipe="true">
                <table class="w-full min-w-[600px] text-left border-collapse text-[12px]">
                  <thead>
                    <tr class="border-b border-black/[0.08] dark:border-white/[0.1] text-[11px] uppercase tracking-wider text-muted">
                      <th class="py-2 pr-2 font-semibold">Can</th>
                      <th class="py-2 px-2 font-semibold text-[#8C2D3D] dark:text-[#E07A8E]">Khâm Thiên / 49 PDF</th>
                      <th class="py-2 px-2 font-semibold text-teal-700 dark:text-teal-300">Trung Châu (Vương Đình Chi)</th>
                      <th class="py-2 pl-2 font-semibold text-violet-700 dark:text-violet-300">Toàn Thư / Nam Phái VN</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                    ${th.schoolDivergence.map(d => `
                      <tr>
                        <td class="py-2 pr-2 font-bold">${esc(d.can)}</td>
                        <td class="py-2 px-2 font-medium">${esc(d.khamThien)}</td>
                        <td class="py-2 px-2">${esc(d.trungChau)}</td>
                        <td class="py-2 pl-2">${esc(d.vietNam)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <p class="text-[12px] text-[#5C534E] dark:text-[#BDB5B0]">Ghi chú: 6 Can còn lại (Giáp, Ất, Bính, Đinh, Kỷ, Tân) cơ bản đồng nhất giữa các phái; riêng Can Tân chỉ có 1 lỗi in lẻ ở Tập 16 tr. 139.</p>
            </div>
          ` : ''}

          <div class="ios-card rounded-[22px] p-4 sm:p-5 space-y-2.5 border-l-4 border-[#8C2D3D]">
            <h3 class="font-editorial text-[17px] font-bold text-[#8C2D3D] dark:text-[#E89AA9]">7 Bẫy Luận Đoán Tứ Hóa Cần Tránh</h3>
            <ol class="list-decimal pl-5 space-y-1.5 text-[13px] leading-relaxed text-[#3A3430] dark:text-[#DDD6D1]">
              ${th.traps.map(t => `<li>${esc(t)}</li>`).join('')}
            </ol>
          </div>
        `;
      } else if (state.starView === 'chart') {
        renderChart12View(content);
        return;
      } else if (state.starView === 'starter') {
        renderStarterView(content);
        return;
      } else if (state.starView === 'rings') {
        renderRingsView(content);
        return;
      } else if (state.starView === 'palaces') {
        const palList = HANDBOOK.palaces || [];
        const axesList = HANDBOOK.axes || [];
        const curAxis = axesList.find(a => a.id === state.activeAxis) || axesList[0];
        const pdfBtnFor = (c) => {
          const url = HANDBOOK.selectedUrls[String(c.vol)];
          if (!url) return `<span class="text-[11px] px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08]">${esc(c.ref)}</span>`;
          return `<button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="ios-card-press inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#8C2D3D]/10 dark:bg-[#E07A8E]/15 text-[#8C2D3D] dark:text-[#F09BAD] hover:bg-[#8C2D3D]/20 transition-colors">
            ${SVG_UI.pdf} ${esc(c.ref)}
          </button>`;
        };
        const zoneFilters = [
          { k: 'all', label: `Tất cả ${palList.length} cung` },
          { k: 'noi', label: 'Lục Nội (6 cung)' },
          { k: 'ngoai', label: 'Lục Ngoại (6 cung)' },
        ];
        const filteredPal = palList.filter(p => state.palaceZone === 'all' || p.zone === state.palaceZone);
        const pairBtns = curAxis ? curAxis.pair.map(pid => {
          const pi = palList.findIndex(x => x.id === pid);
          if (pi < 0) return '';
          return `<button type="button" data-open-type="palace" data-open-idx="${pi}"
            class="ios-card-press px-3 py-1.5 rounded-full text-[11.5px] font-semibold bg-white dark:bg-[#2A2029] border border-black/[0.08] dark:border-white/[0.12] hover:border-[#8C2D3D]/50 transition-colors">
            Mở ${esc(palList[pi].name.replace('Cung ', ''))} →
          </button>`;
        }).join('') : '';

        content.innerHTML = `
          <div class="ios-card rounded-[24px] p-4 sm:p-5 space-y-3.5">
            <figure class="art-frame art-section-thumb rounded-[16px] shadow-sm">${artImgTag(ART_ASSETS.topics.palaces, '12 Cung vị và 6 Trục đối xung')}</figure>
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#B3833E]">6 Trục đối xung trọng yếu</span>
              <h3 class="font-editorial text-[19px] font-bold mt-0.5">Tra Cứu Trục Đối Xung &amp; Tam Hợp</h3>
              <p class="text-[12.5px] text-[#5C534E] dark:text-[#BDB5B0] text-muted mt-1 leading-relaxed">${formatProseHTML(HANDBOOK.innerOuterRule || '')}</p>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
              ${axesList.map(a => `
                <button type="button" data-axis-id="${esc(a.id)}"
                  class="px-2.5 py-2 rounded-[14px] text-xs font-bold transition-colors text-center ${a.id === curAxis.id ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#4E4641] dark:text-[#D5CECA] hover:bg-black/[0.09]'}">
                  ${esc(a.name)}
                </button>
              `).join('')}
            </div>
            ${curAxis ? `
              <div class="rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h4 class="font-editorial text-[17px] font-bold text-[#8C2D3D] dark:text-[#E89AA9]">Trục ${esc(curAxis.name)}</h4>
                  <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#B3833E]/15 text-[#8A6126] dark:text-[#E2BC7D]">${esc(curAxis.polarity)}</span>
                </div>
                <p class="text-[13.5px] leading-relaxed"><strong>Cơ chế cốt lõi:</strong> ${formatProseHTML(curAxis.core)}</p>
                <p class="text-[13px] text-[#4E4641] dark:text-[#CEC7C2] leading-relaxed"><strong>Ứng dụng thực chiến:</strong> ${formatProseHTML(curAxis.practice)}</p>
                <div class="flex flex-wrap items-center gap-2 pt-1">${pairBtns}</div>
                <div class="flex flex-wrap gap-1.5 pt-1 border-t border-black/[0.05] dark:border-white/[0.06]">${curAxis.citations.map(pdfBtnFor).join('')}</div>
              </div>
            ` : ''}
          </div>

          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${zoneFilters.map(z => `
              <button type="button" data-pal-zone="${z.k}"
                class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${state.palaceZone === z.k ? 'bg-[#8C2D3D] text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
                ${esc(z.label)}
              </button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${filteredPal.map(p => {
              const origIdx = palList.findIndex(x => x.id === p.id);
              const isBm = !!state.bookmarks[p.id];
              const zCls = p.zone === 'noi'
                ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                : 'bg-sky-500/12 text-sky-700 dark:text-sky-300';
              const palArt = ART_ASSETS.palaces[p.id];
              return `
                <button type="button" data-open-type="palace" data-open-idx="${origIdx}"
                  class="ios-card ios-card-press perf-card rounded-[22px] p-4 text-left flex flex-col justify-between gap-2.5">
                  <div class="space-y-2">
                    ${palArt ? `<figure class="art-frame art-section-thumb rounded-[14px]">${artImgTag(palArt, p.name, '', false, true)}</figure>` : ''}
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${zCls}">#${p.num} · ${esc(p.zoneLabel)}</span>
                      <div class="flex items-center gap-1.5">
                        <span class="text-[10.5px] text-[#8E8681]">${esc(p.axis)}</span>
                        ${isBm ? `<span class="text-[#8C2D3D] dark:text-[#E07A8E]">${SVG_UI.bookmarkFill}</span>` : ''}
                      </div>
                    </div>
                    <h3 class="font-editorial text-[17.5px] font-bold leading-snug">${esc(p.name)}</h3>
                    <p class="text-[12.5px] text-[#5C534E] dark:text-[#BDB5B0] text-muted line-clamp-2 leading-relaxed">${esc(p.tagline)}</p>
                  </div>
                  <div class="pt-2 border-t border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between text-[11px] text-[#8E8681]">
                    <span>${p.citations.length} nhóm nguồn PDF</span>
                    <span class="font-semibold text-[#8C2D3D] dark:text-[#E07A8E]">Đọc chi tiết →</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else if (state.starView === 'cards') {
        if (filtered.length === 0) {
          content.innerHTML = `<div class="ios-card rounded-[22px] p-8 text-center text-sm text-[#6E6661] dark:text-[#A49B96]">Không có Chính tinh nào khớp bộ lọc hiện tại.</div>`;
        } else {
          content.innerHTML = `<div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">` + filtered.map(st => {
            const origIdx = HANDBOOK.stars.findIndex(x => x.id === st.id);
            const isRead = !!state.readCore[st.id];
            const isBm = !!state.bookmarks[st.id];
            const starArt = ART_ASSETS.stars[st.num];
            const { title: starTitle, subtitle: starSub } = splitStarHeader(st.header);
            return `
              <button type="button" data-open-type="star" data-open-idx="${origIdx}" data-el="${esc(st.primaryElement)}"
                class="star-poster-card perf-card group">
                ${starArt ? artImgTag(starArt, st.header, 'star-poster-img', false, true) : ''}
                <span class="star-poster-scrim" aria-hidden="true"></span>
                <span class="star-poster-frame-inset" aria-hidden="true"></span>
                <div class="star-poster-content">
                  <div class="flex items-start justify-between gap-1.5">
                    <div class="flex items-center gap-1.5">
                      <span class="element-seal ${elementSealClass(st.primaryElement)}">${esc(st.primaryElement)}</span>
                      <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-black/50 text-[#F3EAE2] backdrop-blur-sm border border-white/15">#${st.num}</span>
                    </div>
                    <div class="flex items-center gap-1">
                      ${isBm ? `<span class="w-6 h-6 rounded-full bg-black/45 backdrop-blur-sm flex items-center justify-center text-[#F5B0BE] border border-white/15">${SVG_UI.bookmarkFill}</span>` : ''}
                      ${isRead ? `<span class="w-6 h-6 rounded-full bg-emerald-900/75 backdrop-blur-sm flex items-center justify-center text-emerald-300 border border-emerald-400/30">${SVG_UI.checkCircle}</span>` : ''}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <h3 class="font-editorial text-[17px] sm:text-[19px] font-bold leading-tight text-[#FAF7F2] drop-shadow">${esc(starTitle)}</h3>
                    ${starSub ? `<p class="text-[10.5px] font-semibold text-[#E2BC7D] line-clamp-1">${esc(starSub)}</p>` : ''}
                    <p class="text-[11px] text-[#E6DFDA]/90 line-clamp-2 leading-snug pt-1 border-t border-white/15">${esc(st.likesDislikes)}</p>
                  </div>
                </div>
              </button>
            `;
          }).join('') + `</div>`;
        }
      } else if (state.starView === 'table') {
        content.innerHTML = `
          <div class="ios-card rounded-[24px] overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-[12.5px]">
                <thead>
                  <tr class="bg-black/[0.035] dark:bg-white/[0.06] border-b border-black/[0.06] dark:border-white/[0.08]">
                    <th class="py-3 px-3.5 font-semibold whitespace-nowrap">Chính tinh</th>
                    <th class="py-3 px-3.5 font-semibold">Ngũ hành &amp; Hóa khí</th>
                    <th class="py-3 px-3.5 font-semibold">Ưa / Kỵ cốt lõi</th>
                    <th class="py-3 px-3.5 font-semibold">Nghề nghiệp tiêu biểu</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                  ${filtered.map(st => {
                    const origIdx = HANDBOOK.stars.findIndex(x => x.id === st.id);
                    return `
                      <tr class="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] cursor-pointer" data-open-type="star" data-open-idx="${origIdx}">
                        <td class="py-3 px-3.5 font-semibold text-[#8C2D3D] dark:text-[#E89AA9] whitespace-nowrap align-top">${esc(st.name)}</td>
                        <td class="py-3 px-3.5 align-top min-w-[150px]">${esc(st.element)}</td>
                        <td class="py-3 px-3.5 align-top min-w-[200px]">${esc(st.likesDislikes)}</td>
                        <td class="py-3 px-3.5 align-top min-w-[180px] text-[#5C534E] dark:text-[#BDB5B0]">${esc(st.careers)}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else {
        content.innerHTML = `
          <div class="space-y-2.5">
            ${HANDBOOK.starCitations.map(c => {
              const origIdx = HANDBOOK.stars.findIndex(s => s.name === c.star);
              return `
                <div class="ios-card perf-card rounded-[20px] p-4 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <button type="button" data-open-type="star" data-open-idx="${origIdx}" class="font-editorial text-[16.5px] font-bold text-[#8C2D3D] dark:text-[#E89AA9] hover:underline">
                      ${esc(c.star)}
                    </button>
                    <div class="flex flex-wrap gap-1.5">
                      ${c.links.map(l => `
                        <button type="button"
                          data-pdf-url="${esc(l.url)}"
                          data-pdf-title="${esc(c.star + ' — ' + l.label)}"
                          data-pdf-hint="${esc(c.refText)}"
                          class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#8C2D3D]/12 dark:bg-[#E07A8E]/20 text-[#8C2D3D] dark:text-[#E07A8E] hover:bg-[#8C2D3D] hover:text-white transition-colors">
                          ${SVG_UI.pdf}
                          ${esc(l.shortLabel)}
                        </button>
                      `).join('')}
                    </div>
                  </div>
                  <p class="text-[13px] text-[#4E4641] dark:text-[#D5CEC9] leading-relaxed">${esc(c.refText)}</p>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    function getFilteredGlossary() {
      const all = HANDBOOK.glossary || [];
      const q = stripDiacritics((state.glossaryQuery || '').trim());
      return all.filter((g) => {
        if (state.glossaryCat === 'pairs' && !g.isPair) return false;
        if (state.glossaryCat !== 'all' && state.glossaryCat !== 'pairs' && g.category !== state.glossaryCat) return false;
        if (state.glossaryLetter !== 'all' && g.letter !== state.glossaryLetter) return false;
        if (state.glossaryOnlyUnmastered && state.masteredGlossary[g.id]) return false;
        if (q) {
          const hay = stripDiacritics(`${g.term} ${g.category} ${g.shortDef} ${g.detail} ${g.distinction || ''} ${g.example || ''}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => {
        const lc = String(a.letter || '').localeCompare(String(b.letter || ''), 'vi');
        return lc !== 0 ? lc : String(a.term || '').localeCompare(String(b.term || ''), 'vi');
      });
    }

    function renderGlossaryView() {
      const all = HANDBOOK.glossary || [];
      const masteredCount = all.filter(g => state.masteredGlossary[g.id]).length;
      const pct = all.length ? Math.round((masteredCount / all.length) * 100) : 0;
      const mLabel = document.getElementById('glossary-mastery-label');
      const mBar = document.getElementById('glossary-mastery-bar');
      if (mLabel) mLabel.textContent = `${masteredCount} / ${all.length} (${pct}%)`;
      if (mBar) mBar.style.width = `${pct}%`;

      const listBtn = document.getElementById('glossary-mode-list-btn');
      const flashBtn = document.getElementById('glossary-mode-flash-btn');
      if (listBtn && flashBtn) {
        const isFlash = state.glossaryMode === 'flashcard';
        listBtn.className = 'px-3 h-8 rounded-full text-xs font-semibold transition-colors ' +
          (!isFlash ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6661] dark:text-[#A49B96]');
        flashBtn.className = 'px-3 h-8 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ' +
          (isFlash ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6661] dark:text-[#A49B96]');
      }

      const cats = [
        { id: 'all', label: `Tất cả (${all.length})` },
        { id: 'pairs', label: `Cặp dễ nhầm (${all.filter(g => g.isPair).length})` },
        { id: 'Nền tảng', label: 'Nền tảng' },
        { id: 'Khâm Thiên', label: 'Khâm Thiên' },
        { id: 'Linh Khu', label: 'Linh Khu' },
        { id: 'Cung & Hạn', label: 'Cung & Hạn' },
        { id: 'Cách cục', label: 'Cách cục' },
        { id: 'Vận hạn', label: 'Vận hạn' },
      ];
      const catWrap = document.getElementById('glossary-cat-pills');
      if (catWrap) {
        catWrap.innerHTML = cats.map(c => {
          const active = state.glossaryCat === c.id;
          return `<button type="button" data-gl-cat="${esc(c.id)}"
            class="shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${active ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C544F] dark:text-[#C5BDB7] hover:bg-black/[0.08]'}">${esc(c.label)}</button>`;
        }).join('');
      }

      const letters = ['all', ...Array.from(new Set(all.map(g => g.letter))).sort((a, b) => a.localeCompare(b, 'vi'))];
      const letWrap = document.getElementById('glossary-letter-bar');
      if (letWrap) {
        letWrap.innerHTML = letters.map(l => {
          const active = state.glossaryLetter === l;
          return `<button type="button" data-gl-letter="${esc(l)}"
            class="shrink-0 min-w-[30px] h-7 px-2 rounded-[10px] text-[11.5px] font-bold transition-colors ${active ? 'bg-[#B3833E] text-white shadow-sm' : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#6E6661] dark:text-[#A49B96] hover:bg-black/[0.08]'}">${l === 'all' ? 'A–Z' : esc(l)}</button>`;
        }).join('');
      }

      const filtered = getFilteredGlossary();
      const listEl = document.getElementById('glossary-list-container');
      const flashEl = document.getElementById('glossary-flashcard-container');
      if (!listEl || !flashEl) return;

      if (state.glossaryMode === 'flashcard') {
        listEl.classList.add('hidden');
        flashEl.classList.remove('hidden');
        if (filtered.length === 0) {
          flashEl.innerHTML = `
            <div class="ios-card rounded-[24px] p-8 text-center space-y-3">
              <p class="text-sm font-semibold">Không còn mục nào phù hợp bộ lọc hiện tại.</p>
              <button type="button" data-gl-reset="1" class="px-4 py-2 rounded-full text-xs font-semibold bg-[#8C2D3D] text-white">Xem lại toàn bộ ${all.length} mục</button>
            </div>`;
          return;
        }
        if (state.glossaryFlashIdx >= filtered.length) state.glossaryFlashIdx = 0;
        if (state.glossaryFlashIdx < 0) state.glossaryFlashIdx = filtered.length - 1;
        const item = filtered[state.glossaryFlashIdx];
        const isMastered = !!state.masteredGlossary[item.id];
        resetCiteCounter();
        flashEl.innerHTML = `
          <div class="ios-card rounded-[24px] p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold text-[#6E6661] dark:text-[#A49B96]">Thẻ ${state.glossaryFlashIdx + 1} / ${filtered.length}</span>
              <div class="flex items-center gap-2">
                <label class="inline-flex items-center gap-1.5 text-[11.5px] font-medium cursor-pointer select-none">
                  <input type="checkbox" id="gl-only-unmastered" ${state.glossaryOnlyUnmastered ? 'checked' : ''} class="w-3.5 h-3.5 accent-[#8C2D3D]" />
                  <span>Chỉ ôn mục chưa thuộc</span>
                </label>
                <button type="button" data-gl-shuffle="1" class="px-2.5 h-7 rounded-full text-[11px] font-semibold bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1] inline-flex items-center gap-1">
                  <i data-lucide="shuffle" class="w-3 h-3"></i>Trộn thẻ
                </button>
              </div>
            </div>

            <div class="fc-scene">
              <div data-gl-flip="1" role="button" tabindex="0" aria-pressed="${state.glossaryFlashFlipped ? 'true' : 'false'}"
                aria-label="Lật thẻ thuật ngữ"
                class="fc-card-inner cursor-pointer select-none ${state.glossaryFlashFlipped ? 'is-flipped' : ''}">
                <div class="fc-face fc-face-front filigree-frame p-6 sm:p-8 border bg-gradient-to-br from-[#8C2D3D]/[0.08] via-[#FAF7F2] to-[#B3833E]/[0.10] dark:from-[#8C2D3D]/20 dark:via-[#1E1924] dark:to-[#B3833E]/15 warm-surface border-[#B3833E]/30 shadow-sm">
                  <span class="filigree-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                  <div class="relative z-10 flex items-center justify-between gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${item.isPair ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : 'bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E]'}">${item.isPair ? 'Cặp dễ nhầm' : esc(item.category)}</span>
                    <span class="text-[11px] font-medium text-[#6E6661] dark:text-[#A49B96]">Chạm để lật 3D ↻</span>
                  </div>
                  <div class="relative z-10 py-10 text-center space-y-2.5">
                    <h3 class="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight">${esc(item.term)}</h3>
                    <p class="text-xs text-[#6E6661] dark:text-[#A49B96] max-w-md mx-auto">${item.isPair ? 'Bạn hãy tự phân biệt 2 khái niệm này trước khi chạm lật thẻ.' : 'Bạn hãy tự nêu định nghĩa và ứng dụng trước khi chạm lật thẻ.'}</p>
                  </div>
                  <div class="relative z-10 flex items-center justify-between text-[11px] text-[#6E6661] dark:text-[#A49B96] pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                    <span>Nguồn: ${item.sourceType === '49 PDF' ? '49 Tuyển tập PDF Drive' : 'Tài liệu học phái uy tín'}</span>
                    <span class="${isMastered ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : ''}">${isMastered ? '✓ Đã thuộc' : 'Chưa thuộc'}</span>
                  </div>
                </div>

                <div class="fc-face fc-face-back p-6 sm:p-8 border bg-[#FAF7F2] dark:bg-[#1E1924] warm-surface border-[#B3833E]/40 shadow-sm">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${item.isPair ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : 'bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E]'}">${item.isPair ? 'Cặp dễ nhầm' : esc(item.category)}</span>
                    <span class="text-[11px] font-medium text-[#8A6126] dark:text-[#E2BC7D]">Mặt sau · Chạm để lật lại ↺</span>
                  </div>
                  <div class="py-4 space-y-3 article-prose text-left">
                    <h3 class="font-editorial text-[19px] font-bold tracking-tight">${esc(item.term)}</h3>
                    <p class="text-[14px] font-medium leading-relaxed">${formatProseHTML(item.shortDef)}</p>
                    <p class="text-[13.5px] leading-relaxed text-[#4E4641] dark:text-[#D1CAC5]">${formatProseHTML(item.detail)}</p>
                    ${item.distinction ? `<div class="rounded-[14px] p-3 bg-amber-500/[0.08] border border-amber-500/20 text-[13px] leading-relaxed"><strong>Phân biệt nhanh:</strong> ${formatProseHTML(item.distinction)}</div>` : ''}
                    ${item.example ? `<div class="rounded-[14px] p-3 bg-emerald-500/[0.07] border border-emerald-500/20 text-[13px] leading-relaxed"><strong>Ví dụ thực chiến:</strong> ${formatProseHTML(item.example)}</div>` : ''}
                  </div>
                  <div class="flex items-center justify-between text-[11px] text-[#6E6661] dark:text-[#A49B96] pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                    <span>Nguồn: ${item.sourceType === '49 PDF' ? '49 Tuyển tập PDF Drive' : 'Tài liệu học phái uy tín'}</span>
                    <span class="${isMastered ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : ''}">${isMastered ? '✓ Đã thuộc' : 'Chưa thuộc'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div class="flex items-center gap-2">
                <button type="button" data-gl-nav="-1" class="px-3.5 h-10 rounded-[14px] text-xs font-semibold bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.09]">← Thẻ trước</button>
                <button type="button" data-gl-nav="1" class="px-3.5 h-10 rounded-[14px] text-xs font-semibold bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.09]">Thẻ sau →</button>
              </div>
              <button type="button" data-gl-master="${esc(item.id)}"
                class="px-4 h-10 rounded-[14px] text-xs font-semibold transition-colors ${isMastered ? 'bg-emerald-600 text-white' : 'bg-[#8C2D3D] text-white'}">
                ${isMastered ? '✓ Đã thuộc (Bấm để bỏ)' : 'Đánh dấu đã thuộc ✓'}
              </button>
            </div>
          </div>
        `;
        refreshIcons();
        return;
      }

      listEl.classList.remove('hidden');
      flashEl.classList.add('hidden');
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="ios-card rounded-[20px] p-8 text-center text-sm text-[#6E6661] dark:text-[#A49B96]">Không tìm thấy thuật ngữ phù hợp.</div>`;
        return;
      }

      const qRaw = (state.glossaryQuery || '').trim();
      listEl.innerHTML = `
        <div class="flex items-center justify-between px-1 text-[11.5px] text-[#6E6661] dark:text-[#A49B96]">
          <span>Hiển thị <strong>${filtered.length}</strong> / ${all.length} thuật ngữ</span>
          <label class="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input type="checkbox" id="gl-only-unmastered" ${state.glossaryOnlyUnmastered ? 'checked' : ''} class="w-3.5 h-3.5 accent-[#8C2D3D]" />
            <span>Chỉ hiện mục chưa thuộc</span>
          </label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${filtered.map(item => {
            const origIdx = all.findIndex(x => x.id === item.id);
            const isMastered = !!state.masteredGlossary[item.id];
            const titleHtml = qRaw ? highlightMatch(item.term, qRaw) : esc(item.term);
            const defHtml = qRaw ? highlightMatch(item.shortDef, qRaw) : esc(item.shortDef);
            return `
              <div class="cv-auto ios-card rounded-[20px] p-4 flex flex-col justify-between gap-2.5 hover:border-[#8C2D3D]/35 transition-colors">
                <button type="button" data-open-type="glossary" data-open-idx="${origIdx}" class="text-left space-y-1.5 w-full">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="w-6 h-6 rounded-[8px] text-[11px] font-bold flex items-center justify-center ${item.isPair ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : 'bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E]'}">${esc(item.letter)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${item.isPair ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#6E6661] dark:text-[#A49B96]'}">${item.isPair ? 'Cặp dễ nhầm' : esc(item.category)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${item.sourceType === '49 PDF' ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' : 'bg-sky-500/12 text-sky-700 dark:text-sky-300'}">${esc(item.sourceType)}</span>
                    </div>
                    ${isMastered ? '<span class="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">✓ Thuộc</span>' : ''}
                  </div>
                  <h3 class="font-semibold text-[15px] leading-snug pt-0.5">${titleHtml}</h3>
                  <p class="text-[12.5px] text-[#6E6661] dark:text-[#A49B96] text-muted leading-relaxed line-clamp-2">${defHtml}</p>
                </button>
                <div class="flex items-center justify-between pt-2 border-t border-black/[0.05] dark:border-white/[0.07]">
                  <button type="button" data-open-type="glossary" data-open-idx="${origIdx}" class="text-[11.5px] font-semibold text-[#8C2D3D] dark:text-[#E07A8E] hover:underline">Đọc chi tiết &amp; nguồn →</button>
                  <button type="button" data-gl-master="${esc(item.id)}" class="px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${isMastered ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#6E6661] dark:text-[#A49B96]'}">${isMastered ? '✓ Đã thuộc' : 'Đánh dấu thuộc'}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      refreshIcons();
    }

    
    
    // Lục Thập Hoa Giáp (30 cặp Nạp Âm chuẩn cổ điển, thứ tự 0..29 theo chu kỳ 60 Can Chi)
    const NAP_AM_30 = [
      ['Hải Trung Kim', 'Kim'], ['Lư Trung Hỏa', 'Hỏa'], ['Đại Lâm Mộc', 'Mộc'], ['Lộ Bàng Thổ', 'Thổ'], ['Kiếm Phong Kim', 'Kim'],
      ['Sơn Đầu Hỏa', 'Hỏa'], ['Giản Hạ Thủy', 'Thủy'], ['Thành Đầu Thổ', 'Thổ'], ['Bạch Lạp Kim', 'Kim'], ['Dương Liễu Mộc', 'Mộc'],
      ['Tuyền Trung Thủy', 'Thủy'], ['Ốc Thượng Thổ', 'Thổ'], ['Tích Lịch Hỏa', 'Hỏa'], ['Tùng Bách Mộc', 'Mộc'], ['Trường Lưu Thủy', 'Thủy'],
      ['Sa Trung Kim', 'Kim'], ['Sơn Hạ Hỏa', 'Hỏa'], ['Bình Địa Mộc', 'Mộc'], ['Bích Thượng Thổ', 'Thổ'], ['Kim Bạch Kim', 'Kim'],
      ['Phúc Đăng Hỏa', 'Hỏa'], ['Thiên Hà Thủy', 'Thủy'], ['Đại Trạch Thổ', 'Thổ'], ['Thoa Xuyến Kim', 'Kim'], ['Tang Đố Mộc', 'Mộc'],
      ['Đại Khê Thủy', 'Thủy'], ['Sa Trung Thổ', 'Thổ'], ['Thiên Thượng Hỏa', 'Hỏa'], ['Thạch Lựu Mộc', 'Mộc'], ['Đại Hải Thủy', 'Thủy']
    ];
    const CUC_BY_EL = {
      'Thủy': { num: 2, name: 'Thủy Nhị Cục', el: 'Thủy' },
      'Mộc':  { num: 3, name: 'Mộc Tam Cục',  el: 'Mộc'  },
      'Kim':  { num: 4, name: 'Kim Tứ Cục',   el: 'Kim'  },
      'Thổ':  { num: 5, name: 'Thổ Ngũ Cục',  el: 'Thổ'  },
      'Hỏa':  { num: 6, name: 'Hỏa Lục Cục',  el: 'Hỏa'  }
    };
    const KHOI_VIET_MAP = [
      [1, 7],  // Giáp: Sửu, Mùi
      [0, 8],  // Ất: Tý, Thân
      [11, 9], // Bính: Hợi, Dậu
      [11, 9], // Đinh: Hợi, Dậu
      [1, 7],  // Mậu: Sửu, Mùi
      [0, 8],  // Kỷ: Tý, Thân
      [1, 7],  // Canh: Sửu, Mùi (Nam Phái VN; dị bản một số nhánh Toàn Thư/Trung Châu: Ngọ, Dần [6, 2])
      [6, 2],  // Tân: Ngọ, Dần
      [3, 5],  // Nhâm: Mão, Tỵ
      [3, 5]   // Quý: Mão, Tỵ
    ];

    function getNapAm(stemIdx, branchIdx) {
      // Only valid pairs have same parity (stemIdx % 2 === branchIdx % 2).
      // Find index k in 0..59 where k % 10 === stemIdx and k % 12 === branchIdx
      let k = -1;
      for (let i = 0; i < 60; i++) {
        if (i % 10 === stemIdx && i % 12 === branchIdx) { k = i; break; }
      }
      if (k < 0) return { name: '—', el: 'Thổ' };
      const pair = NAP_AM_30[Math.floor(k / 2)];
      return { name: pair[0], el: pair[1] };
    }

    function getCucMenhRelation(cucEl, menhEl) {
      const sinh = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' };
      const khac = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
      if (cucEl === menhEl) return { label: 'Cục – Mệnh Tỷ Hòa', cls: 'text-teal-700 dark:text-teal-300', desc: 'Bản mệnh và môi trường đồng khí, dễ hòa nhập.' };
      if (sinh[cucEl] === menhEl) return { label: 'Cục sinh Mệnh (Tốt)', cls: 'text-emerald-700 dark:text-emerald-300', desc: 'Hoàn cảnh và thời thế nâng đỡ bản mệnh.' };
      if (sinh[menhEl] === cucEl) return { label: 'Mệnh sinh Cục', cls: 'text-sky-700 dark:text-sky-300', desc: 'Chủ động cống hiến, bỏ công sức tạo dựng.' };
      if (khac[cucEl] === menhEl) return { label: 'Cục khắc Mệnh', cls: 'text-rose-700 dark:text-rose-300', desc: 'Môi trường tạo áp lực, cần rèn bản lĩnh thích nghi.' };
      return { label: 'Mệnh khắc Cục', cls: 'text-amber-700 dark:text-amber-300', desc: 'Xu hướng tự lực cải tạo hoàn cảnh.' };
    }

    function anTuViBranch(cucNum, day) {
      const d = Math.min(30, Math.max(1, Number(day) || 1));
      const rem = d % cucNum;
      if (rem === 0) {
        const q = d / cucNum;
        return (2 + q - 1) % 12;
      }
      const r = cucNum - rem;
      const q = (d + r) / cucNum;
      const base = (2 + q - 1) % 12;
      return (r % 2 === 0) ? (base + r) % 12 : (base - r + 12) % 12;
    }

    function build14StarsMap(tvIdx) {
      const tpIdx = (4 - tvIdx + 12) % 12;
      const map = Array.from({ length: 12 }, () => []);
      const place = (idx, name) => map[(idx + 12) % 12].push(name);
      // Chòm Tử Vi (đi nghịch)
      place(tvIdx, 'Tử Vi');
      place(tvIdx - 1, 'Thiên Cơ');
      place(tvIdx - 3, 'Thái Dương');
      place(tvIdx - 4, 'Vũ Khúc');
      place(tvIdx - 5, 'Thiên Đồng');
      place(tvIdx - 8, 'Liêm Trinh');
      // Chòm Thiên Phủ (đi thuận)
      place(tpIdx, 'Thiên Phủ');
      place(tpIdx + 1, 'Thái Âm');
      place(tpIdx + 2, 'Tham Lang');
      place(tpIdx + 3, 'Cự Môn');
      place(tpIdx + 4, 'Thiên Tướng');
      place(tpIdx + 5, 'Thiên Lương');
      place(tpIdx + 6, 'Thất Sát');
      place(tpIdx + 10, 'Phá Quân');
      return { tvIdx, tpIdx, map };
    }

    // Bảng Tứ Hóa 10 Thiên Can theo 3 chuẩn học phái uy tín
    const TU_HOA_SCHOOLS = {
      khamthien: {
        label: 'Khâm Thiên / 49 PDF',
        ref: 'Khâm Thiên Môn · Tập 16, 28, 36, 37',
        stems: [
          { can: 'Giáp', loc: 'Liêm Trinh', quyen: 'Phá Quân', khoa: 'Vũ Khúc', ky: 'Thái Dương' },
          { can: 'Ất',   loc: 'Thiên Cơ',   quyen: 'Thiên Lương', khoa: 'Tử Vi', ky: 'Thái Âm' },
          { can: 'Bính', loc: 'Thiên Đồng', quyen: 'Thiên Cơ', khoa: 'Văn Xương', ky: 'Liêm Trinh' },
          { can: 'Đinh', loc: 'Thái Âm',    quyen: 'Thiên Đồng', khoa: 'Thiên Cơ', ky: 'Cự Môn' },
          { can: 'Mậu',  loc: 'Tham Lang',  quyen: 'Thái Âm', khoa: 'Hữu Bật', ky: 'Thiên Cơ' },
          { can: 'Kỷ',   loc: 'Vũ Khúc',    quyen: 'Tham Lang', khoa: 'Thiên Lương', ky: 'Văn Khúc' },
          { can: 'Canh', loc: 'Thái Dương', quyen: 'Vũ Khúc', khoa: 'Thái Âm', ky: 'Thiên Đồng' },
          { can: 'Tân',  loc: 'Cự Môn',     quyen: 'Thái Dương', khoa: 'Văn Khúc', ky: 'Văn Xương' },
          { can: 'Nhâm', loc: 'Thiên Lương', quyen: 'Tử Vi', khoa: 'Tả Phù', ky: 'Vũ Khúc' },
          { can: 'Quý',  loc: 'Phá Quân',   quyen: 'Cự Môn', khoa: 'Thái Âm', ky: 'Tham Lang' }
        ]
      },
      trungchau: {
        label: 'Trung Châu (Vương Đình Chi)',
        ref: 'Vương Đình Chi · Tử Vi Đẩu Số Giảng Nghĩa',
        stems: [
          { can: 'Giáp', loc: 'Liêm Trinh', quyen: 'Phá Quân', khoa: 'Vũ Khúc', ky: 'Thái Dương' },
          { can: 'Ất',   loc: 'Thiên Cơ',   quyen: 'Thiên Lương', khoa: 'Tử Vi', ky: 'Thái Âm' },
          { can: 'Bính', loc: 'Thiên Đồng', quyen: 'Thiên Cơ', khoa: 'Văn Xương', ky: 'Liêm Trinh' },
          { can: 'Đinh', loc: 'Thái Âm',    quyen: 'Thiên Đồng', khoa: 'Thiên Cơ', ky: 'Cự Môn' },
          { can: 'Mậu',  loc: 'Tham Lang',  quyen: 'Thái Âm', khoa: 'Thái Dương', ky: 'Thiên Cơ' },
          { can: 'Kỷ',   loc: 'Vũ Khúc',    quyen: 'Tham Lang', khoa: 'Thiên Lương', ky: 'Văn Khúc' },
          { can: 'Canh', loc: 'Thái Dương', quyen: 'Vũ Khúc', khoa: 'Thiên Phủ', ky: 'Thiên Đồng' },
          { can: 'Tân',  loc: 'Cự Môn',     quyen: 'Thái Dương', khoa: 'Văn Khúc', ky: 'Văn Xương' },
          { can: 'Nhâm', loc: 'Thiên Lương', quyen: 'Tử Vi', khoa: 'Thiên Phủ', ky: 'Vũ Khúc' },
          { can: 'Quý',  loc: 'Phá Quân',   quyen: 'Cự Môn', khoa: 'Thái Âm', ky: 'Tham Lang' }
        ]
      },
      toanthu: {
        label: 'Toàn Thư cổ (Canh Đồng–Âm)',
        ref: 'Tử Vi Đẩu Số Toàn Thư (bản Canh Đồng Khoa · Âm Kỵ)',
        stems: [
          { can: 'Giáp', loc: 'Liêm Trinh', quyen: 'Phá Quân', khoa: 'Vũ Khúc', ky: 'Thái Dương' },
          { can: 'Ất',   loc: 'Thiên Cơ',   quyen: 'Thiên Lương', khoa: 'Tử Vi', ky: 'Thái Âm' },
          { can: 'Bính', loc: 'Thiên Đồng', quyen: 'Thiên Cơ', khoa: 'Văn Xương', ky: 'Liêm Trinh' },
          { can: 'Đinh', loc: 'Thái Âm',    quyen: 'Thiên Đồng', khoa: 'Thiên Cơ', ky: 'Cự Môn' },
          { can: 'Mậu',  loc: 'Tham Lang',  quyen: 'Thái Âm', khoa: 'Hữu Bật', ky: 'Thiên Cơ' },
          { can: 'Kỷ',   loc: 'Vũ Khúc',    quyen: 'Tham Lang', khoa: 'Thiên Lương', ky: 'Văn Khúc' },
          { can: 'Canh', loc: 'Thái Dương', quyen: 'Vũ Khúc', khoa: 'Thiên Đồng', ky: 'Thái Âm' },
          { can: 'Tân',  loc: 'Cự Môn',     quyen: 'Thái Dương', khoa: 'Văn Khúc', ky: 'Văn Xương' },
          { can: 'Nhâm', loc: 'Thiên Lương', quyen: 'Tử Vi', khoa: 'Tả Phù', ky: 'Vũ Khúc' },
          { can: 'Quý',  loc: 'Phá Quân',   quyen: 'Cự Môn', khoa: 'Thái Âm', ky: 'Tham Lang' }
        ]
      }
    };

    function anKhongKiep(hourIdx) {
      return {
        kiep: (11 + hourIdx) % 12,
        khong: (11 - hourIdx + 12) % 12
      };
    }

    function anHoaLinh(branchIdx, hourIdx, isClockwise, auxSchool) {
      // Khởi điểm giờ Tý theo Tam hợp Địa Chi năm sinh (Toàn Thư & Tân Biên)
      let hoaStart = 2, linhStart = 10; // Thân-Tý-Thìn (8,0,4)
      if (branchIdx === 2 || branchIdx === 6 || branchIdx === 10) {
        hoaStart = 1; linhStart = 3; // Dần-Ngọ-Tuất: Hỏa Sửu, Linh Mão
      } else if (branchIdx === 5 || branchIdx === 9 || branchIdx === 1) {
        hoaStart = 3; linhStart = 10; // Tỵ-Dậu-Sửu: Hỏa Mão, Linh Tuất
      } else if (branchIdx === 11 || branchIdx === 3 || branchIdx === 7) {
        hoaStart = 9; linhStart = 10; // Hợi-Mão-Mùi: Hỏa Dậu, Linh Tuất
      }
      if (auxSchool === 'toanthu') {
        // Chuẩn Toàn Thư / Trung Châu: cả Hỏa Tinh & Linh Tinh luôn đếm THUẬN
        return {
          hoa: (hoaStart + hourIdx) % 12,
          linh: (linhStart + hourIdx) % 12
        };
      }
      // Chuẩn Nam Phái VN (Thái Thứ Lang - Tân Biên): Dương Nam/Âm Nữ Hỏa thuận Linh nghịch; Âm Nam/Dương Nữ ngược lại
      return {
        hoa: isClockwise ? (hoaStart + hourIdx) % 12 : (hoaStart - hourIdx + 12) % 12,
        linh: isClockwise ? (linhStart - hourIdx + 12) % 12 : (linhStart + hourIdx) % 12
      };
    }

    function anTuanTriet(stemIdx, branchIdx) {
      const trietPairs = [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]];
      const triet = trietPairs[stemIdx % 5];
      const t1 = (branchIdx - stemIdx - 2 + 24) % 12;
      const t2 = (t1 + 1) % 12;
      return { tuan: [t1, t2], triet };
    }

    function getKhoiViet(stemIdx, auxSchool) {
      if (stemIdx === 6 && auxSchool === 'toanthu') return [6, 2]; // Dị bản Canh: Ngọ, Dần
      return KHOI_VIET_MAP[stemIdx] || [1, 7];
    }

    function buildTuHoaByBranch(majorMap, auxMap, tuHoaObj) {
      const byBranch = Array.from({ length: 12 }, () => []);
      if (!tuHoaObj) return byBranch;
      const pairs = [
        { star: tuHoaObj.loc, tag: 'Hóa Lộc', short: 'Lộc', cls: 'text-emerald-700 dark:text-emerald-300' },
        { star: tuHoaObj.quyen, tag: 'Hóa Quyền', short: 'Quyền', cls: 'text-amber-700 dark:text-amber-300' },
        { star: tuHoaObj.khoa, tag: 'Hóa Khoa', short: 'Khoa', cls: 'text-sky-700 dark:text-sky-300' },
        { star: tuHoaObj.ky, tag: 'Hóa Kỵ', short: 'Kỵ', cls: 'text-rose-700 dark:text-rose-300' }
      ];
      for (const p of pairs) {
        const cleanStar = String(p.star || '').replace('*', '').trim();
        for (let b = 0; b < 12; b++) {
          if ((majorMap[b] && majorMap[b].includes(cleanStar)) || (auxMap[b] && auxMap[b].includes(cleanStar))) {
            byBranch[b].push({ star: cleanStar, tag: p.tag, short: p.short, cls: p.cls });
            break;
          }
        }
      }
      return byBranch;
    }

    function buildAuxStarsMap(stemIdx, branchIdx, month, hourIdx, isClockwise = true, auxSchool = 'namphai') {
      const map = Array.from({ length: 12 }, () => []);
      const add = (idx, name) => map[(idx + 12) % 12].push(name);
      const loc = LOC_TON_BRANCH[stemIdx];
      add(loc, 'Lộc Tồn');
      add(loc + 1, 'Kình Dương');
      add(loc - 1, 'Đà La');
      add(branchIdx, 'Thái Tuế');
      add(4 + (month - 1), 'Tả Phù');
      add(10 - (month - 1), 'Hữu Bật');
      add(10 - hourIdx, 'Văn Xương');
      add(4 + hourIdx, 'Văn Khúc');
      const kv = getKhoiViet(stemIdx, auxSchool);
      add(kv[0], 'Thiên Khôi');
      add(kv[1], 'Thiên Việt');
      const hl = anHoaLinh(branchIdx, hourIdx, isClockwise, auxSchool);
      add(hl.hoa, 'Hỏa Tinh');
      add(hl.linh, 'Linh Tinh');
      const kk = anKhongKiep(hourIdx);
      add(kk.khong, 'Địa Không');
      add(kk.kiep, 'Địa Kiếp');
      const tt = anTuanTriet(stemIdx, branchIdx);
      add(tt.tuan[0], 'Tuần');
      add(tt.tuan[1], 'Tuần');
      add(tt.triet[0], 'Triệt');
      add(tt.triet[1], 'Triệt');
      return map;
    }

    const LAB_STEMS = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
    const LAB_BRANCHES = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
    const LAB_HOURS = [
      'Tý (23h–01h)', 'Sửu (01h–03h)', 'Dần (03h–05h)', 'Mão (05h–07h)',
      'Thìn (07h–09h)', 'Tỵ (09h–11h)', 'Ngọ (11h–13h)', 'Mùi (13h–15h)',
      'Thân (15h–17h)', 'Dậu (17h–19h)', 'Tuất (19h–21h)', 'Hợi (21h–23h)'
    ];
    // Lộc Tồn theo 10 Thiên Can (Tử Vi Đẩu Số Toàn Thư)
    const LOC_TON_BRANCH = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    const THAN_PALACE_MAP = {
      0: { name: 'Thân cư Mệnh', desc: 'Tự chủ cao, tính cách nhất quán từ tiền vận đến hậu vận, tự lực gánh vác.' },
      2: { name: 'Thân cư Phúc Đức', desc: 'Hậu vận trọng đời sống tinh thần, gia tộc, phúc phần và sự an yên nội tâm.' },
      4: { name: 'Thân cư Quan Lộc', desc: 'Hậu vận gắn chặt với sự nghiệp, công danh, trách nhiệm và vị thế xã hội.' },
      6: { name: 'Thân cư Thiên Di', desc: 'Hậu vận hay dịch chuyển, lập nghiệp phương xa hoặc sống nhờ giao tế bên ngoài.' },
      8: { name: 'Thân cư Tài Bạch', desc: 'Hậu vận đặt trọng tâm vào quản lý tài chính, kinh doanh và tích lũy vật chất.' },
      10: { name: 'Thân cư Phu Thê', desc: 'Hậu vận chịu ảnh hưởng mạnh từ hôn nhân, người bạn đời và đời sống gia đình.' }
    };


    const PALACE_NAMES_CW = ['Mệnh','Phụ Mẫu','Phúc Đức','Điền Trạch','Quan Lộc','Nô Bộc','Thiên Di','Tật Ách','Tài Bạch','Tử Tức','Phu Thê','Huynh Đệ'];

    function getLuuThienMa(branchIdx) {
      if ([2, 6, 10].includes(branchIdx)) return 8;  // Dần-Ngọ-Tuất -> Thân
      if ([8, 0, 4].includes(branchIdx)) return 2;   // Thân-Tý-Thìn -> Dần
      if ([5, 9, 1].includes(branchIdx)) return 11;  // Tỵ-Dậu-Sửu -> Hợi
      return 5;                                       // Hợi-Mão-Mùi -> Tỵ
    }

    function getTieuHanBranch(birthBranchIdx, gender, age) {
      let start = 4; // Dần-Ngọ-Tuất -> Thìn
      if ([8, 0, 4].includes(birthBranchIdx)) start = 10;     // Thân-Tý-Thìn -> Tuất
      else if ([5, 9, 1].includes(birthBranchIdx)) start = 7; // Tỵ-Dậu-Sửu -> Mùi
      else if ([11, 3, 7].includes(birthBranchIdx)) start = 1;// Hợi-Mão-Mùi -> Sửu
      const a = Math.max(1, Number(age) || 1);
      return gender === 'nam' ? (start + (a - 1)) % 12 : (start - (a - 1) + 1200) % 12;
    }

    function computeDynamicTiming(cfg) {
      const sIdx = Number(cfg.sIdx) || 0;
      const bIdx = Number(cfg.bIdx) || 0;
      const gender = cfg.gender === 'nu' ? 'nu' : 'nam';
      const month = Math.min(12, Math.max(1, Number(cfg.month) || 1));
      const day = Math.min(30, Math.max(1, Number(cfg.day) || 15));
      const hIdx = Number(cfg.hIdx) || 0;
      const targetYear = Number(cfg.targetYear) || 2026;
      const age = Math.min(99, Math.max(1, Number(cfg.age) || 32));
      const tuHoaSchoolKey = TU_HOA_SCHOOLS[cfg.tuHoaSchoolKey] ? cfg.tuHoaSchoolKey : 'khamthien';
      const auxSchoolKey = cfg.auxSchoolKey === 'toanthu' ? 'toanthu' : 'namphai';
      const tuHoaSchoolObj = TU_HOA_SCHOOLS[tuHoaSchoolKey];

      const isYangStem = (sIdx % 2 === 0);
      const isClockwise = (isYangStem && gender === 'nam') || (!isYangStem && gender === 'nu');
      const menhIdx = (2 + (month - 1) - hIdx + 12) % 12;
      const danStemIdx = ((sIdx % 5) * 2 + 2) % 10;
      const menhStemIdx = (danStemIdx + ((menhIdx - 2 + 12) % 12)) % 10;
      const menhNapAm = getNapAm(menhStemIdx, menhIdx);
      const cucObj = CUC_BY_EL[menhNapAm.el] || CUC_BY_EL['Thổ'];
      const cucNum = cucObj.num;

      const tvIdx = anTuViBranch(cucNum, day);
      const stars14 = build14StarsMap(tvIdx);
      const auxMap = buildAuxStarsMap(sIdx, bIdx, month, hIdx, isClockwise, auxSchoolKey);

      const decades = [];
      for (let k = 0; k < 10; k++) {
        const startAge = cucNum + k * 10;
        const endAge = startAge + 9;
        const brIdx = isClockwise ? (menhIdx + k) % 12 : (menhIdx - k + 12) % 12;
        const stemIdx = (danStemIdx + ((brIdx - 2 + 12) % 12)) % 10;
        const palName = PALACE_NAMES_CW[(brIdx - menhIdx + 12) % 12];
        decades.push({ k, startAge, endAge, brIdx, stemIdx, canChi: LAB_STEMS[stemIdx] + ' ' + LAB_BRANCHES[brIdx], palName });
      }
      const isDongHan = age < cucNum;
      const activeDecade = decades.find(d => age >= d.startAge && age <= d.endAge) || decades[0];

      const lnStemIdx = ((targetYear - 4) % 10 + 10) % 10;
      const lnBranchIdx = ((targetYear - 4) % 12 + 12) % 12;
      const lnPalName = PALACE_NAMES_CW[(lnBranchIdx - menhIdx + 12) % 12];
      const tieuHanBr = getTieuHanBranch(bIdx, gender, age);
      const tieuHanPalName = PALACE_NAMES_CW[(tieuHanBr - menhIdx + 12) % 12];

      const natalRow = tuHoaSchoolObj.stems[sIdx];
      const dhRow = tuHoaSchoolObj.stems[activeDecade.stemIdx];
      const lnRow = tuHoaSchoolObj.stems[lnStemIdx];

      const natalHoaByBr = buildTuHoaByBranch(stars14.map, auxMap, natalRow);
      const dhHoaByBr = buildTuHoaByBranch(stars14.map, auxMap, dhRow);
      const lnHoaByBr = buildTuHoaByBranch(stars14.map, auxMap, lnRow);

      const luuLoc = LOC_TON_BRANCH[lnStemIdx];
      const luuKinh = (luuLoc + 1) % 12;
      const luuDa = (luuLoc + 11) % 12;
      const luuMa = getLuuThienMa(lnBranchIdx);
      const luuKV = getKhoiViet(lnStemIdx, auxSchoolKey);

      const overlaps = [];
      for (let br = 0; br < 12; br++) {
        const kyLayers = [];
        const locLayers = [];
        if ((natalHoaByBr[br] || []).some(h => h.tag === 'Hóa Kỵ')) kyLayers.push('Nguyên cục (' + natalRow.ky + ')');
        if (!isDongHan && (dhHoaByBr[br] || []).some(h => h.tag === 'Hóa Kỵ')) kyLayers.push('Đại Hạn (' + dhRow.ky + ')');
        if ((lnHoaByBr[br] || []).some(h => h.tag === 'Hóa Kỵ')) kyLayers.push('Lưu Niên (' + lnRow.ky + ')');

        if ((natalHoaByBr[br] || []).some(h => h.tag === 'Hóa Lộc')) locLayers.push('Nguyên cục (' + natalRow.loc + ')');
        if (!isDongHan && (dhHoaByBr[br] || []).some(h => h.tag === 'Hóa Lộc')) locLayers.push('Đại Hạn (' + dhRow.loc + ')');
        if ((lnHoaByBr[br] || []).some(h => h.tag === 'Hóa Lộc')) locLayers.push('Lưu Niên (' + lnRow.loc + ')');

        const palName = PALACE_NAMES_CW[(br - menhIdx + 12) % 12];
        if (kyLayers.length >= 2) {
          overlaps.push({ kind: 'ky', count: kyLayers.length, br, branchName: LAB_BRANCHES[br], palName, layers: kyLayers });
        }
        if (locLayers.length >= 2) {
          overlaps.push({ kind: 'loc', count: locLayers.length, br, branchName: LAB_BRANCHES[br], palName, layers: locLayers });
        }
      }

      return {
        cucObj, isClockwise, menhIdx, decades, activeDecade, isDongHan,
        targetYear, age, lnStemIdx, lnBranchIdx, lnCanChi: LAB_STEMS[lnStemIdx] + ' ' + LAB_BRANCHES[lnBranchIdx], lnPalName,
        tieuHanBr, tieuHanPalName,
        tuHoaSchoolObj, natalRow, dhRow, lnRow,
        luuLoc, luuKinh, luuDa, luuMa, luuKV,
        overlaps
      };
    }

    function renderLabView() {
      const wrap = document.getElementById('practice-view-lab');
      const lab = HANDBOOK.practiceLab;
      if (!wrap || !lab) return;
      resetCiteCounter();

      const sub = state.labSub || 'calc';
      const subTabs = [
        { id: 'calc', label: 'Máy tra Khởi lá số' },
        { id: 'timing', label: 'Vận hạn Động (ĐH·LN)' },
        { id: 'compare', label: 'So sánh 2 Lá số' },
        { id: 'cases', label: 'Mổ xẻ 7 Ca mẫu' },
        { id: 'quiz', label: 'Trắc nghiệm (26 câu)' }
      ];

      let bodyHtml = '';

      if (sub === 'calc') {
        const sIdx = Number(state.labStemIdx) || 0;
        let bIdx = Number(state.labBranchIdx) || 0;
        // Ensure valid Can-Chi parity (Dương Can goes with Dương Chi, Âm Can with Âm Chi)
        if ((bIdx % 2) !== (sIdx % 2)) {
          bIdx = (bIdx + 1) % 12;
          state.labBranchIdx = bIdx;
        }
        const gender = state.labGender === 'nu' ? 'nu' : 'nam';
        const month = Math.min(12, Math.max(1, Number(state.labMonth) || 1));
        const day = Math.min(30, Math.max(1, Number(state.labDay) || 15));
        const hIdx = Number(state.labHourIdx) || 0;

        const isYangStem = (sIdx % 2 === 0);
        const yyLabel = (isYangStem ? 'Dương ' : 'Âm ') + (gender === 'nam' ? 'Nam' : 'Nữ');
        const isClockwise = (isYangStem && gender === 'nam') || (!isYangStem && gender === 'nu');

        const menhIdx = (2 + (month - 1) - hIdx + 12) % 12;
        const thanIdx = (2 + (month - 1) + hIdx) % 12;
        const thanOff = (thanIdx - menhIdx + 12) % 12;
        const thanInfo = THAN_PALACE_MAP[thanOff] || THAN_PALACE_MAP[0];

        const danStemIdx = ((sIdx % 5) * 2 + 2) % 10;
        const menhStemIdx = (danStemIdx + ((menhIdx - 2 + 12) % 12)) % 10;

        const banMenhNapAm = getNapAm(sIdx, bIdx);
        const menhNapAm = getNapAm(menhStemIdx, menhIdx);
        const cucObj = CUC_BY_EL[menhNapAm.el] || CUC_BY_EL['Thổ'];
        const cucMenhRel = getCucMenhRelation(cucObj.el, banMenhNapAm.el);

        const tuHoaSchoolKey = TU_HOA_SCHOOLS[state.labTuHoaSchool] ? state.labTuHoaSchool : 'khamthien';
        const auxSchoolKey = state.labAuxSchool === 'toanthu' ? 'toanthu' : 'namphai';
        const tuHoaSchoolObj = TU_HOA_SCHOOLS[tuHoaSchoolKey];

        const tvIdx = anTuViBranch(cucObj.num, day);
        const stars14 = build14StarsMap(tvIdx);
        const auxMap = buildAuxStarsMap(sIdx, bIdx, month, hIdx, isClockwise, auxSchoolKey);
        const menhStars = stars14.map[menhIdx];
        const diStars = stars14.map[(menhIdx + 6) % 12];

        const locTonIdx = LOC_TON_BRANCH[sIdx];
        const hlPos = anHoaLinh(bIdx, hIdx, isClockwise, auxSchoolKey);
        const kkPos = anKhongKiep(hIdx);
        const ttPos = anTuanTriet(sIdx, bIdx);
        const kvPos = getKhoiViet(sIdx, auxSchoolKey);
        const stemName = LAB_STEMS[sIdx];
        const tuHoaSchoolRow = tuHoaSchoolObj.stems[sIdx];
        const tuHoaHandbookRow = ((HANDBOOK.tuHoa && HANDBOOK.tuHoa.stems) || []).find(t => t.can === stemName);
        const tuHoaByBr = buildTuHoaByBranch(stars14.map, auxMap, tuHoaSchoolRow);
        const validBranches = LAB_BRANCHES.map((b, i) => ({ b, i })).filter(x => (x.i % 2) === (sIdx % 2));

        const savedCharts = Array.isArray(state.savedCharts) ? state.savedCharts : [];
        const savedChartsHtml = `
          <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-[#B3833E]/25 space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div class="flex items-center gap-1.5">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E89AA9]">Lá số cá nhân đã lưu (${savedCharts.length}/30)</span>
              </div>
              <span class="text-[11px] text-muted">Lưu nhiều hồ sơ để chuyển đổi nhanh · Đồng bộ qua JSON</span>
            </div>
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="lab-save-name" type="text" maxlength="48" placeholder="Đặt tên lá số (VD: Bản thân, Bố, Mẹ, Ca mẫu...)" class="flex-1 h-9 px-3 rounded-[11px] bg-white dark:bg-[#231D20] border border-black/[0.08] dark:border-white/[0.12] text-[12.5px] outline-none focus:ring-2 focus:ring-[#8C2D3D]/35" />
              <button type="button" data-lab-save-chart="1" class="shrink-0 h-9 px-3.5 rounded-[11px] bg-[#8C2D3D] text-white text-[12px] font-semibold hover:bg-[#742230] transition-colors inline-flex items-center justify-center gap-1.5">
                <i data-lucide="bookmark-plus" class="w-3.5 h-3.5"></i>
                Lưu lá số hiện tại
              </button>
            </div>
            ${savedCharts.length > 0 ? `
              <div class="flex flex-wrap gap-2 pt-0.5">
                ${savedCharts.map(sc => {
                  const isActive = sc.labStemIdx === sIdx && sc.labBranchIdx === bIdx && sc.labGender === gender && sc.labMonth === month && sc.labDay === day && sc.labHourIdx === hIdx && (sc.labTuHoaSchool || 'khamthien') === tuHoaSchoolKey && (sc.labAuxSchool || 'namphai') === auxSchoolKey;
                  const metaTxt = `${LAB_STEMS[sc.labStemIdx] || ''} ${LAB_BRANCHES[sc.labBranchIdx] || ''} · ${sc.labGender === 'nu' ? 'Nữ' : 'Nam'} · T${sc.labMonth} N${sc.labDay} giờ ${LAB_BRANCHES[sc.labHourIdx] || ''}`;
                  return `
                    <div class="inline-flex items-center rounded-[12px] border text-[12px] overflow-hidden transition-colors ${isActive ? 'bg-[#8C2D3D]/12 border-[#8C2D3D]/45 text-[#8C2D3D] dark:text-[#F0A4B3]' : 'bg-white dark:bg-[#231D20] border-black/[0.08] dark:border-white/[0.1]'}">
                      <button type="button" data-lab-load-chart="${esc(sc.id)}" class="px-2.5 py-1.5 text-left hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors">
                        <span class="font-semibold block leading-tight">${esc(sc.name)}</span>
                        <span class="text-[10.5px] text-muted block leading-tight mt-0.5">${esc(metaTxt)}</span>
                      </button>
                      <button type="button" data-lab-del-chart="${esc(sc.id)}" aria-label="Xóa lá số ${esc(sc.name)}" title="Xóa lá số này" class="px-2 py-2 text-muted hover:text-red-600 dark:hover:text-red-400 border-l border-black/[0.06] dark:border-white/[0.08] transition-colors">✕</button>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `<p class="text-[11.5px] text-muted">Chưa có lá số nào được lưu. Chọn thông số ngày giờ sinh bên dưới rồi bấm <strong>Lưu lá số hiện tại</strong>.</p>`}
          </div>
        `;

        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div>
              <h3 class="font-display text-[17px] font-bold">Máy lập Khởi lá số hoàn chỉnh (60 Nạp Âm · 5 Cục · 14 Chính tinh)</h3>
              <p class="text-[12px] text-muted mt-0.5">Chuẩn hóa theo Tử Vi Đẩu Số Toàn Thư · Tự động an 14 Chính tinh &amp; Phụ tinh cốt lõi lên Bàn đồ 12 Cung</p>
            </div>
            ${savedChartsHtml}

            <div class="rounded-[16px] p-3.5 bg-indigo-500/[0.06] dark:bg-indigo-500/[0.1] border border-indigo-500/20 space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-200">Đổi nhanh Dương lịch → Âm lịch (Chuẩn thiên văn VN · GMT+7)</span>
                <span class="text-[11px] text-muted">Hỗ trợ 1900–2100 · Tự tính Tuổi mụ</span>
              </div>
              <div class="flex flex-col sm:flex-row gap-2">
                <input id="lab-solar-date-input" type="date" min="1900-01-31" max="2099-12-31" value="${esc(state.labSolarDate || '')}" class="flex-1 h-9 px-3 rounded-[11px] bg-white dark:bg-[#231D20] border border-black/[0.08] dark:border-white/[0.12] text-[12.5px] font-medium outline-none focus:ring-2 focus:ring-indigo-500/35" />
                <button type="button" data-lab-convert-solar="1" class="shrink-0 h-9 px-3.5 rounded-[11px] bg-indigo-600 text-white text-[12px] font-semibold hover:bg-indigo-700 transition-colors inline-flex items-center justify-center gap-1.5">
                  <i data-lucide="calendar-sync" class="w-3.5 h-3.5"></i>
                  Quy đổi &amp; Điền lá số
                </button>
              </div>
              ${state.labSolarLunarInfo ? `<p class="text-[11.5px] font-medium text-indigo-900 dark:text-indigo-200">${esc(state.labSolarLunarInfo)}</p>` : ''}
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Can năm sinh</span>
                <select id="lab-stem-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-medium">
                  ${LAB_STEMS.map((s, i) => `<option value="${i}" ${i === sIdx ? 'selected' : ''}>${s} (${i % 2 === 0 ? '+' : '−'})</option>`).join('')}
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Chi năm (hợp Can)</span>
                <select id="lab-branch-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-medium">
                  ${validBranches.map(x => `<option value="${x.i}" ${x.i === bIdx ? 'selected' : ''}>${x.b}</option>`).join('')}
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Giới tính</span>
                <select id="lab-gender-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-medium">
                  <option value="nam" ${gender === 'nam' ? 'selected' : ''}>Nam</option>
                  <option value="nu" ${gender === 'nu' ? 'selected' : ''}>Nữ</option>
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Tháng Âm lịch</span>
                <select id="lab-month-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-medium">
                  ${Array.from({ length: 12 }, (_, i) => i + 1).map(m => `<option value="${m}" ${m === month ? 'selected' : ''}>Tháng ${m}</option>`).join('')}
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Ngày Âm lịch</span>
                <select id="lab-day-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-medium">
                  ${Array.from({ length: 30 }, (_, i) => i + 1).map(d => `<option value="${d}" ${d === day ? 'selected' : ''}>Ngày ${d}</option>`).join('')}
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Giờ sinh</span>
                <select id="lab-hour-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-medium">
                  ${LAB_HOURS.map((h, i) => `<option value="${i}" ${i === hIdx ? 'selected' : ''}>${h}</option>`).join('')}
                </select>
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Chuẩn bảng Tứ Hóa (đối chiếu 3 phái)</span>
                <select id="lab-tuhoa-school-sel" class="w-full h-9 px-2.5 rounded-[11px] bg-amber-500/10 border border-amber-600/20 text-[12.5px] font-medium">
                  <option value="khamthien" ${tuHoaSchoolKey === 'khamthien' ? 'selected' : ''}>Khâm Thiên / 49 PDF (Mậu Bật · Canh Âm–Đồng · Nhâm Phù)</option>
                  <option value="trungchau" ${tuHoaSchoolKey === 'trungchau' ? 'selected' : ''}>Trung Châu — Vương Đình Chi (Mậu Dương · Canh Âm–Đồng · Nhâm Phủ)</option>
                  <option value="toanthu" ${tuHoaSchoolKey === 'toanthu' ? 'selected' : ''}>Toàn Thư cổ (Canh Đồng Khoa · Thái Âm Kỵ)</option>
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Chuẩn an Hỏa–Linh &amp; Khôi–Việt (Can Canh)</span>
                <select id="lab-aux-school-sel" class="w-full h-9 px-2.5 rounded-[11px] bg-teal-500/10 border border-teal-600/20 text-[12.5px] font-medium">
                  <option value="namphai" ${auxSchoolKey === 'namphai' ? 'selected' : ''}>Nam Phái VN — Thái Thứ Lang (Hỏa/Linh thuận–nghịch · Canh Sửu/Mùi)</option>
                  <option value="toanthu" ${auxSchoolKey === 'toanthu' ? 'selected' : ''}>Toàn Thư / Trung Châu (Hỏa/Linh đều thuận · Canh Ngọ/Dần)</option>
                </select>
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
              <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-muted">Bản Mệnh (60 Nạp Âm)</p>
                <p class="text-[15.5px] font-bold text-[#8C2D3D] dark:text-[#E07A8E] mt-0.5">${esc(banMenhNapAm.name)}</p>
                <p class="text-[11.5px] text-[#4A433E] dark:text-[#D1C9C3] mt-1">${esc(yyLabel)} · ${esc(stemName)} ${esc(LAB_BRANCHES[bIdx])} · Đại hạn <strong>${isClockwise ? 'Thuận' : 'Nghịch'}</strong></p>
              </div>

              <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-muted">5 Cục &amp; Cục–Mệnh</p>
                <p class="text-[15.5px] font-bold text-amber-700 dark:text-amber-300 mt-0.5">${esc(cucObj.name)} (từ ${cucObj.num}t)</p>
                <p class="text-[11.5px] mt-1"><strong class="${cucMenhRel.cls}">${esc(cucMenhRel.label)}</strong> · ${esc(cucMenhRel.desc)}</p>
              </div>

              <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-muted">Cung Mệnh &amp; Chính tinh</p>
                <p class="text-[15.5px] font-bold text-teal-700 dark:text-teal-300 mt-0.5">Mệnh ${esc(LAB_STEMS[menhStemIdx])} ${esc(LAB_BRANCHES[menhIdx])}</p>
                <p class="text-[11.5px] text-[#4A433E] dark:text-[#D1C9C3] mt-1">${menhStars.length ? 'Chính tinh: <strong>' + esc(menhStars.join(' – ')) + '</strong>' : '<strong>Vô Chính Diệu</strong> (mượn Thiên Di: ' + esc(diStars.join(' – ') || '—') + ')'}</p>
              </div>

              <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-muted">Cung Thân &amp; Trục Tử–Phủ</p>
                <p class="text-[15.5px] font-bold text-indigo-700 dark:text-indigo-300 mt-0.5">${esc(thanInfo.name)} (${esc(LAB_BRANCHES[thanIdx])})</p>
                <p class="text-[11.5px] text-[#4A433E] dark:text-[#D1C9C3] mt-1">Tử Vi tại <strong>${esc(LAB_BRANCHES[tvIdx])}</strong> · Thiên Phủ tại <strong>${esc(LAB_BRANCHES[stars14.tpIdx])}</strong></p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="rounded-[15px] p-3.5 bg-amber-500/8 border border-amber-600/20 space-y-1.5">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Tứ Hóa Năm Sinh (Can ${esc(stemName)})</p>
                  <span class="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-900 dark:text-amber-200">${esc(tuHoaSchoolObj.label)}</span>
                </div>
                ${tuHoaSchoolRow ? `
                  <div class="grid grid-cols-2 gap-1.5 text-[12.5px]">
                    <span><strong class="text-emerald-700 dark:text-emerald-300">Hóa Lộc:</strong> ${esc(tuHoaSchoolRow.loc)}</span>
                    <span><strong class="text-amber-700 dark:text-amber-300">Hóa Quyền:</strong> ${esc(tuHoaSchoolRow.quyen)}</span>
                    <span><strong class="text-sky-700 dark:text-sky-300">Hóa Khoa:</strong> ${esc(tuHoaSchoolRow.khoa)}</span>
                    <span><strong class="text-rose-700 dark:text-rose-300">Hóa Kỵ:</strong> ${esc(tuHoaSchoolRow.ky)}</span>
                  </div>
                  <p class="text-[11.5px] text-muted">Nguồn chuẩn: ${esc(tuHoaSchoolObj.ref)}</p>
                  ${tuHoaHandbookRow ? `<p class="text-[12px] text-[#5C534E] dark:text-[#BDB5B0] pt-0.5">${formatWithCitations(tuHoaHandbookRow.summary)}</p>` : ''}
                ` : ''}
              </div>

              <div class="rounded-[15px] p-3.5 bg-teal-500/8 border border-teal-600/20 space-y-1.5">
                <p class="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">Lục Cát · Lục Sát · Tuần–Triệt &amp; Đổ lên Bàn đồ 12 Cung</p>
                <p class="text-[12px]"><strong>Lộc Tồn:</strong> ${esc(LAB_BRANCHES[locTonIdx])} · <strong>Thái Tuế:</strong> ${esc(LAB_BRANCHES[bIdx])} · <strong>Tuần:</strong> ${esc(LAB_BRANCHES[ttPos.tuan[0]])}–${esc(LAB_BRANCHES[ttPos.tuan[1]])} · <strong>Triệt:</strong> ${esc(LAB_BRANCHES[ttPos.triet[0]])}–${esc(LAB_BRANCHES[ttPos.triet[1]])}</p>
                <p class="text-[12px]"><strong>Lục Cát:</strong> Tả/Hữu (${esc(LAB_BRANCHES[(4 + month - 1) % 12])}/${esc(LAB_BRANCHES[(10 - month + 1 + 12) % 12])}) · Xương/Khúc (${esc(LAB_BRANCHES[(10 - hIdx + 12) % 12])}/${esc(LAB_BRANCHES[(4 + hIdx) % 12])}) · Khôi/Việt (${esc(LAB_BRANCHES[kvPos[0]])}/${esc(LAB_BRANCHES[kvPos[1]])})</p>
                <p class="text-[12px]"><strong>Lục Sát:</strong> Kình/Đà (${esc(LAB_BRANCHES[(locTonIdx + 1) % 12])}/${esc(LAB_BRANCHES[(locTonIdx + 11) % 12])}) · Hỏa/Linh (${esc(LAB_BRANCHES[hlPos.hoa])}/${esc(LAB_BRANCHES[hlPos.linh])}) · Không/Kiếp (${esc(LAB_BRANCHES[kkPos.khong])}/${esc(LAB_BRANCHES[kkPos.kiep])})</p>
                <div class="pt-1 flex flex-wrap gap-2">
                  <button type="button" data-lab-push-chart="1" class="px-3.5 h-9 rounded-[11px] bg-[#0F766E] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-sm">
                    <i data-lucide="grid-2x2" class="w-3.5 h-3.5"></i> Đổ trọn bộ Chính tinh · Lục Cát/Sát · Tuần–Triệt · Tứ Hóa lên Bàn đồ
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (sub === 'timing') {
        const sIdx = Number(state.labStemIdx) || 0;
        let bIdx = Number(state.labBranchIdx) || 0;
        if ((bIdx % 2) !== (sIdx % 2)) bIdx = (bIdx + 1) % 12;
        const gender = state.labGender === 'nu' ? 'nu' : 'nam';
        const month = Math.min(12, Math.max(1, Number(state.labMonth) || 1));
        const day = Math.min(30, Math.max(1, Number(state.labDay) || 15));
        const hIdx = Number(state.labHourIdx) || 0;
        const targetYear = Number(state.labTargetYear) || 2026;
        const age = Math.min(99, Math.max(1, Number(state.labAge) || 32));
        const tuHoaSchoolKey = TU_HOA_SCHOOLS[state.labTuHoaSchool] ? state.labTuHoaSchool : 'khamthien';
        const auxSchoolKey = state.labAuxSchool === 'toanthu' ? 'toanthu' : 'namphai';

        const tm = computeDynamicTiming({ sIdx, bIdx, gender, month, day, hIdx, tuHoaSchoolKey, auxSchoolKey, targetYear, age });
        const years = [];
        for (let y = 2020; y <= 2035; y++) years.push(y);

        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div class="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Vận hạn Động · Giai đoạn 4</span>
                <h3 class="font-display text-[17px] font-bold mt-0.5">Đại Hạn · Lưu Niên Thái Tuế · Tứ Lưu Tinh &amp; Trùng Điệp Ứng Kỳ</h3>
                <p class="text-[12px] text-muted">Đang tính theo thông số lá số tại tab Khởi lá số: <strong>${esc(LAB_STEMS[sIdx])} ${esc(LAB_BRANCHES[bIdx])}</strong> (${gender === 'nam' ? 'Nam' : 'Nữ'}, ${esc(tm.cucObj.name)}, ${tm.isClockwise ? 'Đại hạn Thuận' : 'Đại hạn Nghịch'}) · Phái Tứ Hóa: <strong>${esc(tm.tuHoaSchoolObj.label)}</strong></p>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap shrink-0">
                <button type="button" data-lab-push-timing="1" class="text-[11.5px] font-semibold px-3 h-8 rounded-full bg-[#0F766E] text-white hover:bg-[#0D625C] transition-colors">Đổ Vận hạn lên Bàn đồ →</button>
                <button type="button" data-lab-sub="calc" class="text-[11.5px] font-semibold px-3 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08]">Đổi lá số gốc</button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Năm xem hạn (Lưu Niên)</span>
                <select id="lab-target-year-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-teal-500/10 border border-teal-600/25 text-[13px] font-bold text-teal-800 dark:text-teal-200">
                  ${years.map(y => {
                    const ys = LAB_STEMS[((y - 4) % 10 + 10) % 10];
                    const yb = LAB_BRANCHES[((y - 4) % 12 + 12) % 12];
                    return `<option value="${y}" ${y === targetYear ? 'selected' : ''}>${y} (${ys} ${yb})</option>`;
                  }).join('')}
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Tuổi mụ Âm lịch (${age} tuổi)</span>
                <input id="lab-age-input" type="number" min="1" max="99" value="${age}" class="w-full h-10 px-3 rounded-[12px] bg-black/[0.04] dark:bg-white/[0.08] text-[13px] font-bold" />
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-semibold text-muted">Bảng Tứ Hóa áp dụng</span>
                <select id="lab-tuhoa-school-sel" class="w-full h-10 px-2.5 rounded-[12px] bg-amber-500/10 border border-amber-600/20 text-[12.5px] font-semibold">
                  ${Object.entries(TU_HOA_SCHOOLS).map(([k, v]) => `<option value="${k}" ${k === tuHoaSchoolKey ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
                </select>
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="rounded-[15px] p-3.5 bg-[#8C2D3D]/8 border border-[#8C2D3D]/20 space-y-1">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">${tm.isDongHan ? `Đồng Hạn (trước ĐH 1 · tham chiếu ${tm.activeDecade.startAge}–${tm.activeDecade.endAge}t)` : `Đại Hạn hiện hành (${tm.activeDecade.startAge}–${tm.activeDecade.endAge} tuổi)`}</p>
                <p class="text-[15px] font-bold">Cung ${esc(tm.activeDecade.palName)} · ${esc(tm.activeDecade.canChi)}</p>
                <p class="text-[12px] text-[#4A433E] dark:text-[#D1C9C3]"><strong>ĐH Tứ Hóa:</strong> Lộc ${esc(tm.dhRow.loc)} · Quyền ${esc(tm.dhRow.quyen)} · Khoa ${esc(tm.dhRow.khoa)} · Kỵ ${esc(tm.dhRow.ky)}</p>
              </div>
              <div class="rounded-[15px] p-3.5 bg-teal-500/8 border border-teal-600/20 space-y-1">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">Lưu Niên Thái Tuế (${tm.targetYear})</p>
                <p class="text-[15px] font-bold">Cung ${esc(tm.lnPalName)} · ${esc(tm.lnCanChi)}</p>
                <p class="text-[12px] text-[#4A433E] dark:text-[#D1C9C3]"><strong>LN Tứ Hóa:</strong> Lộc ${esc(tm.lnRow.loc)} · Quyền ${esc(tm.lnRow.quyen)} · Khoa ${esc(tm.lnRow.khoa)} · Kỵ ${esc(tm.lnRow.ky)}</p>
              </div>
              <div class="rounded-[15px] p-3.5 bg-violet-500/8 border border-violet-600/20 space-y-1">
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">Tứ Lưu Tinh &amp; Tiểu Hạn đối chiếu</p>
                <p class="text-[12px] leading-relaxed"><strong>Lưu Lộc:</strong> ${esc(LAB_BRANCHES[tm.luuLoc])} · <strong>Lưu Kình:</strong> ${esc(LAB_BRANCHES[tm.luuKinh])} · <strong>Lưu Đà:</strong> ${esc(LAB_BRANCHES[tm.luuDa])} · <strong>Lưu Mã:</strong> ${esc(LAB_BRANCHES[tm.luuMa])}</p>
                <p class="text-[12px] leading-relaxed"><strong>Lưu Khôi–Việt:</strong> ${esc(LAB_BRANCHES[tm.luuKV[0]])} / ${esc(LAB_BRANCHES[tm.luuKV[1]])}</p>
                <p class="text-[11.5px] text-muted">Tiểu Hạn (Nam Phái VN): <strong>${esc(LAB_BRANCHES[tm.tieuHanBr])}</strong> (${esc(tm.tieuHanPalName)})</p>
              </div>
            </div>

            <div class="rounded-[15px] p-3.5 ${tm.overlaps.length ? 'bg-amber-500/8 border border-amber-600/25' : 'bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.08]'} space-y-2">
              <p class="text-[12px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Phát hiện Trùng Điệp Ứng Kỳ (Nguyên cục × Đại Hạn × Lưu Niên)</p>
              ${tm.overlaps.length ? `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${tm.overlaps.map(ov => `
                    <div class="rounded-[12px] p-2.5 border ${ov.kind === 'ky' ? 'bg-rose-500/10 border-rose-600/25' : 'bg-emerald-500/10 border-emerald-600/25'} text-[12px]">
                      <p class="font-bold ${ov.kind === 'ky' ? 'text-rose-800 dark:text-rose-200' : 'text-emerald-800 dark:text-emerald-200'}">
                        ${ov.kind === 'ky' ? (ov.count === 3 ? '⚠ TAM KỴ TRÙNG PHÙNG' : '⚠ SONG KỴ TRÙNG PHÙNG') : (ov.count === 3 ? '★ TAM LỘC TRÙNG PHÙNG' : '★ SONG LỘC TRÙNG PHÙNG')} · Cung ${esc(ov.palName)} (${esc(ov.branchName)})
                      </p>
                      <p class="text-[11.5px] text-[#4A433E] dark:text-[#D1C9C3] mt-0.5">${esc(ov.layers.join(' + '))}</p>
                    </div>
                  `).join('')}
                </div>
              ` : `<p class="text-[12.5px] text-muted">Năm ${tm.targetYear} (${esc(tm.lnCanChi)}) không có cung nào bị Song Kỵ hoặc Song Lộc trùng điệp trực tiếp trên cùng một cung vị.</p>`}
            </div>

            <div class="space-y-1.5">
              <p class="text-[12px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">Lộ trình 10 Đại Hạn (Ngũ Hổ Độn Can cung · ${tm.isClockwise ? 'Thuận' : 'Nghịch'})</p>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                ${tm.decades.map(d => {
                  const isAct = !tm.isDongHan && d.k === tm.activeDecade.k;
                  return `
                    <div class="rounded-[12px] p-2.5 border text-[11.5px] ${isAct ? 'bg-[#8C2D3D]/12 border-[#8C2D3D]/40 ring-1 ring-[#8C2D3D]/30' : 'bg-[#FAF7F2] dark:bg-white/[0.04] border-black/[0.06] dark:border-white/[0.08]'}">
                      <p class="font-bold ${isAct ? 'text-[#8C2D3D] dark:text-[#E07A8E]' : ''}">${d.startAge}–${d.endAge} tuổi</p>
                      <p class="font-semibold">${esc(d.palName)} (${esc(d.canChi)})</p>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (sub === 'compare') {
        const currentObj = {
          id: '__current__',
          name: `Lá số đang mở (${LAB_STEMS[Number(state.labStemIdx) || 0]} ${LAB_BRANCHES[Number(state.labBranchIdx) || 0]})`,
          labStemIdx: state.labStemIdx, labBranchIdx: state.labBranchIdx, labGender: state.labGender,
          labMonth: state.labMonth, labDay: state.labDay, labHourIdx: state.labHourIdx,
          labTuHoaSchool: state.labTuHoaSchool, labAuxSchool: state.labAuxSchool
        };
        const sampleObj = {
          id: '__sample__',
          name: 'Mẫu đối chiếu (Ất Sửu · Nữ · T8 N15 giờ Ngọ)',
          labStemIdx: 1, labBranchIdx: 1, labGender: 'nu', labMonth: 8, labDay: 15, labHourIdx: 6,
          labTuHoaSchool: state.labTuHoaSchool, labAuxSchool: state.labAuxSchool
        };
        const pool = [currentObj, ...(Array.isArray(state.savedCharts) ? state.savedCharts : []), sampleObj];
        const srcA = pool.find(x => x.id === state.labCompareA) || pool[0];
        const srcB = pool.find(x => x.id === state.labCompareB) || (pool.length > 1 ? pool[1] : pool[0]);
        const pA = computeChartProfileForCompare(srcA);
        const pB = computeChartProfileForCompare(srcB);
        const elRel = analyzeElementPair(pA.napAm.el, pB.napAm.el);
        const menhRel = analyzeBranchPair(pA.menhIdx, pB.menhIdx);
        const yearRel = analyzeBranchPair(pA.bIdx, pB.bIdx);

        // Cross Tu Hoa: where does A's Hoa Loc / Hoa Ky fall on B's chart (and vice versa)?
        const locAonB = pB.findStarBranch(pA.tuHoaRow.loc);
        const kyAonB = pB.findStarBranch(pA.tuHoaRow.ky);
        const locBonA = pA.findStarBranch(pB.tuHoaRow.loc);
        const kyBonA = pA.findStarBranch(pB.tuHoaRow.ky);
        const palOf = (br, menhI) => br >= 0 ? `${PALACE_NAMES_CW[(br - menhI + 12) % 12]} (${LAB_BRANCHES[br]})` : '—';

        const fmtMenh = (p) => p.menhStars.length
          ? p.menhStars.map(s => { const b = getStarBrightness(s, p.menhIdx); return b ? `${s} (${b})` : s; }).join(' – ')
          : `Vô Chính Diệu (mượn ${p.diStars.join(' – ') || '—'})`;

        bodyHtml = `
          <div class="ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div>
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Phòng đối chiếu Song Mệnh · Giai đoạn 4</span>
              <h3 class="font-display text-[17px] font-bold mt-0.5">So sánh 2 Lá số (Ngũ Hành · Cung Mệnh · Tứ Hóa Năm Sinh chéo)</h3>
              <p class="text-[12px] text-muted">Chọn 2 hồ sơ từ danh sách Lá số cá nhân đã lưu để đối chiếu độ tương hợp và giao thoa Hóa Lộc / Hóa Kỵ.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label class="block space-y-1">
                <span class="text-[11px] font-bold text-[#8C2D3D] dark:text-[#E89AA9]">Lá số A</span>
                <select id="lab-compare-a" class="w-full h-10 px-2.5 rounded-[12px] bg-[#8C2D3D]/8 border border-[#8C2D3D]/25 text-[12.5px] font-semibold">
                  ${pool.map(x => `<option value="${esc(x.id)}" ${x.id === srcA.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}
                </select>
              </label>
              <label class="block space-y-1">
                <span class="text-[11px] font-bold text-teal-800 dark:text-teal-300">Lá số B</span>
                <select id="lab-compare-b" class="w-full h-10 px-2.5 rounded-[12px] bg-teal-500/10 border border-teal-600/25 text-[12.5px] font-semibold">
                  ${pool.map(x => `<option value="${esc(x.id)}" ${x.id === srcB.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}
                </select>
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-[#8C2D3D]/25 space-y-1 text-[12.5px]">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E89AA9]">A · ${esc(pA.canChi)} (${esc(pA.genderLabel)})</p>
                <p><strong>Bản Mệnh:</strong> ${esc(pA.napAm.name)} (${esc(pA.napAm.el)})</p>
                <p><strong>Cục:</strong> ${esc(pA.cucObj.name)} · Đại hạn ${pA.isCW ? 'Thuận' : 'Nghịch'}</p>
                <p><strong>Mệnh tại ${esc(LAB_BRANCHES[pA.menhIdx])}:</strong> ${esc(fmtMenh(pA))}</p>
                <p class="text-[11.5px] text-muted">Tứ Hóa A: Lộc ${esc(pA.tuHoaRow.loc)} · Kỵ ${esc(pA.tuHoaRow.ky)}</p>
              </div>
              <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-teal-600/25 space-y-1 text-[12.5px]">
                <p class="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">B · ${esc(pB.canChi)} (${esc(pB.genderLabel)})</p>
                <p><strong>Bản Mệnh:</strong> ${esc(pB.napAm.name)} (${esc(pB.napAm.el)})</p>
                <p><strong>Cục:</strong> ${esc(pB.cucObj.name)} · Đại hạn ${pB.isCW ? 'Thuận' : 'Nghịch'}</p>
                <p><strong>Mệnh tại ${esc(LAB_BRANCHES[pB.menhIdx])}:</strong> ${esc(fmtMenh(pB))}</p>
                <p class="text-[11.5px] text-muted">Tứ Hóa B: Lộc ${esc(pB.tuHoaRow.loc)} · Kỵ ${esc(pB.tuHoaRow.ky)}</p>
              </div>
            </div>

            <div class="rounded-[15px] p-3.5 bg-amber-500/[0.07] dark:bg-amber-500/[0.1] border border-amber-500/25 space-y-2 text-[12.5px]">
              <p class="text-[11.5px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Tổng hợp Tương hợp &amp; Giao thoa Phi hóa Tứ Hóa</p>
              <p><strong>1. Ngũ hành Nạp Âm:</strong> <span class="font-bold ${elRel.cls}">${esc(elRel.label)}</span> — ${esc(elRel.desc)}</p>
              <p><strong>2. Quan hệ Địa Chi:</strong> Cung Mệnh (${esc(LAB_BRANCHES[pA.menhIdx])} – ${esc(LAB_BRANCHES[pB.menhIdx])}): <span class="font-bold ${menhRel.cls}">${esc(menhRel.label)}</span> · Chi năm sinh (${esc(LAB_BRANCHES[pA.bIdx])} – ${esc(LAB_BRANCHES[pB.bIdx])}): <span class="font-bold ${yearRel.cls}">${esc(yearRel.label)}</span>.</p>
              <p><strong>3. Tứ Hóa A chiếu vào Lá số B:</strong> Hóa Lộc (${esc(pA.tuHoaRow.loc)}) nhập cung <strong>${esc(palOf(locAonB, pB.menhIdx))}</strong> của B · Hóa Kỵ (${esc(pA.tuHoaRow.ky)}) nhập cung <strong>${esc(palOf(kyAonB, pB.menhIdx))}</strong> của B.</p>
              <p><strong>4. Tứ Hóa B chiếu vào Lá số A:</strong> Hóa Lộc (${esc(pB.tuHoaRow.loc)}) nhập cung <strong>${esc(palOf(locBonA, pA.menhIdx))}</strong> của A · Hóa Kỵ (${esc(pB.tuHoaRow.ky)}) nhập cung <strong>${esc(palOf(kyBonA, pA.menhIdx))}</strong> của A.</p>
            </div>
          </div>
        `;
      } else if (sub === 'cases') {
        const curCase = lab.caseWalkthroughs.find(c => c.id === state.labCaseId) || lab.caseWalkthroughs[0];
        const revealed = Math.min(curCase.steps.length, Math.max(1, Number(state.labCaseSteps) || 1));
        const pdfUrl = (HANDBOOK.selectedUrls && HANDBOOK.selectedUrls[String(curCase.vol)]) || '';
        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div class="flex gap-1.5 overflow-x-auto no-scrollbar" data-no-swipe="true">
              ${lab.caseWalkthroughs.map((c, idx) => `
                <button type="button" data-lab-case="${c.id}" class="shrink-0 px-3 h-9 rounded-[12px] text-[12px] transition-colors ${c.id === curCase.id ? 'bg-[#8C2D3D] text-white font-semibold shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0] font-medium'}">Ca ${idx + 1} · Tập ${c.vol}</button>
              `).join('')}
            </div>

            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">${esc(curCase.domain)} · ${esc(curCase.ref)}</span>
                ${pdfUrl ? `<button type="button" data-pdf-url="${esc(pdfUrl)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${curCase.vol}" data-pdf-hint="${esc(curCase.ref)}" class="text-[11px] font-semibold px-2.5 h-7 rounded-full bg-[#8C2D3D] text-white inline-flex items-center gap-1">${SVG_UI.pdf} Đọc PDF Tập ${curCase.vol}</button>` : ''}
              </div>
              <h3 class="font-display text-[18px] font-bold">${esc(curCase.title)}</h3>
              <p class="text-[12.5px] text-muted">${esc(curCase.summary)}</p>
            </div>

            <div class="space-y-2.5">
              ${curCase.steps.slice(0, revealed).map((st, idx) => `
                <div class="rounded-[15px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-1">
                  <p class="text-[12px] font-bold text-[#8C2D3D] dark:text-[#E07A8E]">${esc(st.label || st.title || '')}</p>
                  <p class="text-[13px] leading-relaxed text-[#3D3530] dark:text-[#DFD8D3]">${formatWithCitations(st.text || st.detail || '')}</p>
                </div>
              `).join('')}
            </div>

            <div class="flex items-center justify-between gap-2 pt-1 flex-wrap">
              <span class="text-[12px] text-muted">Đang mở ${revealed}/${curCase.steps.length} bước phân tích</span>
              <div class="flex gap-2">
                ${revealed < curCase.steps.length ? `
                  <button type="button" data-lab-step="next" class="px-3.5 h-9 rounded-[12px] bg-[#8C2D3D] text-white text-[12.5px] font-semibold">Mở bước ${revealed + 1} →</button>
                  <button type="button" data-lab-step="all" class="px-3 h-9 rounded-[12px] bg-black/[0.05] dark:bg-white/[0.08] text-[12px] font-medium">Hiện cả 4 bước</button>
                ` : `
                  <button type="button" data-lab-step="reset" class="px-3.5 h-9 rounded-[12px] bg-black/[0.05] dark:bg-white/[0.08] text-[12px] font-semibold">Thu gọn luyện lại</button>
                `}
              </div>
            </div>
          </div>
        `;
      } else {
        const track = state.labQuizTrack || 'all';
        const TRACK_NAMES = {
          'nen-tang': 'Nền tảng',
          'chinh-tinh': 'Chính tinh & Vòng',
          'thuc-chien': 'Tứ Hóa & Ca mẫu',
          'an-sao': 'An sao',
          'cach-cuc': 'Cách cục',
          'tu-hoa': 'Tứ Hóa',
          'van-han': 'Vận hạn'
        };
        const trackOrder = [];
        const trackCounts = {};
        lab.quizzes.forEach(q => {
          const tk = q.track || 'khac';
          if (!trackCounts[tk]) { trackCounts[tk] = 0; trackOrder.push(tk); }
          trackCounts[tk]++;
        });
        const tracks = [
          { id: 'all', label: `Tất cả (${lab.quizzes.length})` },
          ...trackOrder.map(tk => ({ id: tk, label: `${TRACK_NAMES[tk] || tk} (${trackCounts[tk]})` }))
        ];
        const ansMap = state.labQuizAnswers || {};
        const baseList = track === 'all' ? lab.quizzes : lab.quizzes.filter(q => q.track === track);
        const wrongList = baseList.filter(q => ansMap[q.id] !== undefined && ansMap[q.id] !== q.ans);
        const onlyWrong = !!state.labQuizOnlyWrong && wrongList.length > 0;
        const list = onlyWrong ? wrongList : baseList;
        const qIdx = Math.min(list.length - 1, Math.max(0, Number(state.labQuizIdx) || 0));
        const curQ = list[qIdx];
        const picked = ansMap[curQ.id];
        const answeredCount = baseList.filter(q => ansMap[q.id] !== undefined).length;
        const correctCount = baseList.filter(q => ansMap[q.id] === q.ans).length;
        const accPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

        bodyHtml = `
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-4">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div class="flex gap-1.5 overflow-x-auto no-scrollbar" data-no-swipe="true">
                ${tracks.map(t => `
                  <button type="button" data-lab-qtrack="${t.id}" class="shrink-0 px-3 h-8 rounded-full text-[11.5px] transition-colors ${track === t.id ? 'bg-indigo-600 text-white font-semibold' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0]'}">${esc(t.label)}</button>
                `).join('')}
              </div>
              <div class="flex items-center gap-2 text-[12px] flex-wrap">
                <span class="font-bold text-emerald-700 dark:text-emerald-300">Đúng ${correctCount}/${answeredCount}${answeredCount > 0 ? ` (${accPct}%)` : ''}</span>
                ${wrongList.length > 0 ? `<button type="button" data-lab-qwrong="1" class="text-[11px] px-2.5 h-7 rounded-full font-semibold transition-colors ${onlyWrong ? 'bg-rose-600 text-white' : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'}">${onlyWrong ? 'Đang ôn câu sai' : `Ôn ${wrongList.length} câu sai`}</button>` : ''}
                ${answeredCount > 0 ? `<button type="button" data-lab-qreset="1" class="text-[11px] px-2.5 h-7 rounded-full bg-black/[0.05] dark:bg-white/[0.08] font-medium">Làm lại</button>` : ''}
              </div>
            </div>
            ${answeredCount > 0 ? `
              <div class="w-full h-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
                <div class="h-full rounded-full bg-emerald-500 transition-colors" style="width:${accPct}%"></div>
              </div>
            ` : ''}

            <div class="rounded-[16px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-3.5">
              <div class="flex items-center justify-between text-[11.5px] text-muted">
                <span class="font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Câu ${qIdx + 1} / ${list.length}</span>
                <span>Đã làm ${answeredCount}/${list.length}</span>
              </div>
              <p class="text-[15px] font-bold leading-snug">${esc(curQ.q)}</p>

              <div class="space-y-2">
                ${curQ.options.map((opt, oi) => {
                  const isPicked = picked === oi;
                  const isRight = oi === curQ.ans;
                  let cls = 'bg-white dark:bg-[#231D20] border-black/[0.08] dark:border-white/[0.1] hover:border-indigo-500/50';
                  if (picked !== undefined) {
                    if (isRight) cls = 'bg-emerald-500/15 border-emerald-600/50 text-emerald-900 dark:text-emerald-100 font-semibold';
                    else if (isPicked) cls = 'bg-rose-500/15 border-rose-600/50 text-rose-900 dark:text-rose-100';
                    else cls = 'bg-white/60 dark:bg-white/[0.02] border-black/[0.05] opacity-70';
                  }
                  return `
                    <button type="button" data-lab-qans="${oi}" data-lab-qid="${curQ.id}" class="w-full text-left px-3.5 py-2.5 rounded-[13px] border text-[13px] leading-snug transition-colors flex items-start gap-2.5 ${cls}">
                      <span class="w-5 h-5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">${String.fromCharCode(65 + oi)}</span>
                      <span>${esc(opt)}</span>
                    </button>
                  `;
                }).join('')}
              </div>

              ${picked !== undefined ? `
                <div class="rounded-[13px] p-3 text-[12.5px] leading-relaxed ${picked === curQ.ans ? 'bg-emerald-500/10 border border-emerald-600/25' : 'bg-amber-500/10 border border-amber-600/25'}">
                  <p class="font-bold mb-0.5 ${picked === curQ.ans ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'}">${picked === curQ.ans ? 'Chính xác!' : 'Chưa đúng — Đáp án đúng là ' + String.fromCharCode(65 + curQ.ans) + '.'}</p>
                  <p class="text-[#3D3530] dark:text-[#DFD8D3]">${formatWithCitations(curQ.explain)}</p>
                </div>
              ` : ''}
            </div>

            <div class="flex items-center justify-between gap-2">
              <button type="button" data-lab-qnav="prev" ${qIdx === 0 ? 'disabled' : ''} class="px-3.5 h-9 rounded-[12px] bg-black/[0.05] dark:bg-white/[0.08] text-[12.5px] font-medium disabled:opacity-40">← Câu trước</button>
              <button type="button" data-lab-qnav="next" ${qIdx >= list.length - 1 ? 'disabled' : ''} class="px-3.5 h-9 rounded-[12px] bg-indigo-600 text-white text-[12.5px] font-semibold disabled:opacity-40">Câu tiếp →</button>
            </div>
          </div>
        `;
      }

      wrap.innerHTML = `
        <div class="space-y-4">
          <div class="cv-auto ios-card rounded-[20px] p-4 sm:p-5 space-y-3 border-indigo-600/20">
            <figure class="art-frame art-section-thumb rounded-[14px] shadow-sm">${artImgTag(ART_ASSETS.topics.lab, 'Phòng Lab Lập lá số & Thực chiến')}</figure>
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Gói C · Thực hành &amp; Kiểm tra</span>
                <h2 class="font-display text-[20px] font-bold mt-0.5">Phòng Luyện Tập &amp; Lab 0→1</h2>
              </div>
              <button type="button" data-shortcut="starter" class="shrink-0 text-[11.5px] font-semibold px-3 h-8 rounded-full bg-[#8C2D3D]/10 text-[#8C2D3D] dark:text-[#E07A8E]">Ôn Tầng 0</button>
            </div>
            <p class="text-[13px] leading-relaxed text-[#4A433E] dark:text-[#D1C9C3]">${formatWithCitations(lab.intro)}</p>
            <div class="flex gap-1.5 overflow-x-auto no-scrollbar pt-0.5" data-no-swipe="true">
              ${subTabs.map(t => `
                <button type="button" data-lab-sub="${t.id}" class="shrink-0 px-3.5 h-9 rounded-[12px] text-[12.5px] transition-colors ${sub === t.id ? 'bg-indigo-600 text-white font-semibold shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C534E] dark:text-[#BDB5B0] font-medium'}">${esc(t.label)}</button>
              `).join('')}
            </div>
          </div>
          ${bodyHtml}
        </div>
      `;
      if (window.lucide) lucide.createIcons();
    }

    function renderSchoolsView() {
      const scData = HANDBOOK.schoolComparison;
      if (!scData) return;
      resetCiteCounter();

      const ovGrid = document.getElementById('schools-overview-grid');
      if (ovGrid) {
        const badgeStyles = {
          crimson: 'bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E] border-[#8C2D3D]/20',
          teal: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/20',
          indigo: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
          emerald: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
        };
        ovGrid.innerHTML = scData.schools.map(s => `
          <div class="rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-2 article-prose">
            <span class="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${badgeStyles[s.color] || ''}">${esc(s.tag)}</span>
            <h3 class="font-editorial text-[16.5px] font-bold leading-snug">${esc(s.name)}</h3>
            <p class="text-[12.5px] leading-relaxed">${formatProseHTML(s.core)}</p>
            <p class="text-[12px] text-[#5C544F] dark:text-[#BFB7B1]"><strong>Điểm mạnh:</strong> ${esc(s.strength)}</p>
            <p class="text-[12px] text-[#6E6661] dark:text-[#A49B96]"><strong>Giới hạn:</strong> ${esc(s.limit)}</p>
          </div>
        `).join('');
      }

      const pillsWrap = document.getElementById('schools-case-pills');
      if (pillsWrap) {
        const opts = [{ id: 'all', label: 'Xem cả 5 bài toán' }, ...scData.cases.map(c => ({ id: c.id, label: c.shortTitle }))];
        pillsWrap.innerHTML = opts.map(o => {
          const active = state.schoolCase === o.id;
          return `<button type="button" data-school-case="${esc(o.id)}"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${active ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#5C544F] dark:text-[#C5BDB7] hover:bg-black/[0.08]'}">${esc(o.label)}</button>`;
        }).join('');
      }

      const casesWrap = document.getElementById('schools-cases-container');
      if (!casesWrap) return;
      const shownCases = state.schoolCase === 'all' ? scData.cases : scData.cases.filter(c => c.id === state.schoolCase);

      casesWrap.innerHTML = shownCases.map(c => {
        const cols = [
          { key: 'namPhai', name: 'Nam Phái (Tam Hợp)', accent: 'border-[#8C2D3D]/30 bg-[#8C2D3D]/[0.04]', pill: 'bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E]' },
          { key: 'trungChau', name: 'Trung Châu (Vương Đình Chi)', accent: 'border-teal-500/30 bg-teal-500/[0.04]', pill: 'bg-teal-500/12 text-teal-700 dark:text-teal-300' },
          { key: 'khamThien', name: 'Khâm Thiên Tứ Hóa', accent: 'border-indigo-500/30 bg-indigo-500/[0.04]', pill: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300' },
          { key: 'linhKhu', name: 'Thiên Lương & Linh Khu', accent: 'border-emerald-500/30 bg-emerald-500/[0.04]', pill: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' }
        ].filter(col => c[col.key]);
        return `
          <div class="ios-card rounded-[24px] p-5 sm:p-6 space-y-4 article-prose">
            <div class="space-y-1">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#B3833E]">Bài toán kinh điển #${c.num} / 5</span>
              <h3 class="font-editorial text-[19px] sm:text-[21px] font-bold tracking-tight">${esc(c.title)}</h3>
              <p class="text-[13px] text-[#6E6661] dark:text-[#A49B96] text-muted italic">${esc(c.question)}</p>
            </div>

            <!-- Mobile stacked cards (< md) -->
            <div class="grid grid-cols-1 gap-3 md:hidden">
              ${cols.map(col => {
                const d = c[col.key];
                return `
                  <div class="rounded-[18px] p-4 border ${col.accent} space-y-2">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${col.pill}">${col.name}</span>
                    <p class="text-[13px] leading-relaxed"><strong>Trọng tâm:</strong> ${formatProseHTML(d.focus)}</p>
                    <p class="text-[13px] leading-relaxed"><strong>Cơ chế luận:</strong> ${formatProseHTML(d.method)}</p>
                    <p class="text-[13px] leading-relaxed"><strong>Tín hiệu cốt lõi:</strong> ${formatProseHTML(d.signals)}</p>
                    <p class="text-[12.5px] leading-relaxed text-[#6E6661] dark:text-[#BFB7B1]"><strong>Bẫy dễ sai:</strong> ${formatProseHTML(d.traps)}</p>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Desktop / Tablet 3-column comparison table (md+) -->
            <div data-no-swipe="true" class="hidden md:block overflow-x-auto rounded-[18px] border border-black/[0.07] dark:border-white/[0.09]">
              <table class="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr class="bg-black/[0.035] dark:bg-white/[0.05] border-b border-black/[0.07] dark:border-white/[0.08]">
                    <th class="p-3 w-[112px] font-bold text-[11px] uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Tiêu chí</th>
                    <th class="p-3 font-bold text-[#8C2D3D] dark:text-[#E07A8E]">Nam Phái (Tam Hợp)</th>
                    <th class="p-3 font-bold text-teal-700 dark:text-teal-300">Trung Châu (Vương Đình Chi)</th>
                    <th class="p-3 font-bold text-indigo-700 dark:text-indigo-300">Khâm Thiên Tứ Hóa</th>
                    <th class="p-3 font-bold text-emerald-700 dark:text-emerald-300">Thiên Lương &amp; Linh Khu</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
                  <tr>
                    <td class="p-3 font-semibold align-top bg-black/[0.015] dark:bg-white/[0.02]">Trọng tâm</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.namPhai.focus)}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.trungChau ? c.trungChau.focus : '')}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.khamThien.focus)}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.linhKhu.focus)}</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-semibold align-top bg-black/[0.015] dark:bg-white/[0.02]">Cơ chế luận</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.namPhai.method)}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.trungChau ? c.trungChau.method : '')}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.khamThien.method)}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.linhKhu.method)}</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-semibold align-top bg-black/[0.015] dark:bg-white/[0.02]">Tín hiệu cốt lõi</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.namPhai.signals)}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.trungChau ? c.trungChau.signals : '')}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.khamThien.signals)}</td>
                    <td class="p-3 align-top leading-relaxed">${formatProseHTML(c.linhKhu.signals)}</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-semibold align-top bg-black/[0.015] dark:bg-white/[0.02]">Bẫy dễ sai</td>
                    <td class="p-3 align-top leading-relaxed text-[#5C544F] dark:text-[#C5BDB7]">${formatProseHTML(c.namPhai.traps)}</td>
                    <td class="p-3 align-top leading-relaxed text-[#5C544F] dark:text-[#C5BDB7]">${formatProseHTML(c.trungChau ? c.trungChau.traps : '')}</td>
                    <td class="p-3 align-top leading-relaxed text-[#5C544F] dark:text-[#C5BDB7]">${formatProseHTML(c.khamThien.traps)}</td>
                    <td class="p-3 align-top leading-relaxed text-[#5C544F] dark:text-[#C5BDB7]">${formatProseHTML(c.linhKhu.traps)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="rounded-[18px] p-4 bg-[#B3833E]/[0.09] border border-[#B3833E]/25">
              <p class="text-[13px] leading-relaxed"><strong class="text-[#8A6126] dark:text-[#E2BC7D]">Điểm giao thoa &amp; Khuyến nghị thực chiến:</strong> ${formatProseHTML(c.synthesis)}</p>
            </div>
          </div>
        `;
      }).join('');
      refreshIcons();
    }

    function renderPractice() {
      document.querySelectorAll('.prac-view-btn').forEach(btn => {
        const active = btn.dataset.pracView === state.pracView;
        btn.className = 'prac-view-btn shrink-0 px-3.5 h-9 rounded-[14px] text-xs transition-colors ' +
          (active ? 'font-semibold bg-[#8C2D3D] text-white shadow-sm' : 'font-medium text-[#6E6661] dark:text-[#A49B96] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]');
      });
      const guideEl = document.getElementById('practice-view-guide');
      const formEl = document.getElementById('practice-view-formations');
      const timeEl = document.getElementById('practice-view-timing');
      const appEl = document.getElementById('practice-view-applied');
      const glEl = document.getElementById('practice-view-glossary');
      const scEl = document.getElementById('practice-view-schools');
      const labEl = document.getElementById('practice-view-lab');
      if (guideEl) guideEl.classList.toggle('hidden', state.pracView !== 'guide');
      if (formEl) formEl.classList.toggle('hidden', state.pracView !== 'formations');
      if (timeEl) timeEl.classList.toggle('hidden', state.pracView !== 'timing');
      if (appEl) appEl.classList.toggle('hidden', state.pracView !== 'applied');
      if (glEl) glEl.classList.toggle('hidden', state.pracView !== 'glossary');
      if (scEl) scEl.classList.toggle('hidden', state.pracView !== 'schools');
      if (labEl) labEl.classList.toggle('hidden', state.pracView !== 'lab');

      if (state.pracView === 'formations') {
        renderFormationsView();
        return;
      }
      if (state.pracView === 'timing') {
        renderTimingView();
        return;
      }
      if (state.pracView === 'applied') {
        renderAppliedView();
        return;
      }
      if (state.pracView === 'glossary') {
        renderGlossaryView();
        return;
      }
      if (state.pracView === 'schools') {
        renderSchoolsView();
        return;
      }
      if (state.pracView === 'lab') {
        renderLabView();
        return;
      }

      const stepsList = document.getElementById('practice-steps-list');
      stepsList.innerHTML = HANDBOOK.practice.steps.map((st, idx) => {
        const key = 'step-' + idx;
        const checked = !!state.checkedSteps[key];
        return `
          <div class="rounded-[18px] p-4 border transition-colors ${checked ? 'bg-emerald-500/[0.07] border-emerald-600/25' : 'bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border-black/[0.05] dark:border-white/[0.07]'}">
            <label class="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" data-step-key="${key}" ${checked ? 'checked' : ''}
                class="mt-1 w-4 h-4 rounded accent-[#8C2D3D] shrink-0 cursor-pointer" />
              <div class="space-y-2 flex-1 min-w-0 article-prose">
                <p class="text-[13.5px] leading-relaxed ${checked ? 'line-through opacity-75' : ''}">${formatBulletHTML(st.text)}</p>
                ${st.subItems && st.subItems.length > 0 ? `
                  <ul class="space-y-2 pl-2.5 border-l-2 border-[#8C2D3D]/25 dark:border-[#E07A8E]/30">
                    ${st.subItems.map(sub => `
                      <li class="text-[13px] leading-relaxed text-[#4E4641] dark:text-[#D5CEC9]">${formatBulletHTML(sub)}</li>
                    `).join('')}
                  </ul>
                ` : ''}
              </div>
            </label>
          </div>
        `;
      }).join('');

      const casesList = document.getElementById('practice-cases-list');
      casesList.innerHTML = HANDBOOK.practice.cases.map((c, idx) => {
        const isHaDo = c.text.startsWith('5 cặp');
        return `
          <div class="ios-card perf-card rounded-[22px] p-4 sm:p-5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isHaDo ? 'bg-[#B3833E]/15 text-[#8A6126] dark:text-[#E2BC7D]' : 'bg-[#F6E7EA] dark:bg-[#8C2D3D]/25 text-[#8C2D3D] dark:text-[#E07A8E]'}">
                ${isHaDo ? 'Khung đối chiếu Hà Đồ' : `Ca kiểm chứng #${idx + 1}`}
              </span>
              ${c.url ? `
                <button type="button"
                  data-pdf-url="${esc(c.url)}"
                  data-pdf-title="Tập ${c.volNum} — Ca kiểm chứng"
                  data-pdf-hint="${esc(c.text.slice(0, 95))}..."
                  class="inline-flex items-center gap-1 text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-[#8C2D3D]/12 dark:bg-[#E07A8E]/20 text-[#8C2D3D] dark:text-[#E07A8E] hover:bg-[#8C2D3D] hover:text-white transition-colors">
                  ${SVG_UI.pdf}
                  Đọc Tập ${c.volNum}
                </button>
              ` : ''}
            </div>
            <p class="text-[13.5px] leading-relaxed article-prose">${formatBulletHTML(c.text)}</p>
          </div>
        `;
      }).join('');

      const rmList = document.getElementById('practice-roadmap-list');
      rmList.innerHTML = HANDBOOK.practice.roadmap.map((rm, idx) => {
        const done = !!state.checkedStages[rm.id];
        const volLinks = extractVolumeLinks(rm.volumes);
        return `
          <div class="rounded-[18px] p-4 border transition-colors ${done ? 'bg-emerald-500/[0.07] border-emerald-600/25' : 'bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border-black/[0.05] dark:border-white/[0.07]'} space-y-2.5">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-start gap-2.5">
                <span class="w-7 h-7 rounded-full ${done ? 'bg-emerald-600 text-white' : 'bg-[#B3833E]/18 text-[#8A6126] dark:text-[#E2BC7D]'} text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                <div class="space-y-1">
                  <h3 class="font-editorial text-[16px] font-bold">${esc(rm.stage)}</h3>
                  <p class="text-[13px] text-[#5C534E] dark:text-[#BDB5B0] text-muted leading-relaxed">${esc(rm.goal)}</p>
                </div>
              </div>
              <button type="button" data-stage-id="${esc(rm.id)}"
                class="shrink-0 h-8 px-3 rounded-full text-[11.5px] font-semibold flex items-center gap-1 transition-colors ${done ? 'bg-emerald-600 text-white' : 'bg-black/[0.06] dark:bg-white/[0.1] text-[#5C534E] dark:text-[#C4BCB7]'}">
                ${done ? SVG_UI.check : SVG_UI.circle}
                ${done ? 'Xong' : 'Đánh dấu'}
              </button>
            </div>
            <div class="pt-1.5 border-t border-black/[0.05] dark:border-white/[0.06] space-y-2">
              <p class="text-[12px] font-medium text-[#4E4641] dark:text-[#D5CEC9]">Thứ tự khuyên đọc: ${esc(rm.volumes)}</p>
              ${volLinks.length > 0 ? `
                <div class="flex flex-wrap gap-1.5">
                  ${volLinks.map(l => `
                    <button type="button"
                      data-pdf-url="${esc(l.url)}"
                      data-pdf-title="Tuyển tập Tử Vi — ${esc(l.label)}"
                      data-pdf-hint="${esc(rm.stage)}"
                      class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-white/[0.08] border border-black/[0.07] dark:border-white/[0.1] hover:border-[#8C2D3D] transition-colors">
                      ${esc(l.label)}
                      ${SVG_UI.arrowUpRight}
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
    }

    function renderFormationsView() {
      const all = HANDBOOK.formations || [];
      const catCount = all.filter(f => f.kind === 'cat').length;
      const hungCount = all.filter(f => f.kind === 'hung').length;
      const filters = [
        { key: 'all', label: `Tất cả (${all.length})` },
        { key: 'cat', label: `Cát cách (${catCount})` },
        { key: 'hung', label: `Hung cách & Cứu giải (${hungCount})` }
      ];
      const pillsEl = document.getElementById('formations-filter-pills');
      if (pillsEl) {
        pillsEl.innerHTML = filters.map(f => `
          <button type="button" data-form-kind="${f.key}"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${state.formKind === f.key ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
            ${esc(f.label)}
          </button>
        `).join('');
      }
      const filtered = all
        .map((fm, idx) => ({ fm, idx }))
        .filter(item => state.formKind === 'all' || item.fm.kind === state.formKind);
      const badgeEl = document.getElementById('formations-count-badge');
      if (badgeEl) badgeEl.textContent = `${filtered.length} cách`;

      const grid = document.getElementById('formations-grid');
      if (!grid) return;
      grid.innerHTML = filtered.map(({ fm, idx }) => {
        const isCat = fm.kind === 'cat';
        const isBm = !!state.bookmarks[fm.id];
        const firstCit = (fm.citations && fm.citations[0]) ? fm.citations[0].ref : '';
        const formArt = ART_ASSETS.formations[fm.id];
        return `
          <button type="button" data-open-type="formation" data-open-idx="${idx}"
            class="ios-card ios-card-press perf-card rounded-[22px] p-4 sm:p-5 text-left flex flex-col justify-between gap-3 hover:border-[#8C2D3D]/35 dark:hover:border-[#E07A8E]/40 transition-colors">
            <div class="space-y-2.5">
              ${formArt ? `<figure class="art-frame art-section-thumb rounded-[14px]">${artImgTag(formArt, fm.name, '', false, true)}</figure>` : ''}
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isCat ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'}">
                  ${isCat ? 'Cát cách' : 'Hung cách'} · ${esc(fm.category)}
                </span>
                ${isBm ? `<span class="text-[#8C2D3D] dark:text-[#E07A8E]">${SVG_UI.bookmarkFill}</span>` : `<span class="text-[#8E8680]">${SVG_UI.chevRight}</span>`}
              </div>
              <h3 class="font-editorial text-[16.5px] font-bold leading-snug">${esc(fm.name)}</h3>
              <p class="text-[12.5px] text-[#5C534E] dark:text-[#BDB5B0] text-muted leading-relaxed line-clamp-3">${esc(fm.meaning)}</p>
            </div>
            <div class="pt-2 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between gap-2 text-[11px] text-[#6E6661] dark:text-[#A49B96]">
              <span class="truncate">${esc(firstCit)}</span>
              <span class="shrink-0 font-semibold text-[#8C2D3D] dark:text-[#E07A8E]">Chi tiết</span>
            </div>
          </button>
        `;
      }).join('');
    }

    function renderTimingView() {
      const tm = HANDBOOK.timing;
      if (!tm) return;
      const introEl = document.getElementById('timing-intro');
      if (introEl) introEl.textContent = tm.intro || '';

      const layers = tm.layers || [];
      const activeLayer = layers.find(l => l.id === state.timingLayer) || layers[0];
      const pillsEl = document.getElementById('timing-layer-pills');
      if (pillsEl) {
        pillsEl.innerHTML = layers.map(l => `
          <button type="button" data-timing-layer="${esc(l.id)}"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${activeLayer && activeLayer.id === l.id ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
            ${esc(l.label)}
          </button>
        `).join('');
      }

      const cardEl = document.getElementById('timing-layer-card');
      if (cardEl && activeLayer) {
        const citBtns = (activeLayer.citations || []).map(c => {
          const url = HANDBOOK.selectedUrls[String(c.vol)];
          if (!url) return `<li class="text-[12px] text-[#6E6661] dark:text-[#A49B96]">${esc(c.ref)}</li>`;
          return `<li><button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="text-left inline-flex items-center gap-1.5 text-[12px] font-medium text-[#8C2D3D] dark:text-[#F09BAD] hover:underline">
            ${SVG_UI.pdf} <span>${esc(c.ref)}</span>
          </button></li>`;
        }).join('');

        resetCiteCounter();
        cardEl.innerHTML = `
          <div class="rounded-[20px] p-4 sm:p-5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] space-y-3.5">
            <h3 class="font-editorial text-[17.5px] font-bold leading-snug">${esc(activeLayer.title)}</h3>
            <ul class="space-y-3 text-[13.5px] leading-relaxed article-prose">
              ${(activeLayer.points || []).map(pt => `
                <li class="flex items-start gap-2.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#8C2D3D] dark:bg-[#E07A8E] shrink-0 mt-2.5"></span>
                  <span>${formatBulletHTML(pt)}</span>
                </li>
              `).join('')}
            </ul>
            ${citBtns ? `
              <details class="cite-accordion pt-3 border-t border-black/[0.06] dark:border-white/[0.08]" ${state.compactCitations ? '' : 'open'}>
                <summary class="flex items-center justify-between gap-2 select-none">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Nguồn PDF đối chiếu (${(activeLayer.citations || []).length} nhóm)</span>
                  <span class="cite-acc-chev text-xs text-[#6E6661] dark:text-[#A49B96]">▾</span>
                </summary>
                <ul class="space-y-1.5 pt-2.5">${citBtns}</ul>
              </details>
            ` : ''}
          </div>
        `;
      }

      const trapsEl = document.getElementById('timing-traps-list');
      if (trapsEl) {
        trapsEl.innerHTML = (tm.traps || []).map((tr, i) => `
          <div class="rounded-[16px] p-3.5 bg-rose-500/[0.06] dark:bg-rose-500/[0.1] border border-rose-500/20 flex items-start gap-3">
            <span class="w-6 h-6 rounded-full bg-rose-600/15 text-rose-700 dark:text-rose-300 text-[11.5px] font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
            <p class="text-[13px] leading-relaxed text-[#3A322E] dark:text-[#E2DBD7]">${esc(tr)}</p>
          </div>
        `).join('');
      }
    }


    function renderAppliedView() {
      resetCiteCounter();
      const topics = HANDBOOK.appliedTopics || [];
      const domains = HANDBOOK.appliedDomains || [];
      const domainBadgeCls = (d) => d === 'health'
        ? 'bg-teal-500/12 text-teal-700 dark:text-teal-300'
        : d === 'finance'
          ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
          : 'bg-rose-500/12 text-rose-700 dark:text-rose-300';

      const counts = {
        all: topics.length,
        health: topics.filter(t => t.domain === 'health').length,
        finance: topics.filter(t => t.domain === 'finance').length,
        marriage: topics.filter(t => t.domain === 'marriage').length,
      };
      const filters = [
        { key: 'all', label: `Tất cả (${counts.all})` },
        { key: 'health', label: `F · Y lý & Bệnh tật (${counts.health})` },
        { key: 'finance', label: `G · Tài chính & BĐS (${counts.finance})` },
        { key: 'marriage', label: `H · Hôn nhân & Pháp lý (${counts.marriage})` },
      ];
      const pillsEl = document.getElementById('applied-domain-pills');
      if (pillsEl) {
        pillsEl.innerHTML = filters.map(f => `
          <button type="button" data-applied-domain="${f.key}"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${state.appliedDomain === f.key ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
            ${esc(f.label)}
          </button>
        `).join('');
      }

      const filtered = topics
        .map((tp, idx) => ({ tp, idx }))
        .filter(item => state.appliedDomain === 'all' || item.tp.domain === state.appliedDomain);
      const badgeEl = document.getElementById('applied-count-badge');
      if (badgeEl) badgeEl.textContent = `${filtered.length} chuyên đề`;

      const selectedDomains = state.appliedDomain === 'all'
        ? domains
        : domains.filter(d => d.id === state.appliedDomain);

      // Render Principles panel above grid (always shown for specific domain, collapsible toggle when 'all')
      const princWrap = document.getElementById('applied-principles-wrap');
      if (princWrap) {
        if (state.appliedDomain === 'all') {
          princWrap.innerHTML = `
            <div class="cv-auto ios-card rounded-[20px] p-4 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D]">Khung tổng quát F · G · H</span>
                  <p class="text-[13px] font-semibold truncate">Nguyên tắc nền, 4 Ca kiểm chứng &amp; 15 Bẫy thực chiến</p>
                </div>
                <button type="button" data-toggle-applied-meta="1"
                  class="shrink-0 h-8 px-3 rounded-full text-xs font-semibold bg-[#8C2D3D]/10 dark:bg-[#E07A8E]/18 text-[#8C2D3D] dark:text-[#E07A8E]">
                  ${state.appliedShowMetaAll ? 'Thu gọn' : 'Xem khung'}
                </button>
              </div>
              ${state.appliedShowMetaAll ? `
                <div class="space-y-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                  ${domains.map(dm => `
                    <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface space-y-2">
                      <span class="text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${domainBadgeCls(dm.id)}">Chuyên khảo ${dm.code} · ${esc(dm.shortLabel)}</span>
                      <ul class="space-y-1.5 text-[12.5px] leading-relaxed">
                        ${dm.principles.map(p => `<li>${formatBulletHTML(p)}${state.compactCitations ? '' : renderInlinePdfChips(p)}</li>`).join('')}
                      </ul>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `;
        } else {
          const dm = selectedDomains[0];
          princWrap.innerHTML = dm ? `
            <div class="ios-card rounded-[22px] p-4 sm:p-5 space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${domainBadgeCls(dm.id)}">Chuyên khảo ${dm.code}</span>
                <h3 class="font-editorial text-[17px] font-bold">${esc(dm.principlesTitle)}</h3>
              </div>
              <ul class="space-y-2.5 text-[13px] leading-relaxed article-prose">
                ${dm.principles.map(p => `
                  <li class="flex items-start gap-2.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#8C2D3D] dark:bg-[#E07A8E] shrink-0 mt-2"></span>
                    <div class="flex-1 min-w-0">${formatBulletHTML(p)}${state.compactCitations ? '' : renderInlinePdfChips(p)}</div>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : '';
        }
      }

      // Render 25 chuyên đề cards
      const grid = document.getElementById('applied-grid');
      if (grid) {
        grid.innerHTML = filtered.map(({ tp, idx }) => {
          const isBm = !!state.bookmarks[tp.id];
          const firstCit = (tp.citations && tp.citations[0]) ? tp.citations[0].ref : tp.sourceText;
          return `
            <button type="button" data-open-type="applied" data-open-idx="${idx}"
              class="ios-card ios-card-press perf-card rounded-[22px] p-4 sm:p-5 text-left flex flex-col justify-between gap-3 hover:border-[#8C2D3D]/35 dark:hover:border-[#E07A8E]/40 transition-colors">
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${domainBadgeCls(tp.domain)}">
                    #${tp.num} · ${tp.domainCode} · ${esc(tp.domainLabel)}
                  </span>
                  ${isBm ? `<span class="text-[#8C2D3D] dark:text-[#E07A8E]">${SVG_UI.bookmarkFill}</span>` : `<span class="text-[#8E8680]">${SVG_UI.chevRight}</span>`}
                </div>
                <h3 class="font-editorial text-[16.5px] font-bold leading-snug">${esc(tp.name)}</h3>
                <p class="text-[12.5px] text-[#3A322E] dark:text-[#DFD8D3] line-clamp-2 leading-relaxed"><strong>Tổ hợp:</strong> ${esc(tp.combo)}</p>
                <p class="text-[12px] text-[#5C534E] dark:text-[#BDB5B0] text-muted line-clamp-2 leading-relaxed">${esc(tp.mechanism)}</p>
              </div>
              <div class="pt-2 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between gap-2 text-[11px] text-[#6E6661] dark:text-[#A49B96]">
                <span class="truncate">${esc(firstCit)}</span>
                <span class="shrink-0 font-semibold text-[#8C2D3D] dark:text-[#E07A8E]">Chi tiết</span>
              </div>
            </button>
          `;
        }).join('');
      }

      // Render Cases (if any), Traps & Source Divergence footer
      const footWrap = document.getElementById('applied-footer-wrap');
      if (footWrap) {
        if (state.appliedDomain === 'all' && !state.appliedShowMetaAll) {
          footWrap.innerHTML = '';
        } else {
          footWrap.innerHTML = selectedDomains.map(dm => `
            <div class="space-y-3">
              ${dm.cases && dm.cases.length > 0 ? `
                <div class="ios-card rounded-[22px] p-4 sm:p-5 space-y-3">
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D]">Kiểm chứng thực tế</span>
                  <h3 class="font-editorial text-[17.5px] font-bold -mt-1">${esc(dm.casesTitle)}</h3>
                  <div class="space-y-2.5">
                    ${dm.cases.map(cs => `
                      <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] text-[13px] leading-relaxed">
                        <div>${formatBulletHTML(cs)}</div>
                        ${state.compactCitations ? '' : renderInlinePdfChips(cs)}
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              <div class="ios-card rounded-[22px] p-4 sm:p-5 space-y-3">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/12 text-rose-700 dark:text-rose-300">Cảnh báo · ${dm.code}</span>
                  <h3 class="font-editorial text-[17.5px] font-bold">${esc(dm.trapsTitle)}</h3>
                </div>
                <div class="space-y-2">
                  ${dm.traps.map((tr, i) => `
                    <div class="rounded-[15px] p-3 bg-rose-500/[0.06] dark:bg-rose-500/[0.1] border border-rose-500/20 flex items-start gap-2.5">
                      <span class="w-5 h-5 rounded-full bg-rose-600/15 text-rose-700 dark:text-rose-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
                      <p class="text-[12.5px] leading-relaxed text-[#3A322E] dark:text-[#E2DBD7]">${esc(tr)}</p>
                    </div>
                  `).join('')}
                </div>
                ${dm.divergence ? `
                  <div class="rounded-[15px] p-3.5 bg-amber-500/[0.08] dark:bg-amber-400/[0.08] border border-amber-500/20 text-[12.5px] leading-relaxed">
                    <div>${formatBulletHTML(dm.divergence)}</div>
                    ${state.compactCitations ? '' : renderInlinePdfChips(dm.divergence)}
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('');
        }
      }
    }

    function renderLibrary() {
      document.querySelectorAll('.lib-tab-btn').forEach(btn => {
        const active = btn.dataset.libTab === state.libTab;
        btn.className = 'lib-tab-btn h-9 rounded-full text-xs transition-colors ' +
          (active ? 'font-semibold bg-white dark:bg-[#2E222A] text-[#8C2D3D] dark:text-[#E07A8E] shadow-sm' : 'font-medium text-[#6E6661] dark:text-[#A49B96]');
      });

      const controls = document.getElementById('library-controls');
      controls.classList.toggle('hidden', state.libTab !== 'selected39');

      const list = document.getElementById('library-list');

      if (state.libTab === 'selected39') {
        const topics = ['all', ...Array.from(new Set(HANDBOOK.appendixA.map(v => v.topic)))];
        document.getElementById('library-topic-pills').innerHTML = topics.map(tp => `
          <button type="button" data-lib-topic="${esc(tp)}"
            class="shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${state.libTopic === tp ? 'bg-[#8C2D3D] text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
            ${tp === 'all' ? 'Tất cả 39 tập' : esc(tp)}
          </button>
        `).join('');

        const q = stripDiacritics(state.libQuery.trim());
        const filtered = LIB_INDEX.filter(item => {
          if (state.libTopic !== 'all' && item.v.topic !== state.libTopic) return false;
          if (!q) return true;
          return item.hay.includes(q);
        });

        if (filtered.length === 0) {
          list.innerHTML = `<div class="ios-card rounded-[22px] p-8 text-center text-sm text-[#6E6661] dark:text-[#A49B96]">Không tìm thấy tuyển tập nào khớp từ khóa.</div>`;
        } else {
          list.innerHTML = filtered.map(({ v }) => {
            const vKey = 'sel-' + v.num;
            const isRead = !!state.readVols[vKey];
            return `
              <div class="ios-card perf-card rounded-[20px] p-4 flex items-start justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0 flex-1">
                  <button type="button" data-vol-read="${vKey}" aria-label="Đánh dấu đã đọc Tập ${v.num}"
                    class="mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${isRead ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-black/20 dark:border-white/25 text-transparent hover:border-[#8C2D3D]'}">
                    ${SVG_UI.check}
                  </button>
                  <div class="min-w-0 space-y-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-xs font-bold text-[#8C2D3D] dark:text-[#E89AA9]">Tập ${v.num}</span>
                      <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]">${highlightMatch(v.topic, state.libQuery)}</span>
                    </div>
                    <p class="text-[13px] text-[#3A322E] dark:text-[#DFD8D3] leading-relaxed">${highlightMatch(v.highlights, state.libQuery)}</p>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button"
                    data-pdf-url="${esc(v.url)}"
                    data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${v.num}"
                    data-pdf-hint="${esc(v.topic)}"
                    class="h-9 px-3 rounded-full bg-[#8C2D3D] text-white hover:bg-[#772432] text-xs font-semibold inline-flex items-center gap-1 transition-colors">
                    ${SVG_UI.pdf}
                    Đọc
                  </button>
                  <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" aria-label="Mở Tập ${v.num} trên Drive" title="Mở trên Google Drive"
                    class="w-9 h-9 rounded-full bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1] flex items-center justify-center text-[#5C534E] dark:text-[#C4BCB7]">
                    ${SVG_UI.ext}
                  </a>
                </div>
              </div>
            `;
          }).join('');
        }
      } else if (state.libTab === 'canonical' && HANDBOOK.canonicalSources) {
        const cs = HANDBOOK.canonicalSources;
        const toneCls = {
          crimson: 'border-[#8C2D3D]/25 bg-[#8C2D3D]/[0.05] text-[#8C2D3D] dark:text-[#E07A8E]',
          teal:    'border-teal-600/25 bg-teal-500/[0.06] text-teal-800 dark:text-teal-300',
          indigo:  'border-indigo-600/25 bg-indigo-500/[0.06] text-indigo-800 dark:text-indigo-300',
          emerald: 'border-emerald-600/25 bg-emerald-500/[0.06] text-emerald-800 dark:text-emerald-300'
        };
        list.innerHTML = `
          <div class="ios-card rounded-[24px] p-5 space-y-4">
            <div>
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D]">Chuẩn hóa Học thuật · Giai đoạn 5</span>
              <h3 class="font-editorial text-[19px] font-bold mt-0.5">${esc(cs.title)}</h3>
              <p class="text-[12.5px] text-muted mt-1 leading-relaxed">${esc(cs.subtitle)}</p>
            </div>
            <div class="space-y-3">
              ${cs.tiers.map(t => `
                <div class="rounded-[18px] p-4 border ${toneCls[t.tone] || toneCls.crimson} space-y-2.5">
                  <p class="text-[12px] font-bold uppercase tracking-wider">${esc(t.tier)}</p>
                  <div class="grid grid-cols-1 gap-2">
                    ${t.works.map(w => `
                      <div class="rounded-[13px] p-3 bg-white/85 dark:bg-black/25 border border-black/[0.05] dark:border-white/[0.08] space-y-0.5">
                        <p class="text-[14px] font-bold text-[#1F1A17] dark:text-[#F5F0EC]">${esc(w.title)}</p>
                        <p class="text-[11.5px] font-semibold text-[#6E6661] dark:text-[#BFB7B1]">Tác giả / Truyền thừa: ${esc(w.author)}</p>
                        <p class="text-[12.5px] leading-relaxed text-[#3D3530] dark:text-[#DFD8D3] pt-0.5">${esc(w.scope)}</p>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        list.innerHTML = `
          <div class="ios-card rounded-[24px] p-5 space-y-3.5">
            <h3 class="font-editorial text-[18px] font-bold">10 Tập Tuyển Tập Luận Giải Tử Vi Nam Phái</h3>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              ${HANDBOOK.appendixB.volumes.map(v => {
                const vKey = 'np-' + v.num;
                const isRead = !!state.readVols[vKey];
                return `
                  <div class="rounded-[16px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.06] dark:border-white/[0.08] flex flex-col justify-between gap-2">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-bold">Tập ${v.num}</span>
                      <button type="button" data-vol-read="${vKey}" aria-label="Đánh dấu đã đọc Nam Phái Tập ${v.num}"
                        class="w-5 h-5 rounded-full border flex items-center justify-center ${isRead ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-black/20 dark:border-white/25 text-transparent'}">
                        ${SVG_UI.check}
                      </button>
                    </div>
                    <div class="flex items-center gap-1">
                      <button type="button"
                        data-pdf-url="${esc(v.url)}"
                        data-pdf-title="Luận giải Tử Vi Nam Phái — Tập ${v.num}"
                        data-pdf-hint="Bộ 10 tập thực chiến thienco.net"
                        class="flex-1 h-8 rounded-full bg-[#8C2D3D] text-white text-[11px] font-semibold flex items-center justify-center gap-1 hover:bg-[#772432] transition-colors">
                        ${SVG_UI.pdf}
                        Đọc
                      </button>
                      <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" aria-label="Mở Drive"
                        class="w-8 h-8 rounded-full bg-black/[0.06] dark:bg-white/[0.1] flex items-center justify-center text-[#5C534E] dark:text-[#C4BCB7]">
                        ${SVG_UI.ext}
                      </a>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="ios-card rounded-[24px] p-5 space-y-3 article-prose">
            <h3 class="font-editorial text-[17px] font-bold text-[#8C2D3D] dark:text-[#E89AA9]">Chi tiết bộ Nam Phái &amp; Ghi chú kỹ thuật nguồn</h3>
            <ul class="space-y-3">
              ${HANDBOOK.appendixB.notes.map(n => `
                <li class="flex items-start gap-2.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#B3833E] mt-2.5 shrink-0"></span>
                  <span class="text-[13.5px] leading-relaxed">${formatBulletHTML(n)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        `;
      }
    }

    function getSheetPreviewMeta(type, idx) {
      if (idx < 0) return null;
      if (type === 'section') {
        const s = (HANDBOOK.sections || [])[idx];
        return s ? { title: s.title, sub: `Mảng ${s.num} / ${HANDBOOK.sections.length}`, art: ART_ASSETS.sections[s.num] } : null;
      }
      if (type === 'star') {
        const st = (HANDBOOK.stars || [])[idx];
        return st ? { title: st.header, sub: `Chính tinh #${st.num} · Hành ${st.primaryElement}`, art: ART_ASSETS.stars[st.num] } : null;
      }
      if (type === 'aux') {
        const ax = (HANDBOOK.auxStars || [])[idx];
        return ax ? { title: ax.name, sub: ax.group, art: ART_ASSETS.aux[ax.id] } : null;
      }
      if (type === 'palace') {
        const p = (HANDBOOK.palaces || [])[idx];
        return p ? { title: p.name, sub: `Cung ${p.num} · Trục ${p.axis}`, art: ART_ASSETS.palaces[p.id] } : null;
      }
      if (type === 'formation') {
        const fm = (HANDBOOK.formations || [])[idx];
        return fm ? { title: fm.name, sub: fm.kind === 'cat' ? 'Cát cách' : 'Hung cách', art: ART_ASSETS.formations[fm.id] } : null;
      }
      if (type === 'applied') {
        const ap = (HANDBOOK.appliedTopics || [])[idx];
        return ap ? { title: ap.name, sub: `Chuyên khảo ${ap.domainCode}`, art: null } : null;
      }
      if (type === 'glossary') {
        const gl = (HANDBOOK.glossary || [])[idx];
        return gl ? { title: gl.term, sub: gl.category, art: null } : null;
      }
      return null;
    }

    function buildSheetPrevNextCardsHtml(type, index) {
      const prev = getSheetPreviewMeta(type, index - 1);
      const next = getSheetPreviewMeta(type, index + 1);
      if (!prev && !next) return '';
      const renderCard = (item, targetIdx, isNext) => {
        if (!item) return '<div class="hidden sm:block"></div>';
        const thumbHtml = item.art
          ? `<div class="w-14 h-16 rounded-[11px] overflow-hidden shrink-0 bg-black/10 border border-black/[0.06] dark:border-white/[0.08]">${artImgTag(item.art, item.title, 'w-full h-full object-cover', false, true)}</div>`
          : '';
        return `
          <button type="button" data-open-type="${esc(type)}" data-open-idx="${targetIdx}"
            class="sheet-nav-card rounded-[18px] p-3 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.07] dark:border-white/[0.09] flex items-center gap-3 ${isNext ? 'text-right flex-row-reverse' : 'text-left'} w-full">
            ${thumbHtml}
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="text-[10.5px] font-bold uppercase tracking-wider ${isNext ? 'text-[#8C2D3D] dark:text-[#E89AA9]' : 'text-[#6E6661] dark:text-[#A49B96]'}">
                ${isNext ? 'Bài tiếp theo →' : '← Bài trước'}
              </div>
              <div class="font-editorial text-[14px] font-bold leading-snug line-clamp-2 text-[#1F1815] dark:text-[#F6F1EC]">${esc(item.title)}</div>
              <div class="text-[11px] text-[#6E6661] dark:text-[#A49B96] truncate">${esc(item.sub)}</div>
            </div>
          </button>
        `;
      };
      return `
        <div class="mt-6 pt-5 border-t border-black/[0.08] dark:border-white/[0.1] grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${renderCard(prev, index - 1, false)}
          ${renderCard(next, index + 1, true)}
        </div>
      `;
    }

    let lastSheetScrollTop = 0;

    function setSheetAaPopoverOpen(open) {
      const pop = document.getElementById('sheet-aa-popover');
      const btn = document.getElementById('sheet-aa-btn');
      if (!pop || !btn) return;
      pop.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function openSheet(type, index) {
      state.currentSheet = { type, index };
      const sheet = document.getElementById('article-sheet');
      const backdrop = document.getElementById('sheet-backdrop');
      const panel = document.getElementById('sheet-panel');
      const body = document.getElementById('sheet-body');
      const prog = document.getElementById('sheet-progress-bar');

      let itemId, badge, meta, contentHtml, listLen, prevText, nextText;
      if (type === 'section') {
        const s = HANDBOOK.sections[index];
        if (!s) return;
        itemId = s.id;
        badge = `Mảng ${s.num} / ${HANDBOOK.sections.length}`;
        meta = `${s.citations.length} trích dẫn nguồn`;
        contentHtml = `<h2 id="sheet-title" class="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">${esc(s.title)}</h2>` + renderSectionBodyHTML(s, true);
        listLen = HANDBOOK.sections.length;
        prevText = index > 0 ? `Mảng ${HANDBOOK.sections[index - 1].num}` : 'Đầu mục';
        nextText = index < listLen - 1 ? `Mảng ${HANDBOOK.sections[index + 1].num}` : 'Hết 8 mảng';
      } else if (type === 'palace') {
        resetCiteCounter();
        const p = (HANDBOOK.palaces || [])[index];
        if (!p) return;
        itemId = p.id;
        badge = `Cung ${p.num} / 12 · ${p.zoneLabel}`;
        meta = `Trục ${p.axis}`;
        const citLinks = p.citations.map(c => {
          const url = HANDBOOK.selectedUrls[String(c.vol)];
          if (!url) return `<li class="text-[12.5px]">${esc(c.ref)}</li>`;
          return `<li><button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="text-left inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8C2D3D] dark:text-[#F09BAD] hover:underline">
            ${SVG_UI.pdf} <span>${esc(c.ref)}</span>
          </button></li>`;
        }).join('');
        const palArt = ART_ASSETS.palaces[p.id];
        contentHtml = `
          ${palArt ? `<figure class="art-frame art-section-thumb rounded-[16px] shadow-sm mb-3.5">${artImgTag(palArt, p.name)}</figure>` : ''}
          <h2 id="sheet-title" class="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">${esc(p.name)}</h2>
          <p class="text-[13.5px] font-medium text-[#8A6126] dark:text-[#E2BC7D] mt-1">${esc(p.tagline)}</p>
          <div class="mt-4 space-y-3.5 text-[14.5px] leading-relaxed">
            <div class="kb-block kb-essence rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D] mb-1.5">Bản chất &amp; Phạm vi quản lý</h3>
              <p>${formatProseHTML(p.nature)}</p>
            </div>
            <div class="kb-block kb-cat rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">Tổ hợp Cát / Đắc cách &amp; Hung / Phá cách</h3>
              <p>${formatProseHTML(p.goodBad)}</p>
            </div>
            <div class="kb-block kb-cure rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-1.5">Trục đối xung &amp; Cung liên đới</h3>
              <p>${formatProseHTML(p.links)}</p>
            </div>
            <div class="kb-block kb-hung rounded-[18px] p-4 bg-rose-500/[0.06] dark:bg-rose-500/[0.1] border border-rose-500/20">
              <h3 class="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1.5">Bẫy luận đoán thực chiến &amp; Dị biệt nguồn</h3>
              <p>${formatProseHTML(p.traps)}</p>
            </div>
            <details class="cite-accordion rounded-[18px] p-4 bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.07]" ${state.compactCitations ? '' : 'open'}>
              <summary class="flex items-center justify-between gap-2 select-none">
                <span class="text-xs font-bold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Nguồn PDF đối chiếu (${p.citations.length} nhóm)</span>
                <span class="cite-acc-chev text-xs text-[#6E6661] dark:text-[#A49B96]">▾</span>
              </summary>
              <ul class="space-y-1.5 pt-2.5">${citLinks}</ul>
            </details>
          </div>
        `;
        listLen = HANDBOOK.palaces.length;
        prevText = index > 0 ? HANDBOOK.palaces[index - 1].name.replace('Cung ', '') : 'Đầu danh sách';
        nextText = index < listLen - 1 ? HANDBOOK.palaces[index + 1].name.replace('Cung ', '') : 'Hết 12 cung';
      } else if (type === 'formation') {
        resetCiteCounter();
        const fm = (HANDBOOK.formations || [])[index];
        if (!fm) return;
        itemId = fm.id;
        const isCat = fm.kind === 'cat';
        badge = `${isCat ? 'Cát cách' : 'Hung cách'} (${index + 1}/${HANDBOOK.formations.length})`;
        meta = fm.category;
        const citLinks = (fm.citations || []).map(c => {
          const url = HANDBOOK.selectedUrls[String(c.vol)];
          if (!url) return `<li class="text-[12.5px]">${esc(c.ref)}</li>`;
          return `<li><button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="text-left inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8C2D3D] dark:text-[#F09BAD] hover:underline">
            ${SVG_UI.pdf} <span>${esc(c.ref)}</span>
          </button></li>`;
        }).join('');
        contentHtml = `
          <div class="flex items-center gap-2 mb-1">
            <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isCat ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'}">
              ${isCat ? 'Cát cách kinh điển' : 'Hung cách & Cứu giải'}
            </span>
          </div>
          <h2 id="sheet-title" class="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">${esc(fm.name)}</h2>
          ${ART_ASSETS.formations[fm.id] ? `<figure class="art-frame art-section-thumb rounded-[16px] mt-3 shadow-sm">${artImgTag(ART_ASSETS.formations[fm.id], fm.name)}</figure>` : ''}
          <div class="mt-4 space-y-3.5 text-[14.5px] leading-relaxed">
            <div class="kb-block kb-essence rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D] mb-1.5">Cấu trúc &amp; Điều kiện thành cách</h3>
              <p>${formatProseHTML(fm.setup)}</p>
            </div>
            <div class="kb-block ${isCat ? 'kb-cat' : 'kb-hung'} rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider ${isCat ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'} mb-1.5">${isCat ? 'Biểu hiện Cát lợi &amp; Ứng dụng thực tế' : 'Hệ quả Hung hiểm &amp; Cơ chế kích hoạt'}</h3>
              <p>${formatProseHTML(fm.meaning)}</p>
            </div>
            <div class="kb-block ${isCat ? 'kb-hung' : 'kb-cure'} rounded-[18px] p-4 ${isCat ? 'bg-amber-500/[0.07] dark:bg-amber-500/[0.1] border border-amber-500/20' : 'bg-emerald-500/[0.07] dark:bg-emerald-500/[0.1] border border-emerald-500/20'}">
              <h3 class="text-xs font-bold uppercase tracking-wider ${isCat ? 'text-amber-800 dark:text-amber-300' : 'text-emerald-800 dark:text-emerald-300'} mb-1.5">${isCat ? 'Điều kiện Phá cách &amp; Bẫy luận đoán' : 'Điều kiện Cứu giải, Hóa giải &amp; Lưu ý nguồn'}</h3>
              <p>${formatProseHTML(fm.cureTrap)}</p>
            </div>
            <details class="cite-accordion rounded-[18px] p-4 bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.07]" ${state.compactCitations ? '' : 'open'}>
              <summary class="flex items-center justify-between gap-2 select-none">
                <span class="text-xs font-bold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Nguồn PDF đối chiếu (${(fm.citations || []).length} nhóm)</span>
                <span class="cite-acc-chev text-xs text-[#6E6661] dark:text-[#A49B96]">▾</span>
              </summary>
              <ul class="space-y-1.5 pt-2.5">${citLinks}</ul>
            </details>
          </div>
        `;
        listLen = HANDBOOK.formations.length;
        prevText = index > 0 ? HANDBOOK.formations[index - 1].name : 'Đầu danh sách';
        nextText = index < listLen - 1 ? HANDBOOK.formations[index + 1].name : `Hết ${listLen} cách cục`;
      } else if (type === 'glossary') {
        resetCiteCounter();
        const gl = (HANDBOOK.glossary || [])[index];
        if (!gl) return;
        itemId = gl.id;
        badge = gl.isPair ? `Cặp dễ nhầm · Chữ ${gl.letter}` : `Từ điển ${gl.letter} · ${gl.category}`;
        meta = gl.sourceType === '49 PDF' ? 'Nguồn chính: 49 Tập PDF Drive' : 'Nguồn: Tài liệu học phái uy tín';
        const isMastered = !!state.masteredGlossary[gl.id];
        contentHtml = `
          <div class="space-y-4 article-prose">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${gl.isPair ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : 'bg-[#8C2D3D]/12 text-[#8C2D3D] dark:text-[#E07A8E]'}">${gl.isPair ? 'Cặp dễ nhầm kinh điển' : esc(gl.category)}</span>
              <span class="px-2.5 py-1 rounded-full text-xs font-medium ${gl.sourceType === '49 PDF' ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' : 'bg-sky-500/12 text-sky-700 dark:text-sky-300'}">${esc(gl.sourceType)}</span>
            </div>
            <h2 class="font-editorial text-[24px] sm:text-[27px] font-bold tracking-tight leading-snug">${esc(gl.term)}</h2>
            <div class="kb-block kb-essence rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.045] warm-surface border border-black/[0.06] dark:border-white/[0.08]">
              <p class="text-[11px] font-bold uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D] mb-1">Định nghĩa ngắn gọn</p>
              <p class="text-[14.5px] font-medium leading-relaxed">${formatProseHTML(gl.shortDef)}</p>
            </div>
            <div class="space-y-2">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Phân tích chuẩn hóa &amp; Cơ chế</h3>
              <p class="text-[14.5px] leading-[1.78]">${formatProseHTML(gl.detail)}</p>
            </div>
            ${gl.distinction ? `
              <div class="kb-block kb-hung rounded-[18px] p-4 bg-amber-500/[0.08] border border-amber-500/25 space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">Điểm phân biệt cốt tử (Tránh nhầm lẫn)</p>
                <p class="text-[14px] leading-relaxed">${formatProseHTML(gl.distinction)}</p>
              </div>
            ` : ''}
            ${gl.example ? `
              <div class="kb-block kb-cat rounded-[18px] p-4 bg-emerald-500/[0.07] border border-emerald-500/20 space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Ví dụ ứng dụng thực chiến</p>
                <p class="text-[14px] leading-relaxed">${formatProseHTML(gl.example)}</p>
              </div>
            ` : ''}
            <div class="pt-2">
              <button type="button" data-gl-master="${esc(gl.id)}"
                class="w-full sm:w-auto px-5 h-10 rounded-[14px] text-xs font-semibold transition-colors ${isMastered ? 'bg-emerald-600 text-white' : 'bg-[#8C2D3D] text-white'}">
                ${isMastered ? '✓ Đã thuộc thuật ngữ này' : 'Đánh dấu đã thuộc ✓'}
              </button>
            </div>
          </div>
        `;
        listLen = HANDBOOK.glossary.length;
        prevText = index > 0 ? HANDBOOK.glossary[index - 1].term : 'Đầu từ điển';
        nextText = index < listLen - 1 ? HANDBOOK.glossary[index + 1].term : 'Hết từ điển';
      } else if (type === 'applied') {
        resetCiteCounter();
        const ap = (HANDBOOK.appliedTopics || [])[index];
        if (!ap) return;
        itemId = ap.id;
        const dCls = ap.domain === 'health'
          ? 'bg-teal-500/12 text-teal-700 dark:text-teal-300'
          : ap.domain === 'finance'
            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
            : 'bg-rose-500/12 text-rose-700 dark:text-rose-300';
        badge = `Ứng dụng ${ap.domainCode} (${ap.num}/${HANDBOOK.appliedTopics.length})`;
        meta = ap.domainLabel;
        const citLinks = (ap.citations || []).map(c => {
          const url = c.vol ? HANDBOOK.selectedUrls[String(c.vol)] : '';
          if (!url) return `<li class="text-[12.5px]">${esc(c.ref)}</li>`;
          return `<li><button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="text-left inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8C2D3D] dark:text-[#F09BAD] hover:underline">
            ${SVG_UI.pdf} <span>${esc(c.ref)}</span>
          </button></li>`;
        }).join('');
        contentHtml = `
          <div class="flex items-center gap-2 mb-1">
            <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${dCls}">
              Chuyên khảo ${ap.domainCode} · ${esc(ap.domainLabel)}
            </span>
          </div>
          <h2 id="sheet-title" class="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">${esc(ap.name)}</h2>
          <div class="mt-4 space-y-3.5 text-[14.5px] leading-relaxed">
            <div class="kb-block kb-essence rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D] mb-1.5">${esc(ap.comboLabel)}</h3>
              <p>${formatProseHTML(ap.combo)}</p>
            </div>
            <div class="kb-block kb-cure rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-1.5">${esc(ap.mechLabel)}</h3>
              <p>${formatProseHTML(ap.mechanism)}</p>
            </div>
            <details class="cite-accordion rounded-[18px] p-4 bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.07]" ${state.compactCitations ? '' : 'open'}>
              <summary class="flex items-center justify-between gap-2 select-none">
                <span class="text-xs font-bold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Nguồn PDF gốc (${(ap.citations || []).length} nhóm)</span>
                <span class="cite-acc-chev text-xs text-[#6E6661] dark:text-[#A49B96]">▾</span>
              </summary>
              <ul class="space-y-1.5 pt-2.5">${citLinks}</ul>
            </details>
          </div>
        `;
        listLen = HANDBOOK.appliedTopics.length;
        prevText = index > 0 ? HANDBOOK.appliedTopics[index - 1].name : 'Đầu danh sách';
        nextText = index < listLen - 1 ? HANDBOOK.appliedTopics[index + 1].name : 'Hết 25 chuyên đề';
      } else if (type === 'aux') {
        resetCiteCounter();
        const ax = (HANDBOOK.auxStars || [])[index];
        if (!ax) return;
        itemId = ax.id;
        badge = `${ax.group} (${index + 1}/${HANDBOOK.auxStars.length})`;
        meta = ax.element;
        const citLinks = ax.citations.map(c => {
          const url = HANDBOOK.selectedUrls[String(c.vol)];
          if (!url) return `<li class="text-[12.5px]">${esc(c.ref)}</li>`;
          return `<li><button type="button" data-pdf-url="${esc(url)}" data-pdf-title="Tuyển tập Tử Vi chọn lọc — Tập ${c.vol}" data-pdf-hint="${esc(c.ref)}"
            class="text-left inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8C2D3D] dark:text-[#F09BAD] hover:underline">
            ${SVG_UI.pdf} <span>${esc(c.ref)}</span>
          </button></li>`;
        }).join('');
        const auxArt = ART_ASSETS.aux[ax.id];
        contentHtml = `
          <h2 id="sheet-title" class="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">${esc(ax.name)}</h2>
          <p class="text-[13.5px] font-medium text-[#8A6126] dark:text-[#E2BC7D] mt-1">${esc(ax.tagline)}</p>
          ${auxArt ? `<figure class="art-frame art-star-portrait max-w-[240px] mx-auto rounded-[18px] my-3 shadow-md">${artImgTag(auxArt, ax.name)}</figure>` : ''}
          <div class="mt-4 space-y-3.5 text-[14.5px] leading-relaxed">
            <div class="kb-block kb-essence rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#8A6126] dark:text-[#E2BC7D] mb-1.5">Ngũ hành &amp; Bản chất cốt lõi</h3>
              <p>${formatProseHTML(ax.nature)}</p>
            </div>
            <div class="kb-block kb-cat rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">Đắc/Hãm &amp; Cách cục trọng yếu</h3>
              <p>${formatProseHTML(ax.positions)}</p>
            </div>
            <div class="kb-block kb-cure rounded-[18px] p-4 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07]">
              <h3 class="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-1.5">Biến hóa qua các cung trọng yếu</h3>
              <p>${formatProseHTML(ax.palaces)}</p>
            </div>
            <div class="kb-block kb-hung rounded-[18px] p-4 bg-rose-500/[0.06] dark:bg-rose-500/[0.1] border border-rose-500/20">
              <h3 class="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1.5">Mặt trái, Bẫy luận đoán &amp; Dị biệt nguồn</h3>
              <p>${formatProseHTML(ax.traps)}</p>
            </div>
            <details class="cite-accordion rounded-[18px] p-4 bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.07]" ${state.compactCitations ? '' : 'open'}>
              <summary class="flex items-center justify-between gap-2 select-none">
                <span class="text-xs font-bold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96]">Nguồn PDF đối chiếu (${ax.citations.length} nhóm)</span>
                <span class="cite-acc-chev text-xs text-[#6E6661] dark:text-[#A49B96]">▾</span>
              </summary>
              <ul class="space-y-1.5 pt-2.5">${citLinks}</ul>
            </details>
          </div>
        `;
        listLen = HANDBOOK.auxStars.length;
        prevText = index > 0 ? HANDBOOK.auxStars[index - 1].name : 'Đầu danh sách';
        nextText = index < listLen - 1 ? HANDBOOK.auxStars[index + 1].name : 'Hết 12 nhóm';
      } else {
        const st = HANDBOOK.stars[index];
        if (!st) return;
        itemId = st.id;
        badge = `Chính tinh ${st.num} / 14`;
        meta = st.primaryElement ? `Hành ${st.primaryElement}` : '';
        const starArt = ART_ASSETS.stars[st.num];
        const starArtHtml = starArt
          ? `<figure class="art-frame art-star-portrait max-w-[240px] mx-auto rounded-[18px] my-3 shadow-md">${artImgTag(starArt, st.header)}</figure>`
          : '';
        contentHtml = `<h2 id="sheet-title" class="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">${esc(st.header)}</h2>` + starArtHtml + renderStarBodyHTML(st);
        listLen = HANDBOOK.stars.length;
        prevText = index > 0 ? HANDBOOK.stars[index - 1].name : 'Đầu danh sách';
        nextText = index < listLen - 1 ? HANDBOOK.stars[index + 1].name : 'Hết 14 sao';
      }

      document.getElementById('sheet-badge').textContent = badge;
      document.getElementById('sheet-meta').textContent = meta;
      const existingNote = (state.notes && state.notes[itemId] && state.notes[itemId].text) ? state.notes[itemId].text : '';
      const itemHls = (state.highlights || []).filter(h => h.itemId === itemId);
      const noteCardHtml = `
        <div id="sheet-note-wrap" class="mt-6 pt-5 border-t border-black/[0.08] dark:border-white/[0.1] space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <label for="sheet-note-input" class="text-xs font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E89AA9]">Ghi chú &amp; Trích dẫn hay</label>
            <div class="flex items-center gap-2">
              <button type="button" data-save-selection-hl="${esc(itemId)}" class="px-2.5 h-7 rounded-full bg-amber-500/15 text-amber-900 dark:text-amber-200 text-[11px] font-semibold hover:bg-amber-500/25 transition-colors">✦ Lưu đoạn đang bôi đen</button>
              <span id="sheet-note-status" class="text-[11px] text-muted">${existingNote ? 'Đã lưu cục bộ' : 'Tự động lưu'}</span>
            </div>
          </div>
          <div id="sheet-item-hls" class="space-y-1.5 ${itemHls.length ? '' : 'hidden'}">
            ${itemHls.map(h => `
              <div class="flex items-start justify-between gap-2 p-2.5 rounded-[12px] bg-amber-500/[0.08] border border-amber-500/25 text-[12.5px]">
                <span class="italic text-[#3D3530] dark:text-[#DFD8D3]">“${esc(h.text)}”</span>
                <button type="button" data-remove-hl="${esc(h.id)}" aria-label="Xóa trích dẫn" class="text-xs text-muted hover:text-rose-600 shrink-0 px-1">✕</button>
              </div>
            `).join('')}
          </div>
          <textarea id="sheet-note-input" data-note-item-id="${esc(itemId)}" rows="3" maxlength="4000" placeholder="Ghi lại chiêm nghiệm, ví dụ lá số thực tế hoặc điểm cần nhớ..." class="w-full rounded-[14px] p-3 text-[13.5px] leading-relaxed bg-[#FAF7F2] dark:bg-white/[0.05] warm-surface border border-black/[0.08] dark:border-white/[0.12] outline-none focus:ring-2 focus:ring-[#8C2D3D]/35 resize-y">${esc(existingNote)}</textarea>
        </div>
      `;
      stopSheetTts();
      const findBar = document.getElementById('sheet-find-bar');
      const findInp = document.getElementById('sheet-find-input');
      if (findBar) findBar.classList.add('hidden');
      if (findInp) findInp.value = '';
      sheetFindMarks = [];
      sheetFindCur = -1;

      setSheetAaPopoverOpen(false);
      sheet.classList.remove('sheet-chrome-hidden');
      const prevNextCardsHtml = buildSheetPrevNextCardsHtml(type, index);
      body.innerHTML = contentHtml + noteCardHtml + prevNextCardsHtml;
      buildSheetTocAndReadTime(body, meta);
      prefetchNextSheetArt(type, index);
      const savedTop = (state.scrollPos && state.scrollPos[itemId]) ? state.scrollPos[itemId] : 0;
      body.scrollTop = savedTop;
      lastSheetScrollTop = savedTop;
      const maxScroll = body.scrollHeight - body.clientHeight;
      if (prog) prog.style.width = (maxScroll > 0 ? Math.min(100, Math.round((savedTop / maxScroll) * 100)) : 0) + '%';
      const topBtn = document.getElementById('sheet-top-btn');
      if (topBtn) topBtn.classList.toggle('hidden', savedTop < 320);

      const prevBtn = document.getElementById('sheet-prev-btn');
      const nextBtn = document.getElementById('sheet-next-btn');
      prevBtn.disabled = index <= 0;
      nextBtn.disabled = index >= listLen - 1;
      document.getElementById('sheet-prev-label').textContent = prevText;
      document.getElementById('sheet-next-label').textContent = nextText;

      syncSheetActionButtons(itemId);
      const recInfo = getItemMetaById(itemId);
      if (recInfo) recordRecent(type, index, itemId, recInfo.badge, recInfo.title);

      panel.style.transform = '';
      sheet.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        panel.classList.remove('translate-y-full', 'sm:translate-y-8');
      });
    }

    function syncSheetActionButtons(itemId) {
      const isRead = !!state.readCore[itemId];
      const isBm = !!state.bookmarks[itemId];
      const readBtn = document.getElementById('sheet-read-btn');
      const readLabel = document.getElementById('sheet-read-label');
      const bmBtn = document.getElementById('sheet-bookmark-btn');
      const bmIcon = document.getElementById('sheet-bookmark-icon');

      if (readBtn && readLabel) {
        readBtn.className = 'h-9 px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ' +
          (isRead ? 'bg-emerald-600 text-white' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]');
        readLabel.textContent = isRead ? 'Đã đọc' : 'Đánh dấu';
      }
      if (bmBtn && bmIcon) {
        bmBtn.className = 'w-9 h-9 rounded-full flex items-center justify-center transition-colors ' +
          (isBm ? 'bg-[#8C2D3D]/15 text-[#8C2D3D] dark:text-[#E07A8E]' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6661] dark:text-[#A49B96]');
        bmIcon.classList.toggle('fill-current', isBm);
      }
    }

    function closeSheet() {
      const sheet = document.getElementById('article-sheet');
      const backdrop = document.getElementById('sheet-backdrop');
      const panel = document.getElementById('sheet-panel');
      panel.style.transform = '';
      backdrop.classList.add('opacity-0');
      panel.classList.add('translate-y-full', 'sm:translate-y-8');
      document.body.style.overflow = '';
      setSheetAaPopoverOpen(false);
      if (sheet) sheet.classList.remove('sheet-chrome-hidden');
      lastSheetScrollTop = 0;
      stopSheetTts();
      clearSheetFindHighlights();
      if (typeof setFocusReader === 'function') setFocusReader(false, true);
      setTimeout(() => {
        sheet.classList.add('hidden');
        state.currentSheet = null;
      }, 250);
    }

    function openModal(sheetId, backdropId, panelId, focusId) {
      const s = document.getElementById(sheetId);
      const b = document.getElementById(backdropId);
      const p = document.getElementById(panelId);
      s.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        b.classList.remove('opacity-0');
        p.classList.remove('translate-y-full', 'sm:translate-y-8', 'sm:translate-y-6');
      });
      if (focusId) setTimeout(() => document.getElementById(focusId)?.focus(), 100);
    }

    function closeModal(sheetId, backdropId, panelId) {
      const s = document.getElementById(sheetId);
      const b = document.getElementById(backdropId);
      const p = document.getElementById(panelId);
      b.classList.add('opacity-0');
      p.classList.add('translate-y-full', 'sm:translate-y-8');
      document.body.style.overflow = '';
      setTimeout(() => s.classList.add('hidden'), 230);
    }

    const SEARCH_CATEGORIES = [
      { key: 'all', label: 'Tất cả', kinds: null },
      { key: 'stars', label: 'Chính & Phụ tinh', kinds: ['star', 'aux'] },
      { key: 'tuhoa_palace', label: 'Tứ Hóa & 12 Cung', kinds: ['tuhoa', 'palace', 'axis'] },
      { key: 'sections', label: '8 Mảng', kinds: ['section'] },
      { key: 'practice', label: 'Cách cục, Vận hạn & Lab', kinds: ['formation', 'timing', 'tab', 'lab'] },
      { key: 'applied', label: 'Ứng dụng F·G·H', kinds: ['applied', 'applied_meta'] },
      { key: 'glossary', label: 'Từ điển A–Z', kinds: ['glossary'] },
      { key: 'schools', label: '4 Học phái', kinds: ['school'] },
      { key: 'starter', label: 'Nhập môn & 3 Vòng', kinds: ['starter', 'ring'] },
      { key: 'pdf', label: '49 Tập PDF', kinds: ['pdf'] },
    ];

    function renderSearchFilterPills(countsMap) {
      const wrap = document.getElementById('search-filter-pills');
      if (!wrap) return;
      wrap.innerHTML = SEARCH_CATEGORIES.map(cat => {
        const active = state.searchCat === cat.key;
        const cnt = countsMap ? countsMap[cat.key] : null;
        const cntText = cnt !== null && cnt !== undefined ? ` (${cnt})` : '';
        return `
          <button type="button" data-search-cat="${cat.key}"
            class="shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${active ? 'bg-[#8C2D3D] text-white shadow-sm' : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#5C534E] dark:text-[#C4BCB7]'}">
            ${esc(cat.label)}${cntText}
          </button>
        `;
      }).join('');
    }

    function runGlobalSearch(rawQuery) {
      const container = document.getElementById('global-search-results');
      const q = stripDiacritics(rawQuery.trim());
      if (!q) {
        renderSearchFilterPills(null);
        container.innerHTML = `<p class="text-xs text-[#6E6661] dark:text-[#A49B96] text-muted text-center py-8">Nhập từ khóa (có dấu hoặc không dấu) để tìm xuyên suốt 8 Mảng, 14 Chính tinh, Phụ tinh, 10 Can, 12 Cung, 32 Cách cục, 25 Ứng dụng F·G·H và 49 Tập PDF.</p>`;
        return;
      }

      const allMatches = [];
      for (let i = 0; i < SEARCH_INDEX.length; i++) {
        const entry = SEARCH_INDEX[i];
        if (!entry.hay.includes(q)) continue;
        let snippet = entry.snippet;
        if (entry.bullets) {
          const hit = entry.bullets.find(b => b.norm.includes(q));
          if (hit) snippet = hit.raw;
        }
        allMatches.push({ entry, snippet });
      }

      const countsMap = { all: allMatches.length };
      SEARCH_CATEGORIES.forEach(cat => {
        if (cat.kinds) {
          countsMap[cat.key] = allMatches.filter(m => cat.kinds.includes(m.entry.kind)).length;
        }
      });
      renderSearchFilterPills(countsMap);

      const activeCat = SEARCH_CATEGORIES.find(c => c.key === state.searchCat) || SEARCH_CATEGORIES[0];
      const filtered = activeCat.kinds
        ? allMatches.filter(m => activeCat.kinds.includes(m.entry.kind))
        : allMatches;
      const shown = filtered.slice(0, 40);

      if (shown.length === 0) {
        container.innerHTML = `<p class="text-sm text-[#6E6661] dark:text-[#A49B96] text-center py-8">Không tìm thấy kết quả cho "<strong>${esc(rawQuery)}</strong>" trong mục <strong>${esc(activeCat.label)}</strong>.</p>`;
        return;
      }

      container.innerHTML = `
        <p class="text-[11px] font-semibold uppercase tracking-wider text-[#6E6661] dark:text-[#A49B96] px-1">Hiển thị ${shown.length}/${filtered.length} kết quả${activeCat.key !== 'all' ? ' · ' + esc(activeCat.label) : ''}</p>
        ${shown.map(({ entry: r, snippet }) => r.kind === 'pdf' ? `
          <div class="rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#B3833E] dark:text-[#E2BC7D]">${esc(r.badge)}</span>
              <button type="button"
                data-pdf-url="${esc(r.url)}"
                data-pdf-title="${esc(r.pdfTitle)}"
                data-pdf-hint="${esc(r.pdfHint)}"
                data-close-search="1"
                class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#8C2D3D] text-white inline-flex items-center gap-1">
                ${SVG_UI.pdf} Đọc PDF
              </button>
            </div>
            <p class="text-[13.5px] font-semibold leading-snug">${highlightMatch(r.title, rawQuery)}</p>
            <p class="text-[12px] text-[#5C534E] dark:text-[#BDB5B0] line-clamp-2">${highlightMatch(snippet, rawQuery)}</p>
          </div>
        ` : `
          <button type="button" data-search-open="${esc(r.kind)}" data-search-idx="${esc(r.idx)}"
            class="w-full text-left rounded-[16px] p-3.5 bg-[#FAF7F2] dark:bg-white/[0.04] warm-surface border border-black/[0.05] dark:border-white/[0.07] hover:border-[#8C2D3D]/40 transition-colors space-y-1">
            <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#8C2D3D] dark:text-[#E07A8E]">${esc(r.badge)}</span>
            <p class="text-[13.5px] font-semibold leading-snug">${highlightMatch(r.title, rawQuery)}</p>
            <p class="text-[12px] text-[#5C534E] dark:text-[#BDB5B0] line-clamp-2">${highlightMatch(snippet, rawQuery)}</p>
          </button>
        `).join('')}
      `;
    }

    function initEvents() {
      document.getElementById('brand-home-btn').addEventListener('click', () => switchTab('overview'));
      document.getElementById('sidebar-home-btn')?.addEventListener('click', () => switchTab('overview'));
      document.getElementById('sidebar-search-btn')?.addEventListener('click', () => {
        openModal('search-sheet', 'search-backdrop', 'search-panel', 'global-search-input');
        runGlobalSearch(document.getElementById('global-search-input').value);
      });
      document.getElementById('sidebar-theme-btn')?.addEventListener('click', () => {
        document.getElementById('theme-cycle-btn').click();
      });
      document.getElementById('sidebar-settings-btn')?.addEventListener('click', () => {
        document.getElementById('open-settings-btn').click();
      });

      document.querySelectorAll('.nav-tab, .side-tab').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      document.getElementById('open-search-btn').addEventListener('click', () => {
        openModal('search-sheet', 'search-backdrop', 'search-panel', 'global-search-input');
        runGlobalSearch(document.getElementById('global-search-input').value);
      });
      document.getElementById('hero-search-btn').addEventListener('click', () => {
        openModal('search-sheet', 'search-backdrop', 'search-panel', 'global-search-input');
        runGlobalSearch(document.getElementById('global-search-input').value);
      });
      document.getElementById('theme-cycle-btn').addEventListener('click', () => {
        const order = ['light', 'sepia', 'warm-dim', 'dark'];
        const labels = { light: 'Chế độ Sáng', sepia: 'Chế độ Giấy Dó cổ', 'warm-dim': 'Chế độ Đọc đêm (Ánh nến)', dark: 'Chế độ Tối' };
        state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
        applyTheme();
        saveState();
        showToast(labels[state.theme]);
      });
      document.getElementById('open-settings-btn').addEventListener('click', () => {
        document.getElementById('reset-confirm-box').classList.add('hidden');
        openModal('settings-sheet', 'settings-backdrop', 'settings-panel');
      });
      document.getElementById('overview-open-settings-btn').addEventListener('click', () => {
        document.getElementById('reset-confirm-box').classList.add('hidden');
        openModal('settings-sheet', 'settings-backdrop', 'settings-panel');
      });
      document.getElementById('clear-recent-btn').addEventListener('click', () => {
        state.recentItems = [];
        saveState();
        renderRecentStrip();
        showToast('Đã xóa lịch sử vừa xem');
      });

      document.getElementById('local-pdf-input').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (state.activeBlobUrl) URL.revokeObjectURL(state.activeBlobUrl);
        state.activeBlobUrl = URL.createObjectURL(file);
        openPdfReader(file.name, state.activeBlobUrl, `File PDF từ thiết bị (${(file.size / 1048576).toFixed(1)} MB)`);
        e.target.value = '';
      });

      document.getElementById('pdf-close-btn').addEventListener('click', closePdfReader);
      document.getElementById('pdf-backdrop').addEventListener('click', closePdfReader);

      document.getElementById('sheet-close-btn').addEventListener('click', closeSheet);
      document.getElementById('sheet-backdrop').addEventListener('click', closeSheet);
      document.getElementById('sheet-prev-btn').addEventListener('click', () => {
        if (state.currentSheet && state.currentSheet.index > 0) {
          openSheet(state.currentSheet.type, state.currentSheet.index - 1);
        }
      });
      function getCurrentSheetItem() {
        if (!state.currentSheet) return null;
        const { type, index } = state.currentSheet;
        if (type === 'section') return HANDBOOK.sections[index];
        if (type === 'aux') return (HANDBOOK.auxStars || [])[index];
        if (type === 'palace') return (HANDBOOK.palaces || [])[index];
        if (type === 'formation') return (HANDBOOK.formations || [])[index];
        if (type === 'applied') return (HANDBOOK.appliedTopics || [])[index];
        if (type === 'glossary') return (HANDBOOK.glossary || [])[index];
        return HANDBOOK.stars[index];
      }
      document.getElementById('sheet-next-btn').addEventListener('click', () => {
        if (!state.currentSheet) return;
        const t = state.currentSheet.type;
        const max = t === 'section' ? HANDBOOK.sections.length - 1
          : t === 'aux' ? (HANDBOOK.auxStars || []).length - 1
          : t === 'palace' ? (HANDBOOK.palaces || []).length - 1
          : t === 'formation' ? (HANDBOOK.formations || []).length - 1
          : t === 'applied' ? (HANDBOOK.appliedTopics || []).length - 1
          : t === 'glossary' ? Math.max(0, (HANDBOOK.glossary || []).length - 1)
          : HANDBOOK.stars.length - 1;
        if (state.currentSheet.index < max) {
          openSheet(t, state.currentSheet.index + 1);
        }
      });

      function stepFontScale(delta) {
        const order = ['sm', 'md', 'lg', 'xl'];
        const labels = { sm: 'Cỡ chữ: Nhỏ (15px)', md: 'Cỡ chữ: Vừa (16.5px)', lg: 'Cỡ chữ: Lớn (18.5px)', xl: 'Cỡ chữ: Rất lớn (20.5px)' };
        const nextIdx = Math.max(0, Math.min(order.length - 1, order.indexOf(state.fontScale) + delta));
        if (order[nextIdx] === state.fontScale) return;
        state.fontScale = order[nextIdx];
        applyFontScale();
        saveState();
        showToast(labels[state.fontScale]);
      }
      document.getElementById('sheet-font-dec')?.addEventListener('click', () => stepFontScale(-1));
      document.getElementById('sheet-font-inc')?.addEventListener('click', () => stepFontScale(1));
      document.getElementById('sheet-font-family-btn')?.addEventListener('click', () => {
        state.fontFamily = state.fontFamily === 'serif' ? 'sans' : 'serif';
        applyFontFamily();
        saveState();
        showToast(state.fontFamily === 'serif' ? 'Kiểu chữ: Có chân (Lora Serif)' : 'Kiểu chữ: Không chân (Sans)');
      });
      document.getElementById('sheet-cite-toggle-btn')?.addEventListener('click', () => {
        state.compactCitations = !state.compactCitations;
        applyCompactCitationsUI();
        saveState();
        markDirty('sections', 'stars', 'practice', 'library');
        renderActiveTabIfDirty();
        if (state.currentSheet) openSheet(state.currentSheet.type, state.currentSheet.index);
        showToast(state.compactCitations ? 'Đã bật Đọc gọn (ẩn trích dẫn thành số mũ)' : 'Đã hiện toàn văn trích dẫn trong bài');
      });
      document.getElementById('sheet-warm-btn')?.addEventListener('click', () => {
        state.theme = state.theme === 'warm-dim' ? 'light' : 'warm-dim';
        applyTheme();
        saveState();
        showToast(state.theme === 'warm-dim' ? 'Đã bật Chế độ Đọc đêm (Ánh nến)' : 'Đã chuyển Chế độ Sáng');
      });
      // === Package 2 (v2026.12.27.18): Focus Reader Mode + Skeleton Sync + Lightbox 2K ===
      let isFocusReader = false;
      function setFocusReader(active, silent = false) {
        isFocusReader = Boolean(active);
        const sheet = document.getElementById('article-sheet');
        const btn = document.getElementById('sheet-focus-btn');
        const lbl = document.getElementById('sheet-focus-label');
        if (sheet) sheet.classList.toggle('focus-mode', isFocusReader);
        if (btn) btn.classList.toggle('is-active', isFocusReader);
        if (lbl) lbl.textContent = isFocusReader ? 'Thu gọn' : 'Tập trung';
        if (!silent) {
          showToast(isFocusReader ? 'Đã bật Chế độ Đọc tập trung toàn màn hình' : 'Đã thoát Chế độ Đọc tập trung');
        }
      }
      function toggleFocusReader() {
        setFocusReader(!isFocusReader);
      }
      window.toggleFocusReader = toggleFocusReader;
      window.setFocusReader = setFocusReader;

      document.getElementById('sheet-focus-btn')?.addEventListener('click', toggleFocusReader);

      function syncArtFrames(root) {
        const scope = root && root.querySelectorAll ? root : document;
        scope.querySelectorAll('.art-frame').forEach((frame) => {
          const img = frame.querySelector('img');
          if (!img) return;
          if (img.complete && img.naturalWidth > 0) {
            img.classList.add('is-loaded');
            frame.classList.add('art-loaded');
          } else {
            img.addEventListener('load', () => {
              img.classList.add('is-loaded');
              frame.classList.add('art-loaded');
            }, { once: true });
            img.addEventListener('error', () => {
              frame.classList.add('art-loaded');
            }, { once: true });
          }
          // Mark standalone figures (not inside navigation cards/buttons) as zoomable
          const isCardTrigger = Boolean(frame.closest('button[data-open-type], a, .no-lightbox'));
          if (frame.tagName === 'FIGURE' && !isCardTrigger) {
            frame.classList.add('is-zoomable');
          }
        });
      }
      window.syncArtFrames = syncArtFrames;
      syncArtFrames(document);
      if (typeof MutationObserver !== 'undefined') {
        const artObs = new MutationObserver((muts) => {
          for (const m of muts) {
            if (m.addedNodes && m.addedNodes.length) {
              syncArtFrames(m.target);
            }
          }
        });
        artObs.observe(document.body, { childList: true, subtree: true });
      }

      // Lightbox 2K Controller
      const lbState = {
        open: false,
        items: [],
        index: 0,
        scale: 1,
        tx: 0,
        ty: 0,
        dragging: false,
        dragStartX: 0,
        dragStartY: 0,
        dragBaseX: 0,
        dragBaseY: 0,
        pinchDist: 0,
        pinchBaseScale: 1,
        touchSwipeX: 0,
        touchSwipeY: 0,
        lastTapTime: 0
      };

      function applyLightboxTransform(instant = false) {
        const img = document.getElementById('art-lightbox-img');
        const resetBtn = document.getElementById('art-lb-zoom-reset');
        if (!img) return;
        if (lbState.scale <= 1.01) {
          lbState.scale = 1;
          lbState.tx = 0;
          lbState.ty = 0;
        } else {
          const maxPanX = Math.max(120, (window.innerWidth || 900) * 0.45 * (lbState.scale - 1));
          const maxPanY = Math.max(100, (window.innerHeight || 700) * 0.45 * (lbState.scale - 1));
          lbState.tx = Math.max(-maxPanX, Math.min(maxPanX, lbState.tx));
          lbState.ty = Math.max(-maxPanY, Math.min(maxPanY, lbState.ty));
        }
        img.classList.toggle('is-zoomed', lbState.scale > 1.01);
        img.classList.toggle('is-dragging', Boolean(instant));
        img.style.transform = `translate3d(${lbState.tx}px, ${lbState.ty}px, 0) scale(${lbState.scale})`;
        if (resetBtn) resetBtn.textContent = Math.round(lbState.scale * 100) + '%';
      }

      function setLightboxZoom(nextScale) {
        lbState.scale = Math.max(1, Math.min(4, Number(nextScale) || 1));
        applyLightboxTransform(false);
      }

      function renderLightboxSlide() {
        const item = lbState.items[lbState.index];
        if (!item) return;
        const img = document.getElementById('art-lightbox-img');
        const titleEl = document.getElementById('art-lightbox-title');
        const counterEl = document.getElementById('art-lightbox-counter');
        const prevBtn = document.getElementById('art-lb-prev');
        const nextBtn = document.getElementById('art-lb-next');
        lbState.scale = 1;
        lbState.tx = 0;
        lbState.ty = 0;
        if (img) {
          img.src = item.src;
          img.alt = item.alt || 'Minh họa Tử Vi 2K';
        }
        if (titleEl) titleEl.textContent = item.alt || 'Minh họa ấn phẩm 2K';
        const multi = lbState.items.length > 1;
        if (counterEl) {
          counterEl.textContent = `${lbState.index + 1} / ${lbState.items.length}`;
          counterEl.classList.toggle('hidden', !multi);
        }
        if (prevBtn) prevBtn.classList.toggle('hidden', !multi);
        if (nextBtn) nextBtn.classList.toggle('hidden', !multi);
        applyLightboxTransform(false);
      }

      function openArtLightbox(src, alt, items, startIndex = 0) {
        const modal = document.getElementById('art-lightbox');
        if (!modal || !src) return;
        lbState.items = Array.isArray(items) && items.length ? items : [{ src, alt: alt || '' }];
        lbState.index = Math.max(0, Math.min(lbState.items.length - 1, startIndex || 0));
        lbState.open = true;
        renderLightboxSlide();
        modal.classList.remove('hidden');
        requestAnimationFrame(() => {
          modal.classList.remove('opacity-0');
        });
      }

      function closeArtLightbox() {
        const modal = document.getElementById('art-lightbox');
        if (!modal || !lbState.open) return;
        lbState.open = false;
        modal.classList.add('opacity-0');
        setTimeout(() => {
          if (!lbState.open) modal.classList.add('hidden');
        }, 220);
      }

      function stepArtLightbox(delta) {
        if (!lbState.open || lbState.items.length <= 1) return;
        lbState.index = (lbState.index + delta + lbState.items.length) % lbState.items.length;
        renderLightboxSlide();
      }

      window.openArtLightbox = openArtLightbox;
      window.closeArtLightbox = closeArtLightbox;
      window.setLightboxZoom = setLightboxZoom;

      // Delegated click to open Lightbox on any non-card .art-frame
      document.addEventListener('click', (e) => {
        const frame = e.target && e.target.closest ? e.target.closest('figure.art-frame') : null;
        if (!frame) return;
        if (frame.closest('button[data-open-type], a, .no-lightbox')) return;
        const img = frame.querySelector('img');
        if (!img || !img.getAttribute('src')) return;
        e.preventDefault();
        e.stopPropagation();
        const scope = frame.closest('#sheet-body') || frame.closest('section[id^="tab-"]') || document;
        const frames = Array.from(scope.querySelectorAll('figure.art-frame')).filter((f) => {
          if (f.closest('button[data-open-type], a, .no-lightbox')) return false;
          const im = f.querySelector('img');
          return Boolean(im && im.getAttribute('src') && f.style.display !== 'none');
        });
        const items = frames.map((f) => {
          const im = f.querySelector('img');
          return { src: (im.dataset && im.dataset.fullSrc) || im.currentSrc || im.src, alt: im.alt || '' };
        });
        const idx = Math.max(0, frames.indexOf(frame));
        openArtLightbox((img.dataset && img.dataset.fullSrc) || img.currentSrc || img.src, img.alt || '', items, idx);
      });

      document.getElementById('art-lb-close')?.addEventListener('click', closeArtLightbox);
      document.getElementById('art-lb-prev')?.addEventListener('click', (e) => { e.stopPropagation(); stepArtLightbox(-1); });
      document.getElementById('art-lb-next')?.addEventListener('click', (e) => { e.stopPropagation(); stepArtLightbox(1); });
      document.getElementById('art-lb-zoom-in')?.addEventListener('click', () => {
        const steps = [1, 1.75, 2.5, 3.5];
        const next = steps.find((s) => s > lbState.scale + 0.05) || 4;
        setLightboxZoom(next);
      });
      document.getElementById('art-lb-zoom-out')?.addEventListener('click', () => {
        const steps = [3.5, 2.5, 1.75, 1];
        const next = steps.find((s) => s < lbState.scale - 0.05) || 1;
        setLightboxZoom(next);
      });
      document.getElementById('art-lb-zoom-reset')?.addEventListener('click', () => setLightboxZoom(1));

      const lbStage = document.getElementById('art-lightbox-stage');
      const lbImg = document.getElementById('art-lightbox-img');

      lbStage?.addEventListener('click', (e) => {
        if (e.target === lbStage) closeArtLightbox();
      });

      lbImg?.addEventListener('dblclick', (e) => {
        e.preventDefault();
        setLightboxZoom(lbState.scale > 1.1 ? 1 : 2.2);
      });

      lbStage?.addEventListener('wheel', (e) => {
        if (!lbState.open) return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.18 : 0.85;
        setLightboxZoom(lbState.scale * factor);
      }, { passive: false });

      lbImg?.addEventListener('mousedown', (e) => {
        if (lbState.scale <= 1.01) return;
        e.preventDefault();
        lbState.dragging = true;
        lbState.dragStartX = e.clientX;
        lbState.dragStartY = e.clientY;
        lbState.dragBaseX = lbState.tx;
        lbState.dragBaseY = lbState.ty;
      });
      window.addEventListener('mousemove', (e) => {
        if (!lbState.dragging) return;
        lbState.tx = lbState.dragBaseX + (e.clientX - lbState.dragStartX);
        lbState.ty = lbState.dragBaseY + (e.clientY - lbState.dragStartY);
        applyLightboxTransform(true);
      });
      window.addEventListener('mouseup', () => {
        if (!lbState.dragging) return;
        lbState.dragging = false;
        applyLightboxTransform(false);
      });

      lbStage?.addEventListener('touchstart', (e) => {
        if (!lbState.open) return;
        if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          lbState.pinchDist = Math.hypot(dx, dy);
          lbState.pinchBaseScale = lbState.scale;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lbState.lastTapTime < 280 && e.target === lbImg) {
            setLightboxZoom(lbState.scale > 1.1 ? 1 : 2.2);
            lbState.lastTapTime = 0;
            return;
          }
          lbState.lastTapTime = now;
          lbState.touchSwipeX = e.touches[0].clientX;
          lbState.touchSwipeY = e.touches[0].clientY;
          if (lbState.scale > 1.01) {
            lbState.dragging = true;
            lbState.dragStartX = e.touches[0].clientX;
            lbState.dragStartY = e.touches[0].clientY;
            lbState.dragBaseX = lbState.tx;
            lbState.dragBaseY = lbState.ty;
          }
        }
      }, { passive: true });

      lbStage?.addEventListener('touchmove', (e) => {
        if (!lbState.open) return;
        if (e.touches.length === 2 && lbState.pinchDist > 0) {
          e.preventDefault();
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy);
          lbState.scale = Math.max(1, Math.min(4, lbState.pinchBaseScale * (dist / lbState.pinchDist)));
          applyLightboxTransform(true);
        } else if (e.touches.length === 1 && lbState.dragging) {
          e.preventDefault();
          lbState.tx = lbState.dragBaseX + (e.touches[0].clientX - lbState.dragStartX);
          lbState.ty = lbState.dragBaseY + (e.touches[0].clientY - lbState.dragStartY);
          applyLightboxTransform(true);
        }
      }, { passive: false });

      lbStage?.addEventListener('touchend', (e) => {
        if (!lbState.open) return;
        if (lbState.dragging) {
          lbState.dragging = false;
          applyLightboxTransform(false);
        }
        if (e.touches.length < 2) lbState.pinchDist = 0;
        if (e.changedTouches.length === 1 && lbState.scale <= 1.01 && lbState.items.length > 1) {
          const dx = e.changedTouches[0].clientX - lbState.touchSwipeX;
          const dy = e.changedTouches[0].clientY - lbState.touchSwipeY;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            stepArtLightbox(dx < 0 ? 1 : -1);
          }
        }
      }, { passive: true });

      document.addEventListener('keydown', (e) => {
        if (lbState.open) {
          if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeArtLightbox(); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); stepArtLightbox(-1); }
          else if (e.key === 'ArrowRight') { e.preventDefault(); stepArtLightbox(1); }
          else if (e.key === '+' || e.key === '=') { e.preventDefault(); setLightboxZoom(lbState.scale + 0.5); }
          else if (e.key === '-') { e.preventDefault(); setLightboxZoom(lbState.scale - 0.5); }
          else if (e.key === '0') { e.preventDefault(); setLightboxZoom(1); }
          return;
        }
        // Keyboard shortcut 'f' to toggle Focus Reader when article sheet is open
        const sheet = document.getElementById('article-sheet');
        if (sheet && !sheet.classList.contains('hidden')) {
          const tag = (e.target && e.target.tagName || '').toLowerCase();
          if (tag === 'input' || tag === 'textarea') return;
          if (e.key === 'Escape') {
            const aaPop = document.getElementById('sheet-aa-popover');
            if (aaPop && !aaPop.classList.contains('hidden')) {
              e.preventDefault();
              e.stopImmediatePropagation();
              setSheetAaPopoverOpen(false);
              return;
            }
            if (isFocusReader) {
              e.preventDefault();
              e.stopImmediatePropagation();
              setFocusReader(false);
              return;
            }
          } else if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            toggleFocusReader();
          }
        }
      }, true);

      document.getElementById('cite-popover-close')?.addEventListener('click', closeCitePopover);
      document.getElementById('cite-popover-backdrop')?.addEventListener('click', closeCitePopover);

      let scrollRaf = 0;
      let scrollSaveTimer = null;
      const sheetBody = document.getElementById('sheet-body');
      const sheetProg = document.getElementById('sheet-progress-bar');
      const sheetTopBtn = document.getElementById('sheet-top-btn');
      const articleSheetEl = document.getElementById('article-sheet');
      sheetBody.addEventListener('scroll', () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          const curTop = sheetBody.scrollTop;
          const max = sheetBody.scrollHeight - sheetBody.clientHeight;
          const pct = max > 0 ? Math.min(100, Math.round((curTop / max) * 100)) : 0;
          sheetProg.style.width = pct + '%';
          if (sheetTopBtn) sheetTopBtn.classList.toggle('hidden', curTop < 320);
          if (articleSheetEl && !articleSheetEl.classList.contains('hidden')) {
            const aaPop = document.getElementById('sheet-aa-popover');
            const findBar = document.getElementById('sheet-find-bar');
            const aaOpen = aaPop && !aaPop.classList.contains('hidden');
            const findOpen = findBar && !findBar.classList.contains('hidden');
            const nearTop = curTop <= 44;
            const nearBottom = max > 120 && (max - curTop) < 56;
            if (aaOpen || findOpen || nearTop || nearBottom || (lastSheetScrollTop - curTop > 10)) {
              articleSheetEl.classList.remove('sheet-chrome-hidden');
            } else if (curTop > 96 && (curTop - lastSheetScrollTop > 14)) {
              articleSheetEl.classList.add('sheet-chrome-hidden');
            }
          }
          lastSheetScrollTop = curTop;
          clearTimeout(scrollSaveTimer);
          scrollSaveTimer = setTimeout(() => {
            const curItem = getCurrentSheetItem();
            if (curItem && curItem.id) {
              state.scrollPos[curItem.id] = Math.round(sheetBody.scrollTop);
              const curMax = sheetBody.scrollHeight - sheetBody.clientHeight;
              state.scrollPct[curItem.id] = curMax > 0 ? Math.min(100, Math.round((sheetBody.scrollTop / curMax) * 100)) : 0;
              saveState();
              renderContinueReadingStrip();
            }
          }, 260);
          scrollRaf = 0;
        });
      }, { passive: true });
      sheetTopBtn?.addEventListener('click', () => {
        sheetBody.scrollTo({ top: 0, behavior: 'smooth' });
      });
      document.getElementById('sheet-aa-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const pop = document.getElementById('sheet-aa-popover');
        if (!pop) return;
        setSheetAaPopoverOpen(pop.classList.contains('hidden'));
      });
      document.getElementById('sheet-panel')?.addEventListener('click', (e) => {
        const pop = document.getElementById('sheet-aa-popover');
        if (!pop || pop.classList.contains('hidden')) return;
        if (!e.target.closest('#sheet-aa-popover') && !e.target.closest('#sheet-aa-btn')) {
          setSheetAaPopoverOpen(false);
        }
      });

      // Horizontal swipe inside Sheet body to switch Prev / Next item on iPhone
      // Ignore gestures starting inside horizontally scrollable bars/tables (e.g. TOC ribbon, tables)
      let swipeX = 0, swipeY = 0, swipeBlocked = false;
      function isInsideHorizontalScroller(target, boundary) {
        let el = target;
        while (el && el !== boundary && el !== document.body) {
          if (el.nodeType === 1) {
            if (el.hasAttribute('data-no-swipe') || el.tagName === 'TABLE' || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return true;
            if (el.classList && (el.classList.contains('overflow-x-auto') || el.classList.contains('overflow-x-scroll'))) return true;
            if (el.scrollWidth > el.clientWidth + 4) {
              const st = window.getComputedStyle(el);
              if (st && (st.overflowX === 'auto' || st.overflowX === 'scroll')) return true;
            }
          }
          el = el.parentElement;
        }
        return false;
      }
      sheetBody.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) { swipeBlocked = true; return; }
        swipeBlocked = isInsideHorizontalScroller(e.target, sheetBody);
        if (swipeBlocked) { swipeX = 0; swipeY = 0; return; }
        swipeX = e.touches[0].clientX;
        swipeY = e.touches[0].clientY;
      }, { passive: true });
      sheetBody.addEventListener('touchend', (e) => {
        if (swipeBlocked || !swipeX || !e.changedTouches || !e.changedTouches[0]) {
          swipeBlocked = false; swipeX = 0; swipeY = 0;
          return;
        }
        const dx = e.changedTouches[0].clientX - swipeX;
        const dy = e.changedTouches[0].clientY - swipeY;
        swipeX = 0; swipeY = 0; swipeBlocked = false;
        if (Math.abs(dx) > 78 && Math.abs(dx) > Math.abs(dy) * 1.8) {
          if (dx < 0) document.getElementById('sheet-next-btn')?.click();
          else document.getElementById('sheet-prev-btn')?.click();
        }
      }, { passive: true });

      // Main window floating Back-to-Top button
      const mainTopBtn = document.getElementById('main-top-btn');
      let winScrollRaf = 0;
      window.addEventListener('scroll', () => {
        if (winScrollRaf) return;
        winScrollRaf = requestAnimationFrame(() => {
          if (mainTopBtn) mainTopBtn.classList.toggle('hidden', window.scrollY < 480);
          winScrollRaf = 0;
        });
      }, { passive: true });
      mainTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      let dragStartY = 0, dragDeltaY = 0;
      const dragHeader = document.getElementById('sheet-drag-header');
      const sheetPanel = document.getElementById('sheet-panel');
      dragHeader.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        dragStartY = e.touches[0].clientY;
        dragDeltaY = 0;
        sheetPanel.classList.add('dragging-live');
      }, { passive: true });
      dragHeader.addEventListener('touchmove', (e) => {
        if (!dragStartY) return;
        dragDeltaY = Math.max(0, e.touches[0].clientY - dragStartY);
        sheetPanel.style.transform = `translateY(${dragDeltaY}px)`;
      }, { passive: true });
      dragHeader.addEventListener('touchend', () => {
        sheetPanel.classList.remove('dragging-live');
        if (dragDeltaY > 95) {
          closeSheet();
        } else {
          sheetPanel.style.transform = '';
        }
        dragStartY = 0;
        dragDeltaY = 0;
      }, { passive: true });

      document.getElementById('sheet-read-btn').addEventListener('click', () => {
        const item = getCurrentSheetItem();
        if (!item) return;
        state.readCore[item.id] = !state.readCore[item.id];
        saveState();
        syncSheetActionButtons(item.id);
        updateProgressUI();
        markDirty('overview', 'sections', 'stars', 'practice');
        renderActiveTabIfDirty();
        showToast(state.readCore[item.id] ? 'Đã đánh dấu hoàn thành' : 'Đã bỏ đánh dấu đã đọc');
      });

      document.getElementById('sheet-bookmark-btn').addEventListener('click', () => {
        const item = getCurrentSheetItem();
        if (!item) return;
        state.bookmarks[item.id] = !state.bookmarks[item.id];
        saveState();
        syncSheetActionButtons(item.id);
        updateProgressUI();
        markDirty('overview', 'sections', 'stars', 'practice');
        renderActiveTabIfDirty();
        showToast(state.bookmarks[item.id] ? 'Đã lưu vào Mục yêu thích' : 'Đã bỏ lưu mục này');
      });

      document.getElementById('search-close-btn').addEventListener('click', () => closeModal('search-sheet', 'search-backdrop', 'search-panel'));
      document.getElementById('search-backdrop').addEventListener('click', () => closeModal('search-sheet', 'search-backdrop', 'search-panel'));
      let searchDebounce = null;
      document.getElementById('global-search-input').addEventListener('input', (e) => {
        clearTimeout(searchDebounce);
        const val = e.target.value;
        searchDebounce = setTimeout(() => runGlobalSearch(val), 110);
      });
      document.querySelectorAll('.quick-q-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const inp = document.getElementById('global-search-input');
          inp.value = btn.dataset.quickQ;
          runGlobalSearch(inp.value);
        });
      });
      document.getElementById('global-search-results').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-search-open]');
        if (!btn) return;
        const kind = btn.dataset.searchOpen;
        const idx = btn.dataset.searchIdx;
        closeModal('search-sheet', 'search-backdrop', 'search-panel');
        setTimeout(() => {
          if (kind === 'tab') switchTab(idx);
          else if (kind === 'tuhoa') {
            state.starView = 'tuhoa';
            state.tuHoaStem = idx || 'Giáp';
            markDirty('stars');
            switchTab('stars');
          } else if (kind === 'axis') {
            state.starView = 'palaces';
            state.activeAxis = idx || 'axis-menh-di';
            markDirty('stars');
            switchTab('stars');
          } else if (kind === 'timing') {
            state.pracView = 'timing';
            state.timingLayer = idx || 't-layers';
            markDirty('practice');
            switchTab('practice');
          } else if (kind === 'applied_meta') {
            state.pracView = 'applied';
            state.appliedDomain = idx || 'all';
            markDirty('practice');
            switchTab('practice');
          } else if (kind === 'school') {
            state.pracView = 'schools';
            state.schoolCase = idx || 'sc-taiquan';
            markDirty('practice');
            switchTab('practice');
          } else if (kind === 'starter') {
            state.starView = 'starter';
            state.starterSub = idx || 'canchi';
            markDirty('stars');
            switchTab('stars');
          } else if (kind === 'lab') {
            state.pracView = 'lab';
            if (idx && idx.startsWith('case:')) {
              state.labSub = 'cases';
              state.labCaseId = idx.slice(5);
              state.labCaseSteps = 1;
            } else if (idx === 'quiz') {
              state.labSub = 'quiz';
            } else {
              state.labSub = 'calc';
            }
            markDirty('practice');
            switchTab('practice');
          } else if (kind === 'ring') {
            state.starView = 'rings';
            if (idx && idx.startsWith('ring:')) {
              state.ringsSub = 'rings';
              state.ringsActiveRing = idx.slice(5);
            } else if (idx === 'minor') {
              state.ringsSub = 'minor';
            } else if (idx === 'configs') {
              state.ringsSub = 'configs';
            } else if (idx === 'vcd') {
              state.ringsSub = 'vcd';
            } else {
              state.ringsSub = 'matrix';
            }
            markDirty('stars');
            switchTab('stars');
          } else if (kind === 'library') {
            state.libTab = idx || 'canonical';
            markDirty('library');
            switchTab('library');
          } else openSheet(kind, parseInt(idx, 10));
        }, 190);
      });

      document.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'rings-filter-input') {
          const val = e.target.value;
          const pos = e.target.selectionStart;
          state.ringsFilterQ = val;
          renderStars();
          const el = document.getElementById('rings-filter-input');
          if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} }
        }
      });

      const glSearchInput = document.getElementById('glossary-search-input');
      if (glSearchInput) {
        glSearchInput.addEventListener('input', (e) => {
          state.glossaryQuery = e.target.value;
          state.glossaryFlashIdx = 0;
          state.glossaryFlashFlipped = false;
          renderGlossaryView();
        });
      }
      document.addEventListener('change', (e) => {
        if (!e.target) return;
        if (e.target.id === 'lab-stem-sel') { state.labStemIdx = parseInt(e.target.value, 10); state.labSolarLunarInfo = ''; renderLabView(); return; }
        if (e.target.id === 'lab-branch-sel') { state.labBranchIdx = parseInt(e.target.value, 10); state.labSolarLunarInfo = ''; renderLabView(); return; }
        if (e.target.id === 'lab-gender-sel') { state.labGender = e.target.value; renderLabView(); return; }
        if (e.target.id === 'lab-month-sel') { state.labMonth = parseInt(e.target.value, 10); state.labSolarLunarInfo = ''; renderLabView(); return; }
        if (e.target.id === 'lab-hour-sel') { state.labHourIdx = parseInt(e.target.value, 10); renderLabView(); return; }
        if (e.target.id === 'lab-day-sel') { state.labDay = parseInt(e.target.value, 10); state.labSolarLunarInfo = ''; renderLabView(); return; }
        if (e.target.id === 'lab-tuhoa-school-sel') { state.labTuHoaSchool = e.target.value; renderLabView(); return; }
      if (e.target.id === 'lab-target-year-sel') { state.labTargetYear = parseInt(e.target.value, 10) || 2026; renderLabView(); return; }
      if (e.target.id === 'lab-age-input') { state.labAge = Math.min(99, Math.max(1, parseInt(e.target.value, 10) || 32)); renderLabView(); return; }
        if (e.target.id === 'lab-aux-school-sel') { state.labAuxSchool = e.target.value; renderLabView(); return; }
        if (e.target.id === 'lab-compare-a') { state.labCompareA = e.target.value; renderLabView(); return; }
        if (e.target.id === 'lab-compare-b') { state.labCompareB = e.target.value; renderLabView(); return; }
        if (e.target && e.target.id === 'chart-menh-select') {
          const v = parseInt(e.target.value, 10);
          if (!Number.isNaN(v)) {
            state.chartMenhIdx = v;
            state.chartSelectedIdx = v;
            renderStars();
          }
          return;
        }
        if (e.target && e.target.id === 'gl-only-unmastered') {
          state.glossaryOnlyUnmastered = !!e.target.checked;
          state.glossaryFlashIdx = 0;
          state.glossaryFlashFlipped = false;
          renderGlossaryView();
        }
      });

      document.getElementById('settings-close-btn').addEventListener('click', () => closeModal('settings-sheet', 'settings-backdrop', 'settings-panel'));
      document.getElementById('shortcuts-close-btn')?.addEventListener('click', () => document.getElementById('shortcuts-modal')?.classList.add('hidden'));
      document.getElementById('shortcuts-modal')?.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'shortcuts-modal') e.target.classList.add('hidden');
      });
      document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;
        const sm = document.getElementById('shortcuts-modal');
        if (!sm) return;
        if (e.key === '?') {
          e.preventDefault();
          sm.classList.toggle('hidden');
        }
      });
      document.getElementById('settings-backdrop').addEventListener('click', () => closeModal('settings-sheet', 'settings-backdrop', 'settings-panel'));
      document.getElementById('gallery-close-btn').addEventListener('click', closeGallery);
      document.getElementById('gallery-backdrop').addEventListener('click', closeGallery);
      document.getElementById('gallery-search-input').addEventListener('input', (e) => {
        state.galleryQuery = e.target.value || '';
        renderGallery();
      });
      let lastSheetSelection = '';
      document.addEventListener('selectionchange', () => {
        const sheet = document.getElementById('article-sheet');
        if (!sheet || sheet.classList.contains('hidden')) return;
        const txt = window.getSelection ? String(window.getSelection().toString() || '').trim() : '';
        if (txt.length >= 4) lastSheetSelection = txt.slice(0, 600);
      });
      document.addEventListener('mousedown', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-save-selection-hl]')) {
          e.preventDefault();
        }
      });
      function refreshSheetHighlightsInPlace(itemId) {
        const box = document.getElementById('sheet-item-hls');
        if (!box) return;
        const list = (state.highlights || []).filter(h => h.itemId === itemId);
        box.classList.toggle('hidden', list.length === 0);
        box.innerHTML = list.map(h => `
          <div class="flex items-start justify-between gap-2 p-2.5 rounded-[12px] bg-amber-500/[0.08] border border-amber-500/25 text-[12.5px]">
            <span class="italic text-[#3D3530] dark:text-[#DFD8D3]">“${esc(h.text)}”</span>
            <button type="button" data-remove-hl="${esc(h.id)}" aria-label="Xóa trích dẫn" class="text-xs text-muted hover:text-rose-600 shrink-0 px-1">✕</button>
          </div>
        `).join('');
      }

      let noteSaveTimer = null;
      document.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'sheet-note-input') {
          const itemId = e.target.dataset.noteItemId;
          if (!itemId) return;
          const val = String(e.target.value || '');
          const stEl = document.getElementById('sheet-note-status');
          if (stEl) stEl.textContent = 'Đang lưu...';
          clearTimeout(noteSaveTimer);
          noteSaveTimer = setTimeout(() => {
            if (!state.notes) state.notes = {};
            const trimmed = val.trim();
            if (trimmed) {
              state.notes[itemId] = { text: trimmed.slice(0, 4000), updatedAt: new Date().toISOString() };
            } else {
              delete state.notes[itemId];
            }
            saveState();
            markDirty('overview');
            renderSettingsNotes();
            if (stEl) stEl.textContent = trimmed ? 'Đã lưu cục bộ' : 'Đã xóa ghi chú';
          }, 250);
        }
      });
      document.getElementById('backup-export-btn').addEventListener('click', exportUserDataJSON);
      document.getElementById('backup-import-btn').addEventListener('click', () => {
        const inp = document.getElementById('backup-import-input');
        if (inp) { inp.value = ''; inp.click(); }
      });
      document.getElementById('backup-import-input').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const statusEl = document.getElementById('backup-status-msg');
          try {
            const parsed = JSON.parse(String(reader.result || ''));
            const res = applyBackupPayload(parsed);
            if (res.ok) {
              if (statusEl) {
                statusEl.className = 'rounded-[12px] px-3 py-2 text-[11.5px] leading-relaxed bg-emerald-500/10 border border-emerald-600/25 text-emerald-800 dark:text-emerald-200';
                statusEl.textContent = `Khôi phục thành công: ${res.summary.readCore} mục đọc, ${res.summary.readVols} tập PDF, ${res.summary.bookmarks} mục lưu, ${res.summary.notes || 0} ghi chú, ${res.summary.highlights || 0} trích dẫn, ${res.summary.savedCharts} lá số cá nhân.`;
              }
              showToast('Đã khôi phục dữ liệu từ JSON');
            } else {
              if (statusEl) {
                statusEl.className = 'rounded-[12px] px-3 py-2 text-[11.5px] leading-relaxed bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-300';
                statusEl.textContent = res.error;
              }
              showToast(res.error);
            }
          } catch (err) {
            if (statusEl) {
              statusEl.className = 'rounded-[12px] px-3 py-2 text-[11.5px] leading-relaxed bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-300';
              statusEl.textContent = 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại đúng tệp sao lưu.';
            }
            showToast('Lỗi đọc tệp JSON');
          }
        };
        reader.readAsText(file, 'utf-8');
      });
      document.querySelectorAll('.theme-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.theme = btn.dataset.themeOpt;
          applyTheme();
          saveState();
        });
      });
      document.querySelectorAll('.font-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.fontScale = btn.dataset.fontOpt;
          applyFontScale();
          saveState();
        });
      });
      document.querySelectorAll('.family-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.fontFamily = btn.dataset.familyOpt;
          applyFontFamily();
          saveState();
        });
      });
      document.querySelectorAll('.lh-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.lineHeight = btn.dataset.lhOpt;
          applyReadingRhythm();
          saveState();
        });
      });
      document.querySelectorAll('.rw-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.readingWidth = btn.dataset.rwOpt;
          applyReadingRhythm();
          saveState();
        });
      });
      const findToggleBtn = document.getElementById('sheet-find-toggle-btn');
      const findBarEl = document.getElementById('sheet-find-bar');
      const findInputEl = document.getElementById('sheet-find-input');
      if (findToggleBtn && findBarEl && findInputEl) {
        findToggleBtn.addEventListener('click', () => {
          const willOpen = findBarEl.classList.contains('hidden');
          findBarEl.classList.toggle('hidden', !willOpen);
          if (willOpen) { findInputEl.focus(); findInputEl.select(); }
          else { findInputEl.value = ''; clearSheetFindHighlights(); }
        });
        let findTimer = null;
        findInputEl.addEventListener('input', (e) => {
          clearTimeout(findTimer);
          findTimer = setTimeout(() => runSheetFind(e.target.value), 160);
        });
        findInputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); stepSheetFind(e.shiftKey ? -1 : 1); }
          else if (e.key === 'Escape') { findBarEl.classList.add('hidden'); findInputEl.value = ''; clearSheetFindHighlights(); }
        });
        document.getElementById('sheet-find-prev')?.addEventListener('click', () => stepSheetFind(-1));
        document.getElementById('sheet-find-next')?.addEventListener('click', () => stepSheetFind(1));
        document.getElementById('sheet-find-close')?.addEventListener('click', () => {
          findBarEl.classList.add('hidden');
          findInputEl.value = '';
          clearSheetFindHighlights();
        });
      }
      document.getElementById('sheet-tts-btn')?.addEventListener('click', () => {
        if (ttsActive) stopSheetTts();
        else startSheetTts();
      });
      document.getElementById('sheet-tts-rate-btn')?.addEventListener('click', () => {
        ttsRateIdx = (ttsRateIdx + 1) % TTS_RATES.length;
        if (ttsActive) startSheetTts();
        else syncTtsUI();
      });
      document.getElementById('sheet-toc-bar')?.addEventListener('click', (e) => {
        const tocBtn = e.target.closest('[data-sheet-toc-idx]');
        if (!tocBtn) return;
        const idx = tocBtn.dataset.sheetTocIdx;
        const target = document.querySelector(`#sheet-body h3[data-toc-idx="${idx}"]`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      document.querySelectorAll('.cite-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.compactCitations = btn.dataset.citeOpt === 'compact';
          applyCompactCitationsUI();
          saveState();
          markDirty('sections', 'stars', 'practice', 'library');
          renderActiveTabIfDirty();
          showToast(state.compactCitations ? 'Đã bật chế độ Ẩn gọn trích dẫn' : 'Đã hiện nguyên văn trích dẫn');
        });
      });
      document.querySelectorAll('.pdf-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.pdfMode = btn.dataset.pdfOpt;
          applyPdfMode();
          saveState();
          showToast(state.pdfMode === 'external' ? 'Sẽ mở PDF trực tiếp trên Drive' : 'Sẽ mở PDF trong khung nhúng');
        });
      });
      document.getElementById('reset-all-btn').addEventListener('click', () => {
        document.getElementById('reset-confirm-box').classList.remove('hidden');
      });
      document.getElementById('reset-cancel-btn').addEventListener('click', () => {
        document.getElementById('reset-confirm-box').classList.add('hidden');
      });
      document.getElementById('reset-confirm-btn').addEventListener('click', () => {
        state.readCore = {};
        state.readVols = {};
        state.bookmarks = {};
        state.checkedSteps = {};
        state.checkedStages = {};
        state.recentItems = [];
        state.scrollPos = {};
        state.masteredGlossary = {};
        state.savedCharts = [];
        state.notes = {};
        state.highlights = [];
        state.labQuizAnswers = {};
        state.labQuizOnlyWrong = false;
        saveState();
        document.getElementById('reset-confirm-box').classList.add('hidden');
        updateProgressUI();
        markDirty('overview', 'sections', 'stars', 'practice', 'library');
        renderActiveTabIfDirty();
        showToast('Đã đặt lại toàn bộ tiến độ');
      });

      document.addEventListener('click', (e) => {
        const openGalBtn = e.target.closest('[data-open-gallery]');
        if (openGalBtn) {
          if (!document.getElementById('settings-sheet').classList.contains('hidden')) {
            closeModal('settings-sheet', 'settings-backdrop', 'settings-panel');
            setTimeout(() => openGallery(openGalBtn.dataset.openGallery || 'all'), 180);
          } else {
            openGallery(openGalBtn.dataset.openGallery || 'all');
          }
          return;
        }
        const galCatBtn = e.target.closest('[data-gallery-cat]');
        if (galCatBtn) {
          state.galleryCat = galCatBtn.dataset.galleryCat;
          renderGallery();
          return;
        }
        const galJumpBtn = e.target.closest('[data-gallery-jump]');
        if (galJumpBtn) {
          jumpFromGallery(galJumpBtn.dataset.galleryJump);
          return;
        }
        if (e.target.closest('[data-lab-save-chart]')) {
          const nameInp = document.getElementById('lab-save-name');
          saveCurrentLabChart(nameInp ? nameInp.value : '');
          return;
        }
        const labLoadBtn = e.target.closest('[data-lab-load-chart]');
        if (labLoadBtn) {
          loadSavedLabChart(labLoadBtn.dataset.labLoadChart);
          return;
        }
        const labDelBtn = e.target.closest('[data-lab-del-chart]');
        if (labDelBtn) {
          e.stopPropagation();
          deleteSavedLabChart(labDelBtn.dataset.labDelChart);
          return;
        }
        const starTip = e.target.closest('[data-star-tip]');
        if (starTip) {
          e.stopPropagation();
          openStarPopover(starTip.dataset.starTip);
          return;
        }
        const starJump = e.target.closest('[data-star-jump-type]');
        if (starJump) {
          const jt = starJump.dataset.starJumpType;
          const ji = parseInt(starJump.dataset.starJumpIdx, 10) || 0;
          closeStarPopover();
          if (jt === 'tuhoa') {
            closeSheet();
            state.starView = 'tuhoa';
            markDirty('stars');
            switchTab('stars');
          } else {
            openSheet(jt, ji);
          }
          return;
        }
        if (e.target.closest('#star-popover-close') || e.target.id === 'star-popover-backdrop') {
          closeStarPopover();
          return;
        }
        const starOpt = e.target.closest('[data-star-opt]');
        if (starOpt) {
          state.starTooltips = (starOpt.dataset.starOpt === 'on');
          saveState();
          applyCompactCitationsUI();
          markDirty('sections', 'stars', 'practice');
          renderActiveTabIfDirty();
          if (state.currentSheet) openSheet(state.currentSheet.type, state.currentSheet.index);
          return;
        }
        if (e.target.closest('#sheet-star-toggle-btn')) {
          state.starTooltips = !state.starTooltips;
          saveState();
          applyCompactCitationsUI();
          markDirty('sections', 'stars', 'practice');
          renderActiveTabIfDirty();
          if (state.currentSheet) openSheet(state.currentSheet.type, state.currentSheet.index);
          return;
        }
        const chStar = e.target.closest('[data-chart-star-open]');
        if (chStar) {
          e.stopPropagation();
          const [sType, sIdxStr] = String(chStar.dataset.chartStarOpen || '').split(':');
          const sIdx = parseInt(sIdxStr, 10);
          if ((sType === 'star' || sType === 'aux' || sType === 'glossary') && !Number.isNaN(sIdx)) {
            openSheet(sType, sIdx);
          }
          return;
        }
        const chDens = e.target.closest('[data-chart-density]');
        if (chDens) {
          state.chartStarDensity = chDens.dataset.chartDensity === 'basic' ? 'basic' : 'advanced';
          saveState();
          renderStars();
          return;
        }
        if (e.target.closest('[data-daily-shuffle]')) {
          state.dailyCardOffset = (state.dailyCardOffset || 0) + 1;
          renderDailySpotlightCard();
          return;
        }
        const chSel = e.target.closest('[data-chart-select]');
        if (chSel) {
          state.chartSelectedIdx = parseInt(chSel.dataset.chartSelect, 10);
          renderStars();
          return;
        }
        const chMode = e.target.closest('[data-chart-mode]');
        if (chMode) {
          state.chartMode = chMode.dataset.chartMode;
          renderStars();
          return;
        }

        const citePill = e.target.closest('[data-cite-raw]');
        if (citePill) {
          e.stopPropagation();
          openCitePopover(citePill.dataset.citeRaw);
          return;
        }

        const sheetJump = e.target.closest('[data-sheet-jump]');
        if (sheetJump) {
          const targetEl = document.getElementById(sheetJump.dataset.sheetJump);
          if (targetEl) {
            if (targetEl.tagName === 'DETAILS') targetEl.open = true;
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }

        const pdfBtn = e.target.closest('[data-pdf-url]');
        if (pdfBtn) {
          const url = pdfBtn.dataset.pdfUrl;
          const title = pdfBtn.dataset.pdfTitle;
          const hint = pdfBtn.dataset.pdfHint;
          if (pdfBtn.dataset.closeCite === '1') closeCitePopover();
          if (pdfBtn.dataset.closeSearch === '1') {
            closeModal('search-sheet', 'search-backdrop', 'search-panel');
            setTimeout(() => openPdfReader(title, url, hint), 200);
          } else {
            openPdfReader(title, url, hint);
          }
          return;
        }

        const qt = e.target.closest('[data-quick-tab]');
        if (qt) { switchTab(qt.dataset.quickTab); return; }

        const mapBtn = e.target.closest('[data-map-type]');
        if (mapBtn) {
          if (mapBtn.dataset.mapType === 'section') openSheet('section', parseInt(mapBtn.dataset.mapIdx, 10));
          else switchTab(mapBtn.dataset.mapTarget);
          return;
        }

        const openEl = e.target.closest('[data-open-type]');
        if (openEl && !e.target.closest('a') && !e.target.closest('[data-pdf-url]')) {
          const closeSet = openEl.dataset.closeSettings === '1';
          const type = openEl.dataset.openType;
          const idx = parseInt(openEl.dataset.openIdx, 10);
          if (closeSet) {
            closeModal('settings-sheet', 'settings-backdrop', 'settings-panel');
            setTimeout(() => openSheet(type, idx), 210);
          } else {
            openSheet(type, idx);
          }
          return;
        }

        const rmBm = e.target.closest('[data-remove-bm]');
        if (rmBm) {
          delete state.bookmarks[rmBm.dataset.removeBm];
          saveState();
          updateProgressUI();
          markDirty('sections', 'stars');
          renderActiveTabIfDirty();
          return;
        }

        const secModeBtn = e.target.closest('[data-sec-mode]');
        if (secModeBtn) { state.secMode = secModeBtn.dataset.secMode; renderSections(); return; }

        const secJump = e.target.closest('[data-sec-jump]');
        if (secJump) {
          const idx = parseInt(secJump.dataset.secJump, 10);
          if (state.secMode === 'cards') openSheet('section', idx);
          else document.getElementById('sec-card-' + (idx + 1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const readTog = e.target.closest('[data-toggle-read]');
        if (readTog) {
          const id = readTog.dataset.toggleRead;
          state.readCore[id] = !state.readCore[id];
          saveState();
          updateProgressUI();
          markDirty('overview', 'sections');
          renderActiveTabIfDirty();
          return;
        }

        const sv = e.target.closest('[data-star-view]');
        if (sv) { state.starView = sv.dataset.starView; renderStars(); return; }
        const sg = e.target.closest('[data-star-group]');
        if (sg) { state.starGroup = sg.dataset.starGroup; renderStars(); return; }
        const sel = e.target.closest('[data-star-el]');
        if (sel) { state.starElement = sel.dataset.starEl; renderStars(); return; }
        const ag = e.target.closest('[data-aux-group]');
        if (ag) { state.auxGroup = ag.dataset.auxGroup; renderStars(); return; }
        const tc = e.target.closest('[data-tuhoa-can]');
        if (tc) { state.tuHoaStem = tc.dataset.tuhoaCan; renderStars(); return; }
        const pz = e.target.closest('[data-pal-zone]');
        if (pz) { state.palaceZone = pz.dataset.palZone; renderStars(); return; }
        const axBtn = e.target.closest('[data-axis-id]');
        if (axBtn) { state.activeAxis = axBtn.dataset.axisId; renderStars(); return; }
        const pv = e.target.closest('[data-prac-view]');
        if (pv) { state.pracView = pv.dataset.pracView; renderPractice(); return; }
        const fk = e.target.closest('[data-form-kind]');
        if (fk) { state.formKind = fk.dataset.formKind; renderFormationsView(); return; }
        const tl = e.target.closest('[data-timing-layer]');
        if (tl) { state.timingLayer = tl.dataset.timingLayer; renderTimingView(); return; }

        const ad = e.target.closest('[data-applied-domain]');
        if (ad) { state.appliedDomain = ad.dataset.appliedDomain; renderAppliedView(); return; }

        const tam = e.target.closest('[data-toggle-applied-meta]');
        if (tam) { state.appliedShowMetaAll = !state.appliedShowMetaAll; renderAppliedView(); return; }

        const sc = e.target.closest('[data-search-cat]');
        if (sc) {
          state.searchCat = sc.dataset.searchCat;
          runGlobalSearch(document.getElementById('global-search-input').value);
          return;
        }

        const glCat = e.target.closest('[data-gl-cat]');
        if (glCat) {
          state.glossaryCat = glCat.dataset.glCat;
          state.glossaryFlashIdx = 0;
          state.glossaryFlashFlipped = false;
          renderGlossaryView();
          return;
        }
        const glLet = e.target.closest('[data-gl-letter]');
        if (glLet) {
          state.glossaryLetter = glLet.dataset.glLetter;
          state.glossaryFlashIdx = 0;
          state.glossaryFlashFlipped = false;
          renderGlossaryView();
          return;
        }
        if (e.target.closest('#glossary-mode-list-btn')) {
          state.glossaryMode = 'list';
          renderGlossaryView();
          return;
        }
        if (e.target.closest('#glossary-mode-flash-btn')) {
          state.glossaryMode = 'flashcard';
          state.glossaryFlashFlipped = false;
          renderGlossaryView();
          return;
        }
        const flipCardEl = e.target.closest('[data-gl-flip]');
        if (flipCardEl) {
          if (e.target.closest('.cite-pill')) return;
          state.glossaryFlashFlipped = !state.glossaryFlashFlipped;
          flipCardEl.classList.toggle('is-flipped', state.glossaryFlashFlipped);
          flipCardEl.setAttribute('aria-pressed', state.glossaryFlashFlipped ? 'true' : 'false');
          return;
        }
        const glNav = e.target.closest('[data-gl-nav]');
        if (glNav) {
          const delta = parseInt(glNav.dataset.glNav, 10) || 1;
          state.glossaryFlashIdx += delta;
          state.glossaryFlashFlipped = false;
          renderGlossaryView();
          return;
        }
        if (e.target.closest('[data-gl-shuffle]')) {
          const filtered = getFilteredGlossary();
          if (filtered.length > 1) {
            state.glossaryFlashIdx = Math.floor(Math.random() * filtered.length);
            state.glossaryFlashFlipped = false;
            renderGlossaryView();
          }
          return;
        }
        if (e.target.closest('[data-gl-reset]')) {
          state.glossaryCat = 'all';
          state.glossaryLetter = 'all';
          state.glossaryQuery = '';
          state.glossaryOnlyUnmastered = false;
          state.glossaryFlashIdx = 0;
          state.glossaryFlashFlipped = false;
          const inp = document.getElementById('glossary-search-input');
          if (inp) inp.value = '';
          renderGlossaryView();
          return;
        }
        const glMaster = e.target.closest('[data-gl-master]');
        if (glMaster) {
          const gid = glMaster.dataset.glMaster;
          if (state.masteredGlossary[gid]) delete state.masteredGlossary[gid];
          else state.masteredGlossary[gid] = true;
          saveState();
          markDirty('overview');
          if (state.activeTab === 'practice' && state.pracView === 'glossary') renderGlossaryView();
          if (state.currentSheet && state.currentSheet.type === 'glossary') {
            openSheet('glossary', state.currentSheet.index);
          }
          return;
        }
        const scCase = e.target.closest('[data-school-case]');
        if (scCase) {
          state.schoolCase = scCase.dataset.schoolCase;
          renderSchoolsView();
          return;
        }

        const labSub = e.target.closest('[data-lab-sub]');
        if (labSub) {
          state.labSub = labSub.dataset.labSub;
          renderLabView();
          return;
        }
        const labPushBtn = e.target.closest('[data-lab-push-chart]');
        if (labPushBtn) {
          const sIdx = Number(state.labStemIdx) || 0;
          const bIdx = Number(state.labBranchIdx) || 0;
          const month = Math.min(12, Math.max(1, Number(state.labMonth) || 1));
          const day = Math.min(30, Math.max(1, Number(state.labDay) || 15));
          const hIdx = Number(state.labHourIdx) || 0;
          const menhIdx = (2 + (month - 1) - hIdx + 12) % 12;
          const danStemIdx = ((sIdx % 5) * 2 + 2) % 10;
          const menhStemIdx = (danStemIdx + ((menhIdx - 2 + 12) % 12)) % 10;
          const cucObj = CUC_BY_EL[getNapAm(menhStemIdx, menhIdx).el] || CUC_BY_EL['Thổ'];
          const gender = state.labGender === 'nu' ? 'nu' : 'nam';
          const isYangStem = (sIdx % 2 === 0);
          const isClockwise = (isYangStem && gender === 'nam') || (!isYangStem && gender === 'nu');
          const tuHoaSchoolKey = TU_HOA_SCHOOLS[state.labTuHoaSchool] ? state.labTuHoaSchool : 'khamthien';
          const auxSchoolKey = state.labAuxSchool === 'toanthu' ? 'toanthu' : 'namphai';
          const tuHoaSchoolObj = TU_HOA_SCHOOLS[tuHoaSchoolKey];
          const tvIdx = anTuViBranch(cucObj.num, day);
          const s14 = build14StarsMap(tvIdx);
          const auxMap = buildAuxStarsMap(sIdx, bIdx, month, hIdx, isClockwise, auxSchoolKey);
          const tuHoaByBranch = buildTuHoaByBranch(s14.map, auxMap, tuHoaSchoolObj.stems[sIdx]);
          state.chartMenhIdx = menhIdx;
          state.chartSelectedIdx = menhIdx;
          state.chartLabStars = {
            label: `${LAB_STEMS[sIdx]} ${LAB_BRANCHES[bIdx]} · T${month} N${day} giờ ${LAB_BRANCHES[hIdx]} · ${cucObj.name} (${tuHoaSchoolObj.label})`,
            major: s14.map,
            aux: auxMap,
            tuHoa: tuHoaByBranch
          };
          state.chartLabTiming = null;
          state.starView = 'chart';
          markDirty('stars');
          switchTab('stars');
          return;
        }
        if (e.target.closest('[data-lab-convert-solar]')) {
          const inp = document.getElementById('lab-solar-date-input');
          const raw = inp ? String(inp.value || '').trim() : '';
          if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
            showToast('Vui lòng chọn Ngày / Tháng / Năm Dương lịch hợp lệ');
            return;
          }
          const [yy, mm, dd] = raw.split('-').map(n => parseInt(n, 10));
          if (yy < 1900 || yy > 2100) {
            showToast('Bộ đổi lịch hỗ trợ năm Dương lịch từ 1900 đến 2100');
            return;
          }
          const lun = convertSolar2Lunar(dd, mm, yy, 7);
          state.labSolarDate = raw;
          state.labStemIdx = lun.stemIdx;
          state.labBranchIdx = lun.branchIdx;
          state.labMonth = lun.month;
          state.labDay = lun.day;
          const targetY = Number(state.labTargetYear) || 2026;
          state.labAge = Math.min(99, Math.max(1, targetY - lun.year + 1));
          const leapHint = lun.leap ? ' · Lưu ý tháng nhuận: đang gộp về tháng chính (nếu theo phái chia nửa tháng sau ngày 15, hãy tăng +1 tháng).' : '';
          state.labSolarLunarInfo = `Dương lịch ${String(dd).padStart(2,'0')}/${String(mm).padStart(2,'0')}/${yy} → Âm lịch: Ngày ${lun.day} Tháng ${lun.month}${lun.leap ? ' (nhuận)' : ''} năm ${LAB_STEMS[lun.stemIdx]} ${LAB_BRANCHES[lun.branchIdx]} (${lun.year}) · Tuổi mụ năm ${targetY}: ${state.labAge} tuổi.${leapHint}`;
          renderLabView();
          showToast('Đã quy đổi Dương → Âm lịch và điền lá số');
          return;
        }
        if (e.target.closest('[data-lab-push-timing]')) {
          const sIdx = Number(state.labStemIdx) || 0;
          let bIdx = Number(state.labBranchIdx) || 0;
          if ((bIdx % 2) !== (sIdx % 2)) bIdx = (bIdx + 1) % 12;
          const gender = state.labGender === 'nu' ? 'nu' : 'nam';
          const month = Math.min(12, Math.max(1, Number(state.labMonth) || 1));
          const day = Math.min(30, Math.max(1, Number(state.labDay) || 15));
          const hIdx = Number(state.labHourIdx) || 0;
          const targetYear = Number(state.labTargetYear) || 2026;
          const age = Math.min(99, Math.max(1, Number(state.labAge) || 32));
          const tuHoaSchoolKey = TU_HOA_SCHOOLS[state.labTuHoaSchool] ? state.labTuHoaSchool : 'khamthien';
          const auxSchoolKey = state.labAuxSchool === 'toanthu' ? 'toanthu' : 'namphai';
          const tm = computeDynamicTiming({ sIdx, bIdx, gender, month, day, hIdx, tuHoaSchoolKey, auxSchoolKey, targetYear, age });
          const tvIdx = anTuViBranch(tm.cucObj.num, day);
          const s14 = build14StarsMap(tvIdx);
          const auxMap = buildAuxStarsMap(sIdx, bIdx, month, hIdx, tm.isClockwise, auxSchoolKey);
          const tuHoaByBranch = buildTuHoaByBranch(s14.map, auxMap, tm.tuHoaSchoolObj.stems[sIdx]);
          state.chartMenhIdx = tm.menhIdx;
          state.chartSelectedIdx = tm.activeDecade.brIdx;
          state.chartLabStars = {
            label: `${LAB_STEMS[sIdx]} ${LAB_BRANCHES[bIdx]} · T${month} N${day} giờ ${LAB_BRANCHES[hIdx]} · ${tm.cucObj.name} (${tm.tuHoaSchoolObj.label})`,
            major: s14.map,
            aux: auxMap,
            tuHoa: tuHoaByBranch
          };
          state.chartLabTiming = tm;
          state.starView = 'chart';
          markDirty('stars');
          switchTab('stars');
          showToast('Đã đổ lớp Vận hạn Động lên Bàn đồ 12 Cung');
          return;
        }
        if (e.target.closest('[data-chart-expand]')) {
          state.chartExpanded = !state.chartExpanded;
          renderStars();
          return;
        }
        if (e.target.closest('[data-chart-print]')) {
          printChart12Sheet();
          return;
        }
        if (e.target.closest('[data-open-vcd-guide]')) {
          state.starView = 'rings';
          state.ringsSub = 'vcd';
          markDirty('stars');
          switchTab('stars');
          return;
        }
        if (e.target.closest('[data-chart-clear-lab]')) {
          state.chartLabStars = null;
          state.chartLabTiming = null;
          renderStars();
          return;
        }
        const saveHlBtn = e.target.closest('[data-save-selection-hl]');
        if (saveHlBtn) {
          const itemId = saveHlBtn.dataset.saveSelectionHl;
          const liveSel = window.getSelection ? String(window.getSelection().toString() || '').trim() : '';
          const sel = liveSel.length >= 4 ? liveSel : lastSheetSelection;
          if (!sel || sel.length < 4) {
            showToast('Hãy bôi đen một đoạn văn bản trong bài trước rồi bấm Lưu trích dẫn');
            return;
          }
          if (!Array.isArray(state.highlights)) state.highlights = [];
          state.highlights.unshift({
            id: 'hl-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
            itemId,
            text: sel.slice(0, 600),
            createdAt: new Date().toISOString()
          });
          state.highlights = state.highlights.slice(0, 120);
          lastSheetSelection = '';
          saveState();
          markDirty('overview');
          renderSettingsHighlights();
          refreshSheetHighlightsInPlace(itemId);
          showToast('Đã lưu trích dẫn hay');
          return;
        }
        const rmHlBtn = e.target.closest('[data-remove-hl]');
        if (rmHlBtn) {
          const hid = rmHlBtn.dataset.removeHl;
          state.highlights = (state.highlights || []).filter(h => h.id !== hid);
          saveState();
          markDirty('overview');
          renderSettingsHighlights();
          const curItem = getCurrentSheetItem();
          if (curItem && curItem.id) refreshSheetHighlightsInPlace(curItem.id);
          showToast('Đã xóa trích dẫn');
          return;
        }
        const rmNoteBtn = e.target.closest('[data-remove-note]');
        if (rmNoteBtn) {
          const nid = rmNoteBtn.dataset.removeNote;
          if (state.notes && state.notes[nid]) {
            delete state.notes[nid];
            saveState();
            markDirty('overview');
            renderSettingsNotes();
            showToast('Đã xóa ghi chú');
          }
          return;
        }
        if (e.target.closest('[data-rings-diff]')) {
          state.ringsShowDiff = !state.ringsShowDiff;
          renderStars();
          return;
        }
        const rgCfg = e.target.closest('[data-rings-cfg]');
        if (rgCfg) {
          state.ringsConfigTvIdx = parseInt(rgCfg.dataset.ringsCfg, 10);
          renderStars();
          return;
        }
        const cfgPush = e.target.closest('[data-cfg-push-chart]');
        if (cfgPush) {
          const tvIdx = parseInt(cfgPush.dataset.cfgPushChart, 10);
          const s14 = build14StarsMap(tvIdx);
          state.chartMenhIdx = tvIdx;
          state.chartSelectedIdx = tvIdx;
          state.chartLabStars = {
            label: `Thế đứng Tử Vi tại ${LAB_BRANCHES[tvIdx]} (14 Chính tinh)`,
            major: s14.map,
            aux: Array.from({ length: 12 }, () => [])
          };
          state.chartLabTiming = null;
          state.starView = 'chart';
          markDirty('stars');
          switchTab('stars');
          return;
        }
        const labCaseBtn = e.target.closest('[data-lab-case]');
        if (labCaseBtn) {
          state.labCaseId = labCaseBtn.dataset.labCase;
          state.labCaseSteps = 1;
          renderLabView();
          return;
        }
        const labStepBtn = e.target.closest('[data-lab-step]');
        if (labStepBtn) {
          const act = labStepBtn.dataset.labStep;
          if (act === 'next') state.labCaseSteps = (state.labCaseSteps || 1) + 1;
          else if (act === 'all') state.labCaseSteps = 4;
          else state.labCaseSteps = 1;
          renderLabView();
          return;
        }
        const labQTrack = e.target.closest('[data-lab-qtrack]');
        if (labQTrack) {
          state.labQuizTrack = labQTrack.dataset.labQtrack;
          state.labQuizIdx = 0;
          renderLabView();
          return;
        }
        const labQWrong = e.target.closest('[data-lab-qwrong]');
        if (labQWrong) {
          state.labQuizOnlyWrong = !state.labQuizOnlyWrong;
          state.labQuizIdx = 0;
          renderLabView();
          return;
        }
        const labQAns = e.target.closest('[data-lab-qans]');
        if (labQAns) {
          const qid = labQAns.dataset.labQid;
          if (!state.labQuizAnswers) state.labQuizAnswers = {};
          if (state.labQuizAnswers[qid] === undefined) {
            state.labQuizAnswers[qid] = parseInt(labQAns.dataset.labQans, 10);
            saveState();
            markDirty('overview');
            renderLabView();
          }
          return;
        }
        const labQNav = e.target.closest('[data-lab-qnav]');
        if (labQNav) {
          const dir = labQNav.dataset.labQnav === 'next' ? 1 : -1;
          state.labQuizIdx = Math.max(0, (state.labQuizIdx || 0) + dir);
          renderLabView();
          return;
        }
        if (e.target.closest('[data-lab-qreset]')) {
          state.labQuizAnswers = {};
          state.labQuizOnlyWrong = false;
          state.labQuizIdx = 0;
          saveState();
          renderLabView();
          return;
        }

        const stSub = e.target.closest('[data-starter-sub]');
        if (stSub) {
          state.starterSub = stSub.dataset.starterSub;
          renderStars();
          return;
        }
        const rgSub = e.target.closest('[data-rings-sub]');
        if (rgSub) {
          state.ringsSub = rgSub.dataset.ringsSub;
          state.ringsFilterQ = '';
          renderStars();
          return;
        }
        const rgId = e.target.closest('[data-rings-id]');
        if (rgId) {
          state.ringsActiveRing = rgId.dataset.ringsId;
          state.ringsFilterQ = '';
          renderStars();
          return;
        }
        const rgCol = e.target.closest('[data-rings-col]');
        if (rgCol) {
          state.ringsBranchCol = parseInt(rgCol.dataset.ringsCol, 10);
          renderStars();
          return;
        }
        const rgGrp = e.target.closest('[data-rings-grp]');
        if (rgGrp) {
          state.ringsMatrixGroup = rgGrp.dataset.ringsGrp;
          renderStars();
          return;
        }

        const sh = e.target.closest('[data-shortcut]');
        if (sh) {
          const target = sh.dataset.shortcut;
          if (target === 'tuhoa' || target === 'palaces' || target === 'aux' || target === 'chart' || target === 'starter' || target === 'rings') {
            state.starView = target;
            markDirty('stars');
            switchTab('stars');
          } else if (target === 'formations' || target === 'timing' || target === 'applied' || target === 'glossary' || target === 'schools' || target === 'lab') {
            state.pracView = target;
            markDirty('practice');
            switchTab('practice');
          }
          return;
        }

        const stg = e.target.closest('[data-stage-id]');
        if (stg) {
          const id = stg.dataset.stageId;
          state.checkedStages[id] = !state.checkedStages[id];
          saveState();
          updateProgressUI();
          renderPractice();
          return;
        }

        const lt = e.target.closest('[data-lib-tab]');
        if (lt) { state.libTab = lt.dataset.libTab; renderLibrary(); return; }
        const ltp = e.target.closest('[data-lib-topic]');
        if (ltp) { state.libTopic = ltp.dataset.libTopic; renderLibrary(); return; }
        const vr = e.target.closest('[data-vol-read]');
        if (vr) {
          const k = vr.dataset.volRead;
          state.readVols[k] = !state.readVols[k];
          saveState();
          updateProgressUI();
          renderLibrary();
          return;
        }
      });

      document.getElementById('practice-steps-list').addEventListener('change', (e) => {
        const cb = e.target.closest('[data-step-key]');
        if (!cb) return;
        state.checkedSteps[cb.dataset.stepKey] = cb.checked;
        saveState();
        renderPractice();
      });
      document.getElementById('reset-steps-btn').addEventListener('click', () => {
        state.checkedSteps = {};
        saveState();
        renderPractice();
        showToast('Đã đặt lại 5 bước luận giải');
      });

      let libDebounce = null;
      document.getElementById('library-search-input').addEventListener('input', (e) => {
        clearTimeout(libDebounce);
        const val = e.target.value;
        libDebounce = setTimeout(() => {
          state.libQuery = val;
          renderLibrary();
        }, 110);
      });

      document.addEventListener('keydown', (e) => {
        const typing = document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
        const sheetOpen = !document.getElementById('article-sheet').classList.contains('hidden');
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.matches('[data-chart-star-open]')) {
          e.preventDefault();
          const [sType, sIdxStr] = String(document.activeElement.dataset.chartStarOpen || '').split(':');
          const sIdx = parseInt(sIdxStr, 10);
          if ((sType === 'star' || sType === 'aux' || sType === 'glossary') && !Number.isNaN(sIdx)) {
            openSheet(sType, sIdx);
          }
          return;
        }
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.matches('[data-gl-flip]')) {
          e.preventDefault();
          const fc = document.activeElement;
          state.glossaryFlashFlipped = !state.glossaryFlashFlipped;
          fc.classList.toggle('is-flipped', state.glossaryFlashFlipped);
          fc.setAttribute('aria-pressed', state.glossaryFlashFlipped ? 'true' : 'false');
          return;
        }
        if ((e.key === '/' && !typing) || ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey))) {
          e.preventDefault();
          openModal('search-sheet', 'search-backdrop', 'search-panel', 'global-search-input');
          runGlobalSearch(document.getElementById('global-search-input').value);
        } else if ((e.key === 'd' || e.key === 'D') && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
          document.getElementById('theme-cycle-btn').click();
        } else if (sheetOpen && !typing && e.key === 'ArrowRight') {
          document.getElementById('sheet-next-btn')?.click();
        } else if (sheetOpen && !typing && e.key === 'ArrowLeft') {
          document.getElementById('sheet-prev-btn')?.click();
        } else if (sheetOpen && !typing && (e.key === '+' || e.key === '=')) {
          stepFontScale(1);
        } else if (sheetOpen && !typing && e.key === '-') {
          stepFontScale(-1);
        } else if (e.key === 'Escape') {
          const shortcutsEl = document.getElementById('shortcuts-modal');
          const galleryEl = document.getElementById('gallery-sheet');
          if (shortcutsEl && !shortcutsEl.classList.contains('hidden')) shortcutsEl.classList.add('hidden');
          else if (!document.getElementById('star-popover').classList.contains('hidden')) closeStarPopover();
          else if (!document.getElementById('cite-popover').classList.contains('hidden')) closeCitePopover();
          else if (!document.getElementById('pdf-sheet').classList.contains('hidden')) closePdfReader();
          else if (galleryEl && !galleryEl.classList.contains('hidden')) closeGallery();
          else if (!document.getElementById('search-sheet').classList.contains('hidden')) closeModal('search-sheet', 'search-backdrop', 'search-panel');
          else if (!document.getElementById('settings-sheet').classList.contains('hidden')) closeModal('settings-sheet', 'settings-backdrop', 'settings-panel');
          else if (sheetOpen) closeSheet();
        }
      });
    }

    document.addEventListener('DOMContentLoaded', () => {
      loadState();
      buildSearchIndexes();
      initStaticLucide();
      applyTheme();
      applyFontScale();
      applyFontFamily();
      applyReadingRhythm();
      applyCompactCitationsUI();
      applyPdfMode();
      switchTab(state.activeTab);
      updateProgressUI();
      initEvents();
    });
