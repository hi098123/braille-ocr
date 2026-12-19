/* 점자 입력 화면과 OCR 팝업 (ES5)
	- BrailleOCR.open(function (text) { ... }) : 팝업을 열고, 완료를 누르면 점자 문자열을 넘긴다
	- 인식 계산은 worker.js 가 맡는다. 워커를 못 쓰는 환경이면 같은 파일을 <script> 로 불러 쓴다 */
(function () {
	'use strict';

	var BLANK = '\u2800';
	var DPR = Math.min(2, window.devicePixelRatio || 1);
	/* worker.js 주소. 기본은 이 파일(main.js)과 같은 폴더이고, <script> 에 data-worker="경로" 가 있으면 그 주소를 쓴다.
		 실행 중인 스크립트 자신을 찾는다: document.currentScript → (IE11 등) 오류 스택에 찍힌 이 파일 주소 → 마지막 수단으로 마지막 <script> */
	var WORKER = (function () {
		var me = document.currentScript || null, url = '', list, i, m;
		if (!me) {
			try { throw new Error('where'); } catch (e) {
				m = /((?:https?|file):\/\/[^\s()'"]+?):\d+(?::\d+)?(?=\)|\s|$)/.exec(e.stack || '');
				if (m) { url = m[1]; }
			}
			list = document.getElementsByTagName('script');
			for (i = 0; url && i < list.length; i++) { if (list[i].src === url) { me = list[i]; break; } }
			if (!me && !url && list.length) { me = list[list.length - 1]; }
		}
		if (me && me.getAttribute('data-worker')) { return me.getAttribute('data-worker'); }
		if (me && me.src) { url = me.src; }
		return url.replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + 'worker.js';
	})();

	/* ───────── 작은 도구 ───────── */
	function $(id) { return document.getElementById('bocr-' + id); } // 팝업 안의 요소는 id 가 모두 bocr- 로 시작한다
	function on(el, type, fn) { el.addEventListener(type, fn, false); }
	function click(id, fn) { on($(id), 'click', fn); }
	function make(tag, cls, text) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (text != null) { e.textContent = text; } return e; }
	function setClass(el, name, yes) {
		var list = el.className.split(/\s+/), out = [], i;
		for (i = 0; i < list.length; i++) { if (list[i] && list[i] !== name) { out.push(list[i]); } }
		if (yes) { out.push(name); }
		el.className = out.join(' ');
	}
	function press(id, yes) { $(id).setAttribute('aria-pressed', yes ? 'true' : 'false'); }
	function pressed(id) { return $(id).getAttribute('aria-pressed') === 'true'; }
	function up(el, tag, stop) { // 가장 가까운 조상 태그
		while (el && el !== stop) { if (el.nodeName && el.nodeName.toLowerCase() === tag) { return el; } el = el.parentNode; }
		return null;
	}
	function len(x, y) { return Math.sqrt(x * x + y * y); }
	function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
	function repeat(s, n) { var r = ''; while (n-- > 0) { r += s; } return r; }
	function glyph(c) { return String.fromCharCode(0x2800 + c.mask); }
	function clone(o) { return JSON.parse(JSON.stringify(o)); }

	/* ───────── 인식 엔진 연결 ───────── */
	var engine = (function () {
		var worker = null, noWorker = !window.Worker, job = null, count = 0, loading = null;

		function finish(id, r) {
			var j = job;
			if (!j || j.id !== id) { return; }
			job = null; j.done(r);
		}
		function viaPage() { // 워커 없이 화면 쪽에서 계산
			var j = job;
			function run() {
				if (job !== j) { return; }
				var m = j.build(); m.id = j.id;
				setTimeout(function () { window.BrailleEngine.run(m, function (r) { finish(j.id, r); }); }, 30);
			}
			function fail() { loading = null; finish(j.id, { lines: [], fail: 'load' }); }
			if (window.BrailleEngine) { run(); return; }
			if (!loading) { loading = make('script'); loading.src = WORKER; document.body.appendChild(loading); }
			on(loading, 'load', run); on(loading, 'error', fail);
		}
		function start() {
			if (worker || noWorker) { return; }
			try {
				worker = new Worker(WORKER);
				worker.onmessage = function (e) { if (e.data && e.data.r) { finish(e.data.id, e.data.r); } };
				worker.onerror = function (e) {
					if (e.preventDefault) { e.preventDefault(); }
					worker = null; noWorker = true;
					if (job) { viaPage(); }
				};
			} catch (x) { worker = null; noWorker = true; }
		}
		function cancel() { // 계산 중이던 것을 멈춘다
			if (!job) { return; }
			job = null;
			if (worker) { worker.terminate(); worker = null; }
		}
		return {
			warm: start,
			cancel: cancel,
			/* build() 가 워커에 보낼 내용을 만든다. 실패하면 한 번 더 부를 수 있어서 함수로 받는다 */
			ask: function (build, done) {
				var m;
				cancel(); start();
				job = { id: ++count, build: build, done: done };
				if (!worker) { viaPage(); return; }
				m = build(); m.id = job.id;
				worker.postMessage(m, [m.buf]);
			}
		};
	})();

	/* ───────── OCR 팝업 ───────── */
	var S = { open: false, onDone: null, back: null, src: null, r: null, sel: null, hist: [], roi: null, drag: null, flow: '', fill: 'rgba(255,201,31,.45)', roiCol: '#ffc91f', pts: null, zoom: 1, k: 1, q: 1, busy: false, col: '#0b4fd8', bad: '#d3281e' };

	function openPopup(onDone) {
		if (S.open) { return; }
		S.open = true; S.onDone = onDone; S.back = document.activeElement;
		$('root').hidden = false;
		themeColors();
		S.flow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; // 뒤쪽 화면 스크롤 막기
		goStep(1);
		engine.warm();
	}
	function themeColors() { // 선택 셀·영역 색은 ocr.css 의 --bocr-fill, --bocr-roi 를 따른다
		var cs = window.getComputedStyle ? getComputedStyle($('root')) : null, f = cs && cs.getPropertyValue('--bocr-fill'), r = cs && cs.getPropertyValue('--bocr-roi');
		if (f && f.replace(/\s/g, '')) { S.fill = f.replace(/^\s+|\s+$/g, ''); }
		if (r && r.replace(/\s/g, '')) { S.roiCol = r.replace(/^\s+|\s+$/g, ''); }
	}
	function closePopup() {
		if (!S.open) { return; }
		engine.cancel();
		S.open = false; S.busy = false; S.src = S.r = S.sel = S.roi = S.pts = S.drag = null; S.hist = [];
		$('pic').width = $('pic').height = $('ov').width = $('ov').height = 1; // 큰 캔버스 메모리 반납
		$('root').hidden = true;
		document.documentElement.style.overflow = S.flow;
		if (S.back && S.back.focus) { S.back.focus(); }
	}
	function goStep(n) {
		if (n === 1) { engine.cancel(); S.busy = false; S.src = S.r = null; S.sel = null; }
		$('step1').hidden = n !== 1; $('step2').hidden = n !== 2; $('foot').hidden = n !== 2;
		setClass($('box'), 'is-pick', n === 1); setClass($('box'), 'is-read', n === 2); setClass($('root'), 'is-sheet', n === 1);
		$('title').textContent = n === 1 ? '사진에서 점자 읽기' : '인식 결과 확인';
		$('pickMsg').textContent = '';
		$('title').focus();
	}
	function complete() {
		var text, info, fn;
		if ($('done').disabled) { return; }
		text = resultText($('space').value); info = count(); fn = S.onDone;
		closePopup();
		if (fn) { fn(text, info); }
	}

	/* 팝업 안에서만 초점이 돌게 한다 */
	function trap(e) {
		var all = $('box').querySelectorAll('button,input,select,a[href],summary,[tabindex="0"]'), list = [], i, el, a = document.activeElement;
		for (i = 0; i < all.length; i++) { el = all[i]; if (!el.disabled && el.getClientRects().length) { list.push(el); } }
		if (!list.length) { return; }
		if (e.shiftKey && (a === list[0] || a === $('title') || !$('box').contains(a))) { e.preventDefault(); list[list.length - 1].focus(); }
		else if (!e.shiftKey && (a === list[list.length - 1] || !$('box').contains(a))) { e.preventDefault(); list[0].focus(); }
	}

	/* ───────── 사진 열기 ───────── */
	function openFile(f) {
		var url, im;
		if (!f) { return; }
		if (f.type && !/^image\//.test(f.type)) { goStep(1); $('pickMsg').textContent = '이미지 파일만 열 수 있습니다.'; return; }
		url = (window.URL || window.webkitURL).createObjectURL(f);
		im = new Image();
		function free() { (window.URL || window.webkitURL).revokeObjectURL(url); }
		im.onload = function () { if (S.open) { setImage(im, im.naturalWidth, im.naturalHeight); } free(); };
		im.onerror = function () { free(); if (S.open) { goStep(1); $('pickMsg').textContent = '이 파일은 브라우저가 열지 못합니다. JPG나 PNG로 바꿔서 다시 열어 주세요.'; } };
		im.src = url;
	}
	function canvas(w, h) { var c = make('canvas'); c.width = w; c.height = h; return c; }
	function ctx(c) { return c.getContext('2d', { willReadFrequently: true }) || c.getContext('2d'); }

	function setImage(im, w, h) {
		var k = Math.min(1, 4000 / Math.max(w, h)), c = canvas(Math.round(w * k), Math.round(h * k)), x = ctx(c);
		x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
		x.imageSmoothingQuality = 'high';
		x.drawImage(im, 0, 0, c.width, c.height);
		S.src = c; S.roi = null; S.zoom = 1;
		pickColors();
		goStep(2); showImage(); recognize();
	}
	function pickColors() { // 어두운 사진에는 밝은 표시 색
		var t = canvas(24, 24), x = ctx(t), d, i, s = 0, dark;
		x.drawImage(S.src, 0, 0, 24, 24);
		d = x.getImageData(0, 0, 24, 24).data;
		for (i = 0; i < d.length; i += 4) { s += 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; }
		dark = s / 576 < 105;
		S.col = dark ? '#4fd2ff' : '#0b4fd8'; S.bad = dark ? '#ff8f80' : '#d3281e';
	}
	function showImage() {
		var p = $('pic');
		p.width = S.src.width; p.height = S.src.height;
		p.getContext('2d').drawImage(S.src, 0, 0);
		$('all').hidden = !S.roi;
		layout();
	}
	function layout() {
		var v, cw, max, fit, h, w, o;
		if (!S.src) { return; }
		v = $('view'); cw = v.clientWidth;
		if (!cw) { return; }
		max = window.innerWidth > 820 ? Math.max(260, $('box').clientHeight - 270) : Math.max(220, window.innerHeight * 0.42);
		fit = Math.min(cw / S.src.width, 3);
		h = Math.round(clamp(S.src.height * fit, 150, max));
		if (Math.abs(v.offsetHeight - h) > 3) { v.style.height = h + 'px'; }
		S.k = fit * S.zoom;
		w = Math.round(S.src.width * S.k); h = Math.round(S.src.height * S.k);
		$('inner').style.width = w + 'px'; $('inner').style.height = h + 'px';
		S.q = Math.min(DPR, 4096 / Math.max(w, h));
		o = $('ov'); o.width = Math.round(w * S.q); o.height = Math.round(h * S.q);
		draw();
	}

	/* ───────── 인식 표시 ───────── */
	function eachCell(fn) {
		var L = S.r ? S.r.lines : [], l, i;
		for (l = 0; l < L.length; l++) { for (i = 0; i < L[l].cells.length; i++) { fn(L[l].cells[i], l, i); } }
	}
	function isSel(l, i) { return !!S.sel && S.sel[0] === l && S.sel[1] === i; }
	function selCell() { var L = S.r && S.sel && S.r.lines[S.sel[0]]; return (L && L.cells[S.sel[1]]) || null; }
	function dot(x, cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); }

	function draw() {
		var o = $('ov'), x = o.getContext('2d'), q = S.q, z = S.k * q, r, i, rad, ring;
		x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, o.width, o.height);
		if (S.pts) {
			for (i = 0; i < S.pts.length; i++) {
				dot(x, S.pts[i][0] * z, S.pts[i][1] * z, 7 * q);
				x.fillStyle = S.fill; x.fill(); x.lineWidth = 2.5 * q; x.strokeStyle = S.col; x.stroke();
			}
		} else if (S.r && pressed('mark')) {
			ring = S.r.pitch * z > 13 * q;
			rad = ring ? S.r.pitch * 0.36 * z : Math.max(1.3 * q, S.r.pitch * 0.2 * z);
			eachCell(function (c, l, n) {
				var sel = isSel(l, n), bad = c.conf < 0.3, k;
				x.beginPath();
				for (k = 0; k < 4; k++) { x[k ? 'lineTo' : 'moveTo'](c.quad[k][0] * z, c.quad[k][1] * z); }
				x.closePath();
				x.lineWidth = (sel ? 3 : 1) * q; x.strokeStyle = x.fillStyle = bad ? S.bad : S.col;
				if (sel) { x.fillStyle = S.fill; x.fill(); x.fillStyle = x.strokeStyle; }
				x.globalAlpha = sel || bad ? 1 : 0.5; x.stroke(); x.globalAlpha = 1;
				x.lineWidth = 1.6 * q;
				for (k = 0; k < c.pos.length; k++) {
					if (c.mask >> k & 1) { dot(x, c.pos[k][0] * z, c.pos[k][1] * z, rad); if (ring) { x.stroke(); } else { x.fill(); } }
				}
			});
		}
		r = S.drag || S.roi;
		if (r) {
			r = [Math.round(r[0] * z), Math.round(r[1] * z), Math.round(r[2] * z), Math.round(r[3] * z)];
			x.fillStyle = 'rgba(22,20,15,.5)'; // 영역 바깥을 어둡게
			x.fillRect(0, 0, o.width, r[1]); x.fillRect(0, r[3], o.width, o.height - r[3]);
			x.fillRect(0, r[1], r[0], r[3] - r[1]); x.fillRect(r[2], r[1], o.width - r[2], r[3] - r[1]);
			x.strokeStyle = S.roiCol; x.lineWidth = 3 * q; x.strokeRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
		}
	}

	/* ───────── 인식 ───────── */
	function stat(t) { $('stat').textContent = t; }

	function begin() { S.r = null; S.sel = null; S.hist = []; S.busy = true; render(); draw(); stat('점자를 읽는 중입니다…'); }
	function finished(r) {
		S.busy = false; S.r = r;
		$('used').textContent = !r.device ? '' : (r.mode === 'screen' ? '스크린샷은 CPU로 계산' : r.device + '로 계산') + (r.ms ? ', ' + (r.ms / 1000).toFixed(1) + '초' : '');
		render(); draw();
	}
	function shift(c, dx, dy) { // 영역 안 좌표를 사진 전체 좌표로
		var k;
		if (c.mv) { return; }
		c.mv = 1;
		for (k = 0; k < c.pos.length; k++) { c.pos[k] = [c.pos[k][0] + dx, c.pos[k][1] + dy]; }
		for (k = 0; k < 4; k++) { c.quad[k] = [c.quad[k][0] + dx, c.quad[k][1] + dy]; }
	}
	function recognize() {
		var a, w, h;
		if (!S.src) { return; }
		a = S.roi || [0, 0, S.src.width, S.src.height]; w = a[2] - a[0]; h = a[3] - a[1];
		dotMode(false); begin();
		engine.ask(function () {
			var d = $('dots').value;
			return { buf: ctx(S.src).getImageData(a[0], a[1], w, h).data.buffer, w: w, h: h, mode: $('mode').value, device: $('device').value, dots8: d === '' ? undefined : d === '8' };
		}, function (r) {
			var l, i, k, L;
			for (l = 0; l < r.lines.length; l++) {
				L = r.lines[l];
				for (i = 0; i < L.cells.length; i++) { shift(L.cells[i], a[0], a[1]); }
				for (k = 0; L.alts && k < L.alts.length; k++) { for (i = 0; i < L.alts[k].length; i++) { shift(L.alts[k][i], a[0], a[1]); } }
			}
			finished(r);
		});
	}
	function readPoints() { // 손으로 찍은 점으로 읽기
		var pts = S.pts;
		dotMode(false); begin();
		engine.ask(function () { return { buf: new ArrayBuffer(0), w: 0, h: 0, mode: 'points', pts: pts }; }, finished);
	}

	/* ───────── 결과 ───────── */
	function lineText(cells) { var t = '', i; for (i = 0; i < cells.length; i++) { t += repeat(BLANK, cells[i].blank) + glyph(cells[i]); } return t; }
	function resultText(space) {
		var out = [], l, t;
		for (l = 0; l < S.r.lines.length; l++) { out.push(lineText(S.r.lines[l].cells).replace(/\u2800+$/, '')); }
		t = out.join('\n');
		return space === 's' ? t.replace(/\u2800/g, ' ') : t;
	}
	function count() {
		var n = 0, bad = 0;
		eachCell(function (c) { if (c.mask) { n++; } if (c.conf < 0.3) { bad++; } });
		return { lines: S.r.lines.length, cells: n, doubt: bad };
	}
	function render() {
		var o = $('out'), has = !!S.r && S.r.lines.length > 0, cols = 1, l, i, n, f, s, c, info;
		$('done').disabled = !has || S.busy || !!S.pts; $('undo').disabled = !S.hist.length;
		o.textContent = '';
		if (!S.r) { o.appendChild(make('div', 'bocr-msg', S.busy ? '읽는 중…' : '')); editor(); return; }
		if (!has) {
			stat('점자를 찾지 못했습니다.');
			o.appendChild(make('div', 'bocr-msg', S.r.fail === 'load' ? '인식 엔진(worker.js)을 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요.' :
				S.r.fail === 'weak' ? '점처럼 보이는 것은 있지만 한 줄로 이어지지 않아 점자로 판단하지 않았습니다. 점자 부분만 ‘영역 선택’으로 지정하거나 ‘점 직접 찍기’를 써 보세요.' :
					'점자를 찾지 못했습니다. ‘영역 선택’으로 점자 부분만 지정해 보세요. 반사가 심하면 ‘점 직접 찍기’로 점을 찍어 읽을 수 있습니다.'));
			editor(); return;
		}
		for (l = 0; l < S.r.lines.length; l++) { for (n = 0, i = 0; i < S.r.lines[l].cells.length; i++) { n += S.r.lines[l].cells[i].blank + 1; } cols = Math.max(cols, n); }
		o.style.fontSize = clamp((o.clientWidth - 28) / (cols * 0.64), 17, 34) + 'px';
		f = document.createDocumentFragment();
		for (l = 0; l < S.r.lines.length; l++) {
			for (i = 0; i < S.r.lines[l].cells.length; i++) {
				c = S.r.lines[l].cells[i];
				if (c.blank) { f.appendChild(document.createTextNode(repeat(BLANK, c.blank))); }
				s = make('span', 'bocr-cell' + (c.conf < 0.3 ? ' is-bad' : '') + (isSel(l, i) ? ' is-on' : ''), glyph(c));
				s.id = 'bocr-c' + l + '-' + i;
				f.appendChild(s);
			}
			f.appendChild(document.createTextNode('\n'));
		}
		o.appendChild(f);
		info = count();
		if (!S.pts) { stat(info.lines + '줄 ' + info.cells + '셀' + (info.doubt ? ', 붉은 ' + info.doubt + '셀은 확인 필요' : '')); }
		editor();
	}
	function select(l, i, reveal) {
		var o = $('out'), old = selCell() && $('c' + S.sel[0] + '-' + S.sel[1]), s, v, b, top;
		if (old) { setClass(old, 'is-on', false); }
		S.sel = [l, i]; s = $('c' + l + '-' + i);
		if (s) {
			setClass(s, 'is-on', true);
			top = s.getBoundingClientRect().top - o.getBoundingClientRect().top;
			if (top < 0 || top + s.offsetHeight > o.clientHeight) { o.scrollTop += top - 60; }
		}
		if (reveal) {
			v = $('view'); b = boxOf(S.r.lines[l].cells[i]);
			if (b[0] * S.k < v.scrollLeft || b[2] * S.k > v.scrollLeft + v.clientWidth) { v.scrollLeft = (b[0] + b[2]) / 2 * S.k - v.clientWidth / 2; }
			if (b[1] * S.k < v.scrollTop || b[3] * S.k > v.scrollTop + v.clientHeight) { v.scrollTop = (b[1] + b[3]) / 2 * S.k - v.clientHeight / 2; }
		}
		draw(); editor();
	}

	/* 글자가 적을 때 가능한 다른 해석 */
	function showAlts() {
		var o = $('alts'), any = false, l, k, L, b, now;
		function choose(line, cells) { return function () { save(); S.sel = null; S.r.lines[line].cells = clone(cells); render(); draw(); }; }
		function plain(cells) { return lineText(cells).replace(/^\u2800+/, ''); }
		o.textContent = '';
		for (l = 0; S.r && l < S.r.lines.length; l++) {
			L = S.r.lines[l];
			if (!L.alts || L.alts.length < 2) { continue; }
			if (!any) { any = true; b = o.appendChild(make('div', 'bocr-h', '다른 해석')); b.setAttribute('role', 'heading'); b.setAttribute('aria-level', '3'); o.appendChild(make('div', 'bocr-sub', '글자 수가 적으면 셀 경계가 여러 가지로 읽힐 수 있습니다. 맞는 것을 고르세요.')); }
			now = plain(L.cells); k = o.appendChild(make('div', 'bocr-altrow')); k.setAttribute('role', 'group'); k.setAttribute('aria-label', (l + 1) + '번째 줄 해석');
			for (var n = 0; n < L.alts.length; n++) {
				b = make('button', 'bocr-btn is-dots', plain(L.alts[n])); b.type = 'button';
				b.setAttribute('aria-pressed', b.textContent === now ? 'true' : 'false');
				on(b, 'click', choose(l, L.alts[n])); k.appendChild(b);
			}
		}
		o.hidden = !any;
	}

	/* ───────── 셀 고치기 ───────── */
	function boxOf(c) {
		var q = c.quad;
		return [Math.min(q[0][0], q[1][0], q[2][0], q[3][0]), Math.min(q[0][1], q[1][1], q[2][1], q[3][1]), Math.max(q[0][0], q[1][0], q[2][0], q[3][0]), Math.max(q[0][1], q[1][1], q[2][1], q[3][1])];
	}
	function inside(c, x, y) {
		var s = 0, i, a, b, z;
		for (i = 0; i < 4; i++) {
			a = c.quad[i]; b = c.quad[(i + 1) % 4];
			z = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
			if (!z) { continue; }
			if (!s) { s = z > 0 ? 1 : -1; } else if ((z > 0 ? 1 : -1) !== s) { return false; }
		}
		return true;
	}
	function save() { S.hist.push(JSON.stringify(S.r.lines)); if (S.hist.length > 100) { S.hist.shift(); } }
	function edit(fn) {
		var L, l;
		if (!selCell()) { return; }
		save(); L = S.r.lines[S.sel[0]];
		fn(L, S.sel[1], L.cells[S.sel[1]]);
		if (!L.cells.length) { S.r.lines.splice(S.sel[0], 1); }
		l = Math.min(S.sel[0], S.r.lines.length - 1);
		S.sel = l < 0 ? null : [l, clamp(S.sel[1], 0, S.r.lines[l].cells.length - 1)];
		render(); draw();
	}
	function flip(b) { edit(function (L, i, c) { c.mask ^= 1 << b; c.conf = 1; }); }
	function undo() {
		if (!S.hist.length) { return; }
		S.r.lines = JSON.parse(S.hist.pop());
		if (!selCell()) { S.sel = null; }
		render(); draw();
	}
	function remove(L, i, c) { L.cells.splice(i, 1); if (L.cells[i]) { L.cells[i].blank += c.blank + (c.mask || c.ate ? 1 : 0); } }
	function addAfter(L, i, c) {
		var next = L.cells[i + 1], ate = !!(next && next.blank), dx = c.quad[1][0] - c.quad[0][0], dy = c.quad[1][1] - c.quad[0][1], n = clone(c);
		if (ate) { next.blank--; } // 뒤에 있던 빈칸 하나를 새 셀로 쓴다
		n.mask = 0; n.blank = 0; n.ate = ate; n.conf = 1; n.mv = 0; shift(n, dx, dy);
		L.cells.splice(i + 1, 0, n); S.sel = [S.sel[0], i + 1];
	}
	function turnLine(L, i) { // 거꾸로 찍힌 줄을 180도 돌려 읽기
		var T = [5, 4, 3, 2, 1, 0, 7, 6], C = L.cells, n = C.length, out = [], k, b, z, m, p;
		for (k = 0; k < n; k++) {
			z = clone(C[n - 1 - k]);
			for (m = 0, b = 0; b < 8; b++) { if (z.mask >> b & 1) { m |= 1 << T[b]; } }
			p = z.pos.slice(0, 6).reverse(); if (z.pos.length > 6) { p.push(z.pos[7], z.pos[6]); }
			z.mask = m; z.pos = p; z.blank = k ? C[n - k].blank : C[0].blank;
			out.push(z);
		}
		L.cells = out; S.sel = [S.sel[0], n - 1 - i];
	}
	function editor() {
		var c = selCell(), order, pad = $('pad'), i, b, t, names = [], g, q, w, h, k, kids;
		showAlts();
		$('ed').hidden = !c;
		if (!c) { return; }
		order = S.r.dots8 ? [0, 3, 1, 4, 2, 5, 6, 7] : [0, 3, 1, 4, 2, 5];
		if (pad.children.length !== order.length) {
			pad.textContent = '';
			for (i = 0; i < order.length; i++) {
				b = order[i]; t = make('button', 'bocr-key', String(b + 1)); t.type = 'button'; t.setAttribute('data-b', b); t.setAttribute('aria-label', '점 ' + (b + 1)); pad.appendChild(t);
			}
		}
		for (kids = pad.children, i = 0; i < kids.length; i++) { kids[i].setAttribute('aria-pressed', c.mask >> +kids[i].getAttribute('data-b') & 1 ? 'true' : 'false'); }
		for (i = 0; i < 8; i++) { if (c.mask >> i & 1) { names.push(i + 1); } }
		$('edt').textContent = (S.sel[0] + 1) + '번째 줄 ' + (S.sel[1] + 1) + '번째 셀';
		$('edn').textContent = '점 ' + (names.join('-') || '없음');
		$('bm').disabled = !c.blank;
		/* 셀 부분 확대 */
		g = $('crop').getContext('2d'); q = c.quad;
		w = len(q[1][0] - q[0][0], q[1][1] - q[0][1]) || 1; h = len(q[3][0] - q[0][0], q[3][1] - q[0][1]) || 1;
		k = Math.min(240 / (w * 1.35), 320 / (h * 1.2));
		g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#888'; g.fillRect(0, 0, 240, 320);
		g.translate(120, 160); g.scale(k, k); g.rotate(-Math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]));
		g.drawImage(S.src, -(q[0][0] + q[2][0]) / 2, -(q[0][1] + q[2][1]) / 2);
	}

	/* ───────── 점 직접 찍기 ───────── */
	function dotMode(yes) {
		S.pts = null;
		if (yes) {
			S.pts = [];
			eachCell(function (c) { for (var k = 0; k < c.pos.length; k++) { if (c.mask >> k & 1) { S.pts.push(c.pos[k]); } } });
			roiMode(false);
			stat('사진에서 점을 눌러 넣거나 빼세요. 다 찍으면 ‘찍은 점으로 읽기’를 누르세요.');
		}
		press('dot', yes); $('dot').textContent = yes ? '찍은 점으로 읽기' : '점 직접 찍기';
		$('done').disabled = yes || !S.r || !S.r.lines.length;
		draw();
	}
	function tapDot(p) {
		var R = Math.max(9 / S.k, S.r && S.r.pitch ? S.r.pitch * 0.4 : 0), i;
		for (i = 0; i < S.pts.length; i++) { if (len(S.pts[i][0] - p[0], S.pts[i][1] - p[1]) < R) { S.pts.splice(i, 1); draw(); return; } }
		S.pts.push(p); draw();
	}

	/* ───────── 사진 위 조작 ───────── */
	var from = null;
	function at(e) {
		var b = $('ov').getBoundingClientRect(), t = e.touches && e.touches[0] || e;
		return [clamp((t.clientX - b.left) / S.k, 0, S.src.width), clamp((t.clientY - b.top) / S.k, 0, S.src.height)];
	}
	function roiMode(yes) { press('roi', yes); setClass($('inner'), 'is-roi', yes); from = S.drag = null; }
	function dragStart(e) {
		if (!S.src || !pressed('roi')) { return; }
		from = at(e);
		if (e.pointerId != null && $('ov').setPointerCapture) { $('ov').setPointerCapture(e.pointerId); }
		if (e.cancelable && e.type !== 'pointerdown') { e.preventDefault(); }
	}
	function dragMove(e) {
		var p;
		if (!from) { return; }
		p = at(e); S.drag = [Math.min(from[0], p[0]), Math.min(from[1], p[1]), Math.max(from[0], p[0]), Math.max(from[1], p[1])];
		if (e.cancelable) { e.preventDefault(); }
		draw();
	}
	function dragEnd() {
		var r = S.drag, i;
		if (!from) { return; }
		from = S.drag = null;
		if (r && r[2] - r[0] > 12 && r[3] - r[1] > 12) {
			for (i = 0; i < 4; i++) { r[i] = Math.round(r[i]); }
			/* 끝난 직후의 click 이 셀 선택으로 이어지지 않게 조금 뒤에 모드를 끈다 */
			S.roi = r; $('all').hidden = false; setTimeout(function () { roiMode(false); draw(); }, 0); recognize();
		} else { draw(); }
	}
	function dragCancel() { from = S.drag = null; draw(); }

	function tap(e) {
		var p, best = null, bd = 1e9, k, d, hit = -1;
		if (!S.src || pressed('roi')) { return; }
		p = at(e);
		if (S.pts) { tapDot(p); return; }
		eachCell(function (c, l, i) {
			var b, q;
			if (!inside(c, p[0], p[1])) { return; }
			b = boxOf(c); q = len(p[0] - (b[0] + b[2]) / 2, p[1] - (b[1] + b[3]) / 2);
			if (q < bd) { bd = q; best = [l, i, c]; }
		});
		if (!best) { return; }
		if (isSel(best[0], best[1]) && S.r.pitch * S.k > 14) { // 이미 고른 셀이면 누른 점을 켜고 끈다
			d = S.r.pitch * 0.45;
			for (k = 0; k < best[2].pos.length; k++) { bd = len(p[0] - best[2].pos[k][0], p[1] - best[2].pos[k][1]); if (bd < d) { d = bd; hit = k; } }
			if (hit >= 0) { flip(hit); return; }
		}
		select(best[0], best[1], false);
	}
	function rotate() {
		var c, x;
		if (!S.src) { return; }
		c = canvas(S.src.height, S.src.width); x = ctx(c);
		x.translate(c.width, 0); x.rotate(Math.PI / 2); x.drawImage(S.src, 0, 0);
		S.src = c; S.roi = null; showImage(); recognize();
	}
	function zoom(f) {
		var v = $('view'), cx = (v.scrollLeft + v.clientWidth / 2) / S.k, cy = (v.scrollTop + v.clientHeight / 2) / S.k;
		S.zoom = clamp(S.zoom * f, 0.5, 8); layout();
		v.scrollLeft = cx * S.k - v.clientWidth / 2; v.scrollTop = cy * S.k - v.clientHeight / 2;
	}
	function keys(e) { // 결과 칸의 키보드 조작
		var N = S.r ? S.r.lines : [], l, i, t = null, k = e.key;
		if (!N.length || S.pts) { return; }
		l = S.sel ? S.sel[0] : 0; i = S.sel ? S.sel[1] : -1;
		if (k === 'ArrowRight' || k === 'Right') { t = i + 1 < N[l].cells.length ? [l, i + 1] : l + 1 < N.length ? [l + 1, 0] : null; }
		else if (k === 'ArrowLeft' || k === 'Left') { t = i > 0 ? [l, i - 1] : l > 0 ? [l - 1, N[l - 1].cells.length - 1] : null; }
		else if ((k === 'ArrowDown' || k === 'Down') && l + 1 < N.length) { t = [l + 1, clamp(i, 0, N[l + 1].cells.length - 1)]; }
		else if ((k === 'ArrowUp' || k === 'Up') && l > 0) { t = [l - 1, clamp(i, 0, N[l - 1].cells.length - 1)]; }
		else if (/^[1-8]$/.test(k) && S.sel && !e.ctrlKey && !e.metaKey && !e.altKey && (S.r.dots8 || k < 7)) { e.preventDefault(); flip(k - 1); return; }
		else if ((k === 'Delete' || k === 'Del') && S.sel) { e.preventDefault(); edit(remove); return; }
		if (t) { e.preventDefault(); select(t[0], t[1], true); }
	}
	function firstImage(list) { for (var i = 0; list && i < list.length; i++) { if (/^image\//.test(list[i].type)) { return list[i]; } } return null; }

	/* ───────── 팝업 이벤트 ───────── */
	click('close', closePopup);
	click('done', complete);
	click('again', function () { goStep(1); });
	click('undo', undo);
	click('roi', function () { if (S.pts) { dotMode(false); render(); } roiMode(!pressed('roi')); draw(); });
	click('all', function () { S.roi = null; $('all').hidden = true; recognize(); });
	click('dot', function () { if (S.busy) { return; } if (S.pts) { readPoints(); } else { dotMode(true); } });
	click('rot', rotate);
	click('mark', function () { press('mark', !pressed('mark')); draw(); });
	click('zi', function () { zoom(1.5); });
	click('zo', function () { zoom(1 / 1.5); });
	click('bm', function () { edit(function (L, i, c) { c.blank = Math.max(0, c.blank - 1); }); });
	click('bp', function () { edit(function (L, i, c) { c.blank++; }); });
	click('add', function () { edit(addAfter); });
	click('del', function () { edit(remove); });
	click('turn', function () { edit(turnLine); });
	click('pad', function (e) { var t = up(e.target, 'button', $('pad')); if (t) { flip(+t.getAttribute('data-b')); } });
	click('out', function (e) { var t = up(e.target, 'span', $('out')), p; if (t && !S.pts) { p = /(\d+)-(\d+)$/.exec(t.id); select(+p[1], +p[2], true); } });
	on($('out'), 'keydown', keys);
	click('ov', tap);
	if (window.PointerEvent) {
		on($('ov'), 'pointerdown', dragStart); on($('ov'), 'pointermove', dragMove); on($('ov'), 'pointerup', dragEnd); on($('ov'), 'pointercancel', dragCancel);
	} else {
		on($('ov'), 'mousedown', dragStart); on(document, 'mousemove', dragMove); on(document, 'mouseup', dragEnd);
		on($('ov'), 'touchstart', dragStart); on($('ov'), 'touchmove', dragMove); on($('ov'), 'touchend', dragEnd); on($('ov'), 'touchcancel', dragCancel);
	}
	function fileChosen(e) { var f = e.target.files && e.target.files[0]; openFile(f); e.target.value = ''; }
	on($('file'), 'change', fileChosen); on($('cam'), 'change', fileChosen);
	on($('mode'), 'change', recognize); on($('dots'), 'change', recognize); on($('device'), 'change', recognize);

	on(document, 'keydown', function (e) {
		if (!S.open) { return; }
		if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closePopup(); }
		else if (e.key === 'Tab') { trap(e); }
		else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === 'z' || e.key === 'Z') && S.hist.length) { e.preventDefault(); undo(); }
	});
	on(document, 'paste', function (e) {
		var f;
		if (!S.open) { return; }
		f = firstImage(e.clipboardData && e.clipboardData.files);
		if (f) { e.preventDefault(); openFile(f); }
	});
	on($('root'), 'dragover', function (e) { e.preventDefault(); setClass($('box'), 'is-drop', true); });
	on($('root'), 'dragleave', function (e) { if (!e.relatedTarget) { setClass($('box'), 'is-drop', false); } });
	on($('root'), 'drop', function (e) { e.preventDefault(); setClass($('box'), 'is-drop', false); openFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); });
	if (window.ResizeObserver) { new ResizeObserver(function () { layout(); }).observe($('box')); }
	on(window, 'resize', layout);

	window.BrailleOCR = { open: openPopup, close: closePopup };
})();
