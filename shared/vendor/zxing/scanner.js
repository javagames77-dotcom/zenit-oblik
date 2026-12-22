/* Сканер штрих-кодов и QR для веб-приложений (PWA, ТСД, телефон).
   Движок: zxing-wasm 3.1.5 (ZXing-C++). Файлы лежат в ./vendor/, без внешних CDN.
   Три способа ввода:
     1) камера телефона в реальном времени;
     2) фото кода родной камерой (запасной путь, резче на слабых камерах);
     3) встроенный сканер ТСД (работает как клавиатура: быстро «печатает» код и жмёт Enter).
   Использование:
     const sc = Scanner.create({ video, onCode: text => {...}, onStatus: t => {...} });
     await sc.startCamera();  sc.stop();
     sc.readFile(file);       // фото кода
     Scanner.listenHardware(text => {...});   // ТСД
*/
(function (global) {
  'use strict';
  const FORMATS = ['EAN13', 'EAN8', 'UPCA', 'UPCE', 'Code128', 'Code39', 'QRCode', 'DataMatrix'];
  let ready = null;

  function init(wasmUrl = './vendor/zxing_reader.wasm') {
    if (ready) return ready;
    if (!global.ZXingWASM) return Promise.reject(new Error('Модуль сканера не загрузился (vendor/zxing-reader.js)'));
    // .wasm грузим сами: не зависит от MIME на хостинге и берётся из кэша без сети
    ready = fetch(wasmUrl)
      .then(r => { if (!r.ok) throw new Error('Модуль сканера не найден (' + r.status + ')'); return r.arrayBuffer(); })
      .then(buf => { global.ZXingWASM.prepareZXingModule({ overrides: { wasmBinary: buf }, fireImmediately: true }); })
      .catch(e => { ready = null; throw e; });
    return ready;
  }

  async function readImageData(imageData) {
    await init();
    const res = await global.ZXingWASM.readBarcodes(imageData, { formats: FORMATS, tryHarder: true, maxNumberOfSymbols: 6 });
    return res.filter(r => r.isValid && r.text).map(r => ({ text: r.text, format: r.format }));
  }

  async function readFile(file) {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    const cx = c.getContext('2d', { willReadFrequently: true });
    cx.drawImage(bmp, 0, 0, c.width, c.height);
    return readImageData(cx.getImageData(0, 0, c.width, c.height));
  }

  function create({ video, onCode, onStatus = () => {}, confirmReads = 2 }) {
    let stream = null, timer = null, stopped = true, last = '', same = 0, track = null;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    async function startCamera() {
      stopped = false;
      try { await init(); } catch (e) { onStatus(e.message); }
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
      } catch (e) {
        onStatus(e && e.name === 'NotAllowedError' ? 'Нет доступа к камере — разрешите камеру для сайта' : 'Камера недоступна: ' + (e.message || e.name));
        return false;
      }
      if (stopped) { stream.getTracks().forEach(t => t.stop()); return false; }
      video.srcObject = stream;
      try { await video.play(); } catch (_) {}
      track = stream.getVideoTracks()[0];
      const caps = track.getCapabilities ? track.getCapabilities() : {};
      try { if (caps.focusMode && caps.focusMode.includes('continuous')) await track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (_) {}
      onStatus('Ищу код…');
      loop();
      return { torch: !!caps.torch, zoom: !!(caps.zoom && caps.zoom.max >= 2) };
    }

    async function loop() {
      if (stopped || !stream) return;
      const w = video.videoWidth, h = video.videoHeight;
      if (w && h) {
        const k = Math.min(1, 1920 / Math.max(w, h));
        canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        try {
          const codes = await readImageData(ctx.getImageData(0, 0, canvas.width, canvas.height));
          if (codes.length) {
            // защита от ложных чтений: код должен прочитаться N раз подряд
            if (codes[0].text === last) same++; else { last = codes[0].text; same = 1; }
            if (same >= confirmReads) { if (navigator.vibrate) navigator.vibrate(60); onCode(codes[0].text, codes); return; }
          }
        } catch (e) { onStatus('Ошибка распознавания: ' + (e.message || e)); }
      }
      timer = setTimeout(loop, 80);
    }

    function stop() {
      stopped = true; last = ''; same = 0;
      if (timer) { clearTimeout(timer); timer = null; }
      if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    }
    const torch = on => track && track.applyConstraints({ advanced: [{ torch: !!on }] }).catch(() => {});
    const zoom = x2 => track && track.applyConstraints({ advanced: [{ zoom: x2 ? 2 : 1 }] }).catch(() => {});
    return { startCamera, stop, resume: () => { if (stream) { stopped = false; last = ''; same = 0; loop(); } }, torch, zoom };
  }

  /* Встроенный сканер ТСД: «печатает» код очень быстро (< 50 мс между символами) и жмёт Enter.
     Ловим это, не мешая обычному вводу с клавиатуры. */
  function listenHardware(onCode, { maxGap = 50, minLen = 4 } = {}) {
    let buf = '', lastT = 0;
    const h = e => {
      const now = performance.now();
      if (now - lastT > maxGap) buf = '';
      lastT = now;
      if (e.key === 'Enter') {
        if (buf.length >= minLen) { e.preventDefault(); const t = buf; buf = ''; onCode(t.trim()); }
        buf = ''; return;
      }
      if (e.key && e.key.length === 1) buf += e.key;
    };
    document.addEventListener('keydown', h, true);
    return () => document.removeEventListener('keydown', h, true);
  }

  global.Scanner = { init, create, readFile, readImageData, listenHardware, FORMATS };
})(window);
