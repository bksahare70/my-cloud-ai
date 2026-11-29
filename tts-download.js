
/* =========================================================
   MY CLOUD AI — PROFESSIONAL MIXED HINDI + ENGLISH TTS
   Free browser-side generation | WAV | Cloud Save
   ========================================================= */
(() => {
  "use strict";

  if (window.__MYCLOUD_PRO_TTS__) return;
  window.__MYCLOUD_PRO_TTS__ = true;

  const $ = id => document.getElementById(id);
  const models = {};
  let busy = false;
  let cancelled = false;
  let resultBlob = null;
  let resultURL = null;

  const MODEL = {
    hi: "Xenova/mms-tts-hin",
    en: "Xenova/mms-tts-eng"
  };

  const css = document.createElement("style");
  css.textContent = `
    #proTTS{border:1px solid var(--line,#dce5f2);
      border-radius:16px;padding:16px;margin:16px 0;
      background:var(--panel,#fff);color:var(--ink,#17233d)}
    #proTTS button{padding:11px 14px;border-radius:10px;
      border:1px solid var(--line,#dce5f2);cursor:pointer;
      background:var(--panel,#fff);color:var(--ink,#17233d)}
    #proTTS .primary{background:var(--accent,#2563eb);
      color:white;border-color:var(--accent,#2563eb)}
    #proTTS button:disabled{opacity:.45}
    #proTTS .pro-row{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}
    #proTTS .pro-row button{flex:1 1 140px}
    #proTTS select{width:100%;padding:11px;border-radius:10px;
      border:1px solid var(--line);background:var(--bg);color:var(--ink)}
    #proTTS .pro-info{padding:11px;border-radius:10px;
      background:var(--bg);color:var(--muted);margin-top:12px}
    #proTTS .pro-track{height:9px;border-radius:20px;
      background:var(--line);overflow:hidden;margin-top:12px}
    #proTTS .pro-track span{display:block;height:100%;width:0;
      background:var(--accent);transition:width .2s}
    #proTTS audio{width:100%;margin-top:12px}
  `;
  document.head.appendChild(css);

  function show(message) {
    const el = $("proTTSStatus");
    if (el) el.textContent = message;
  }

  function setProgress(value) {
    const el = $("proTTSProgress");
    if (el) el.style.width = Math.max(0, Math.min(100, value)) + "%";
  }

  function pauseUI() {
    return new Promise(resolve => setTimeout(resolve, 50));
  }

  function addPanel() {
    if (!$("speechText") || $("proTTS")) return;

    const panel = document.createElement("section");
    panel.id = "proTTS";
    panel.innerHTML = `
      <h2>🎙️ Professional AI Voice Generator</h2>
      <p>Hindi + English Automatic Mixed Voice</p>

      <label for="proTTSMode">Voice Language Mode</label>
      <select id="proTTSMode">
        <option value="auto">Automatic Hindi + English</option>
        <option value="hi">Hindi Only</option>
        <option value="en">English Only</option>
      </select>

      <div class="pro-info">
        <b>Smart Language Detection:</b>
        देवनागरी हिंदी अपने-आप Hindi मॉडल से और English अक्षर English मॉडल से बोलवाए जाएँगे।
        स्क्रिप्ट का क्रम सुरक्षित रखा जाएगा।
      </div>

      <div class="pro-row">
        <button class="primary" id="proTTSGenerate">🎙️ Generate Voice</button>
        <button id="proTTSStop" disabled>⏹ Stop</button>
      </div>

      <div id="proTTSStatus" class="pro-info">
        अपनी Script ऊपर लिखें और Generate Voice दबाएँ।
      </div>

      <div class="pro-track"><span id="proTTSProgress"></span></div>

      <audio id="proTTSPlayer" controls hidden></audio>

      <div class="pro-row" id="proTTSActions" hidden>
        <button class="primary" id="proTTSDownload">⬇ Download WAV</button>
        <button id="proTTSSave">☁ Save to My All Files</button>
      </div>

      <div class="pro-info">
        <b>ध्यान दें:</b> पहली बार मॉडल डाउनलोड होगा।
        दूसरी बार Browser Cache उपलब्ध होने पर जल्दी खुल सकता है।
        वास्तविक Male/Female/Kids voice इस मॉडल में उपलब्ध नहीं है।
        फोन और ब्राउज़र की क्षमता के अनुसार गति अलग हो सकती है।
      </div>
    `;

    const original = $("speechText").closest(".panel");
    if (original?.parentNode) {
      original.parentNode.insertBefore(panel, original.nextSibling);
    } else {
      document.querySelector("main")?.prepend(panel);
    }

    $("proTTSGenerate").onclick = generate;

    $("proTTSStop").onclick = () => {
      cancelled = true;
      show("Stop अनुरोध भेज दिया गया है। मौजूदा हिस्सा पूरा होने पर रुकेगा।");
    };

    $("proTTSDownload").onclick = () => {
      if (!resultBlob || !resultURL) return;
      const a = document.createElement("a");
      a.href = resultURL;
      a.download = "MY-CLOUD-AI-Professional-Voice.wav";
      document.body.appendChild(a);
      a.click();
      a.remove();
      show("WAV Download शुरू हुआ।");
    };

    $("proTTSSave").onclick = async () => {
      if (!resultBlob) return show("पहले Voice Generate करें।");

      try {
        if (!window.MYCloudFiles?.save) {
          throw new Error("Cloud Helper नहीं मिला। Login करके Refresh करें।");
        }

        await window.MYCloudFiles.save(resultBlob, {
          filename: "MY-CLOUD-AI-Professional-Voice.wav",
          category: "Voice"
        });

        show("Voice सफलतापूर्वक My All Files में Save हुई।");
      } catch (error) {
        show(error.message || "Cloud Save असफल हुआ।");
      }
    };
  }

  /* Detect Hindi Devanagari and English Latin words.
     Spaces and punctuation remain attached to their text. */
  function detectLanguageParts(text, mode) {
    if (mode === "hi" || mode === "en") {
      return [{ language: mode, text }];
    }

    const tokens = text.match(
      /[\u0900-\u097F]+|[A-Za-z]+(?:['’][A-Za-z]+)*|\d+(?:[.,]\d+)*|[^\s]+|\s+/gu
    ) || [];

    const parts = [];
    let previous = "hi";

    for (const token of tokens) {
      let language = previous;

      if (/[\u0900-\u097F]/u.test(token)) {
        language = "hi";
      } else if (/[A-Za-z]/u.test(token)) {
        language = "en";
      }

      previous = language;

      const last = parts[parts.length - 1];

      if (last && last.language === language) {
        last.text += token;
      } else {
        parts.push({ language, text: token });
      }
    }

    return parts.filter(p => p.text.trim());
  }

  /* Split without throwing away words or punctuation. */
  function makeChunks(text, maxLength = 280) {
    const words = text.match(/\S+\s*/gu) || [];
    const chunks = [];
    let current = "";

    for (const word of words) {
      if (current && current.length + word.length > maxLength) {
        chunks.push(current.trim());
        current = "";
      }

      if (word.length > maxLength) {
        if (current) chunks.push(current.trim());
        current = "";

        for (let i = 0; i < word.length; i += maxLength) {
          chunks.push(word.slice(i, i + maxLength));
        }
      } else {
        current += word;
      }
    }

    if (current.trim()) chunks.push(current.trim());
    return chunks;
  }

  async function getModel(language) {
    if (models[language]) return models[language];

    show(
      (language === "hi" ? "Hindi" : "English") +
      " Voice Model लोड हो रहा है..."
    );

    const library = await import(
      "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"
    );

    library.env.allowLocalModels = false;
    library.env.useBrowserCache = true;
    library.env.backends.onnx.wasm.numThreads = 1;

    models[language] = await library.pipeline(
      "text-to-speech",
      MODEL[language],
      {
        quantized: true,
        progress_callback: info => {
          if (info?.status === "progress" &&
              Number.isFinite(info.progress)) {
            show(
              (language === "hi" ? "Hindi" : "English") +
              " Model Download: " + Math.round(info.progress) + "%"
            );
          }
        }
      }
    );

    return models[language];
  }

  /* Resample all generated segments to one WAV sample rate. */
  function resample(input, fromRate, toRate) {
    if (fromRate === toRate) return input;

    const length = Math.max(
      1,
      Math.round(input.length * toRate / fromRate)
    );

    const output = new Float32Array(length);
    const ratio = fromRate / toRate;

    for (let i = 0; i < length; i++) {
      const position = i * ratio;
      const left = Math.floor(position);
      const right = Math.min(left + 1, input.length - 1);
      const fraction = position - left;

      output[i] =
        input[left] * (1 - fraction) +
        input[right] * fraction;
    }

    return output;
  }

  function createWav(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    function writeString(offset, value) {
      for (let i = 0; i < value.length; i++) {
        view.setUint8(offset + i, value.charCodeAt(i));
      }
    }

    writeString(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, samples.length * 2, true);

    let offset = 44;

    for (let i = 0; i < samples.length; i++) {
      const sample = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(
        offset,
        sample < 0 ? sample * 32768 : sample * 32767,
        true
      );
      offset += 2;
    }

    return new Blob([buffer], { type: "audio/wav" });
  }

  async function generate() {
    if (busy) return;

    const source = $("speechText")?.value.trim();

    if (!source) return show("पहले Script लिखें।");

    if (source.length > 1500) {
      return show("अभी अधिकतम 1,500 अक्षरों की Script रखें।");
    }

    const lines = source.split(/\r?\n/).filter(x => x.trim());

    if (lines.length > 10) {
      return show("अभी एक बार में अधिकतम 10 भरी हुई लाइनें रखें।");
    }

    busy = true;
    cancelled = false;
    resultBlob = null;

    $("proTTSGenerate").disabled = true;
    $("proTTSStop").disabled = false;
    $("proTTSActions").hidden = true;
    $("proTTSPlayer").hidden = true;
    setProgress(0);

    try {
      const mode = $("proTTSMode").value;
      const sections = detectLanguageParts(source, mode);
      const tasks = [];

      for (const section of sections) {
        for (const chunk of makeChunks(section.text)) {
          tasks.push({
            language: section.language,
            text: chunk
          });
        }
      }

      if (!tasks.length) throw new Error("Script पढ़ी नहीं जा सकी।");

      const generated = [];
      let outputRate = 0;

      for (let i = 0; i < tasks.length; i++) {
        if (cancelled) throw new Error("Generation रोक दी गई।");

        const task = tasks[i];

        show(
          "Generating " + (i + 1) + " / " + tasks.length +
          " — " + (task.language === "hi" ? "Hindi" : "English")
        );

        const tts = await getModel(task.language);

        if (cancelled) throw new Error("Generation रोक दी गई।");

        const result = await tts(task.text);

        if (!result?.audio?.length) {
          throw new Error("Voice Model ने खाली Audio दिया।");
        }

        const rate = result.sampling_rate || 16000;

        if (!outputRate) outputRate = rate;

        generated.push(
          resample(result.audio, rate, outputRate)
        );

        /* Small pause between language sections. */
        const silence = new Float32Array(
          Math.round(outputRate * 0.10)
        );
        generated.push(silence);

        setProgress(((i + 1) / tasks.length) * 100);
        await pauseUI();
      }

      if (cancelled) throw new Error("Generation रोक दी गई।");

      const totalLength = generated.reduce(
        (sum, part) => sum + part.length, 0
      );

      const combined = new Float32Array(totalLength);
      let offset = 0;

      for (const part of generated) {
        combined.set(part, offset);
        offset += part.length;
      }

      resultBlob = createWav(combined, outputRate);

      if (resultURL) URL.revokeObjectURL(resultURL);
      resultURL = URL.createObjectURL(resultBlob);

      $("proTTSPlayer").src = resultURL;
      $("proTTSPlayer").hidden = false;
      $("proTTSActions").hidden = false;

      setProgress(100);
      show("Voice तैयार है! Play करें और WAV Download करें।");

    } catch (error) {
      console.error("MY CLOUD AI TTS:", error);
      show("समस्या: " + (error.message || "Voice Generate नहीं हुई।"));
    } finally {
      busy = false;
      $("proTTSGenerate").disabled = false;
      $("proTTSStop").disabled = true;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addPanel, { once: true });
  } else {
    addPanel();
  }
})();
           
