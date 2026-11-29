/* MY CLOUD AI — Responsive Local TTS
   Hindi + English mixed-script WAV generation.
   Runs on-device; no paid API.
*/
(() => {
  "use strict";
  if (window.__MYCLOUD_LOCAL_TTS__) return;
  window.__MYCLOUD_LOCAL_TTS__ = true;

  const $ = id => document.getElementById(id);
  const pipelines = Object.create(null);
  let outputBlob = null, outputUrl = null;
  let busy = false, cancelRequested = false;

  const style = document.createElement("style");
  style.textContent = `
    #localTTSPanel .tts-row{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}
    #localTTSPanel .tts-row button{flex:1 1 145px}
    #localTTSPanel .tts-info{padding:11px;border:1px solid var(--line,#dce5f2);border-radius:10px;background:var(--bg,#f3f6fc);color:var(--muted,#64748b);margin-top:10px}
    #localTTSPanel audio{width:100%;margin-top:12px}
    #localTTSPanel select{width:100%;padding:11px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)}
    #localTTSPanel .tts-progress{height:8px;border-radius:99px;background:var(--line,#dce5f2);overflow:hidden;margin-top:10px}
    #localTTSPanel .tts-progress>span{display:block;height:100%;width:0;background:var(--accent,#2563eb);transition:width .15s}
  `;
  document.head.appendChild(style);

  function status(msg) {
    const el = $("localTTSStatus");
    if (el) el.textContent = msg;
  }

  function yieldUI() {
    return new Promise(resolve => setTimeout(resolve, 40));
  }

  function progress(value) {
    const el = $("localTTSProgress");
    if (el) el.style.width = Math.max(0, Math.min(100, value)) + "%";
  }

  function addPanel() {
    if (!$("speechText") || $("localTTSPanel")) return;

    const panel = document.createElement("section");
    panel.id = "localTTSPanel";
    panel.className = "panel";
    panel.innerHTML = `
      <h2>🎙️ AI Voice Generator — WAV Download</h2>
      <p>Hindi, English और mixed Hindi-English script से WAV बनाएँ।</p>

      <label for="localTTSLanguage">भाषा मोड</label>
      <select id="localTTSLanguage">
        <option value="auto">Auto — Hindi + English mix</option>
        <option value="hi">केवल हिंदी</option>
        <option value="en">English only</option>
      </select>

      <div class="tts-info">
        फोन को हल्का रखने के लिए एक बार में अधिकतम 10 भरी हुई लाइनें और 1,500 अक्षर रखें।
        पहली बार मॉडल डाउनलोड होगा; अगली बार browser cache से तेज़ हो सकता है।
      </div>

      <div class="tts-row">
        <button class="primary" id="localTTSGenerate">🎙️ Generate Voice</button>
        <button id="localTTSCancel" disabled>⏹ Stop</button>
      </div>

      <div class="status" id="localTTSStatus">ऊपर Script लिखें और Generate Voice दबाएँ।</div>
      <div class="tts-progress"><span id="localTTSProgress"></span></div>

      <audio id="localTTSPlayer" controls hidden></audio>

      <div class="tts-row" id="localTTSActions" hidden>
        <button class="primary" id="localTTSDownload">⬇️ Download WAV</button>
        <button id="localTTSCloud">☁ Save to My All Files</button>
      </div>

      <div class="tts-info">
        <b>आवाज़ के बारे में:</b> अभी इस्तेमाल होने वाले MMS Hindi/English मॉडल में
        असली Male/Female/Kids voice चुनने का विकल्प नहीं है।
        पुराने Voice Style/Pitch controls डिवाइस की Speak सुविधा पर लागू होते हैं,
        इस WAV मॉडल पर नहीं। MMS मॉडल की Non-commercial लाइसेंस शर्तें लागू हो सकती हैं।
      </div>
    `;

    const first = $("speechText").closest("section.panel");
    if (first) first.parentNode.insertBefore(panel, first.nextSibling);
    else document.querySelector("main")?.prepend(panel);

    $("localTTSGenerate").onclick = generate;

    $("localTTSCancel").onclick = () => {
      cancelRequested = true;
      status("रोकने का अनुरोध भेजा गया है…");
    };

    $("localTTSDownload").onclick = () => {
      if (!outputBlob || !outputUrl) return;
      const a = document.createElement("a");
      a.href = outputUrl;
      a.download = "MY-CLOUD-AI-Voice.wav";
      a.click();
      status("WAV डाउनलोड शुरू हुआ।");
    };

    $("localTTSCloud").onclick = async () => {
      if (!outputBlob) return status("पहले आवाज़ बनाएँ।");
      try {
        if (!window.MYCloudFiles?.save) {
          throw new Error("Cloud helper नहीं मिला। Login जाँचें।");
        }
        await window.MYCloudFiles.save(outputBlob, {
          filename: "MY-CLOUD-AI-Voice.wav",
          category: "Voice"
        });
        status("ऑडियो My All Files में सेव हो गया।");
      } catch (e) {
        status(e.message || "Cloud Save नहीं हुआ।");
      }
    };
  }

  function detectSegments(text, mode) {
    if (mode !== "auto") return [{ language: mode, text }];

    const tokens = text.match(/[\u0900-\u097F]+|[A-Za-z]+(?:['’][A-Za-z]+)*|\d+|[^\s]+|\s+/gu) || [];
    const out = [];
    let previous = "hi";

    for (const token of tokens) {
      let language = previous;
      if (/[\u0900-\u097F]/u.test(token)) language = "hi";
      else if (/[A-Za-z]/u.test(token)) language = "en";

      previous = language;
      const last = out[out.length - 1];

      if (last && last.language === language) last.text += token;
      else out.push({ language, text: token });
    }

    return out.filter(item => item.text.trim());
  }

  function splitText(text, limit = 150) {
    const words = text.match(/\S+\s*/gu) || [text];
    const chunks = [];
    let current = "";

    for (const word of words) {
      if (current && current.length + word.length > limit) {
        chunks.push(current.trim());
        current = "";
      }

      if (word.length > limit) {
        for (let i = 0; i < word.length; i += limit) {
          if (current) chunks.push(current.trim());
          current = "";
          chunks.push(word.slice(i, i + limit));
        }
      } else {
        current += word;
      }
    }

    if (current.trim()) chunks.push(current.trim());
    return chunks;
  }

  async function loadModel(language) {
    if (pipelines[language]) return pipelines[language];

    status((language === "hi" ? "Hindi" : "English") + " voice model लोड हो रहा है…");

    const { pipeline, env } = await import(
      "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"
    );

    env.allowLocalModels = false;
    env.useBrowserCache = true;
    env.backends.onnx.wasm.numThreads = 1;

    const model = language === "hi"
      ? "Xenova/mms-tts-hin"
      : "Xenova/mms-tts-eng";

    pipelines[language] = await pipeline("text-to-speech", model, {
      quantized: true,
      progress_callback: p => {
        if (p?.status === "progress" && Number.isFinite(p.progress)) {
          status(
            (language === "hi" ? "Hindi" : "English") +
            " मॉडल डाउनलोड: " + Math.round(p.progress) + "%"
          );
        } else if (p?.status) {
          status("मॉडल: " + p.status);
        }
      }
    });

    return pipelines[language];
  }

  function makeWav(samples, sampleRate) {
    if (!samples || !samples.length) {
      throw new Error("ऑडियो खाली मिला।");
    }

    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    const write = (offset, text) => {
      for (let i = 0; i < text.length; i++) {
        view.setUint8(offset + i, text.charCodeAt(i));
      }
    };

    write(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    write(8, "WAVE");
    write(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    write(36, "data");
    view.setUint32(40, samples.length * 2, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const x = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, x < 0 ? x * 32768 : x * 32767, true);
      offset += 2;
    }

    return new Blob([buffer], { type: "audio/wav" });
  }

  async function generate() {
    if (busy) return;

    const text = $("speechText")?.value.trim();
    if (!text) return status("पहले Script लिखें।");

    if (text.length > 1500) {
      return status("फोन को फ्रीज़ होने से बचाने के लिए स्क्रिप्ट 1,500 अक्षर तक रखें।");
    }

    const lineCount = text.split(/\r?\n/).filter(line => line.trim()).length;
    if (lineCount > 10) {
      return status("एक बार में अधिकतम 10 भरी हुई लाइनें रखें।");
    }

    busy = true;
    cancelRequested = false;
    $("localTTSGenerate").disabled = true;
    $("localTTSCancel").disabled = false;
    $("localTTSActions").hidden = true;
    progress(0);

    try {
      const mode = $("localTTSLanguage").value;
      const segments = detectSegments(text, mode);
      const tasks = [];

      for (const segment of segments) {
        for (const chunk of splitText(segment.text)) {
          tasks.push({ language: segment.language, text: chunk });
        }
      }

      const audioParts = [];
      let sampleRate = 16000;

      for (let i = 0; i < tasks.length; i++) {
        if (cancelRequested) throw new Error("आपने जनरेशन रोक दिया।");

        const task = tasks[i];

        status(
          "आवाज़ बन रही है: " + (i + 1) + "/" + tasks.length +
          " (" + (task.language === "hi" ? "हिंदी" : "English") + ")"
        );

        const synth = await loadModel(task.language);

        if (cancelRequested) throw new Error("आपने जनरेशन रोक दिया।");

        const result = await synth(task.text);

        if (!result?.audio?.length) {
          throw new Error("इस हिस्से की आवाज़ नहीं बन पाई।");
        }

        sampleRate = result.sampling_rate || sampleRate;
        audioParts.push(result.audio);

        if (i < tasks.length - 1) {
          audioParts.push(new Float32Array(Math.round(sampleRate * 0.12)));
        }

        progress(((i + 1) / tasks.length) * 100);
        await yieldUI();
      }

      if (cancelRequested) throw new Error("आपने जनरेशन रोक दिया।");

      const total = audioParts.reduce((sum, part) => sum + part.length, 0);
      const combined = new Float32Array(total);
      let offset = 0;

      for (const part of audioParts) {
        combined.set(part, offset);
        offset += part.length;
      }

      outputBlob = makeWav(combined, sampleRate);

      if (outputUrl) URL.revokeObjectURL(outputUrl);
      outputUrl = URL.createObjectURL(outputBlob);

      $("localTTSPlayer").src = outputUrl;
      $("localTTSPlayer").hidden = false;
      $("localTTSActions").hidden = false;

      status("आवाज़ तैयार है! Play करके सुनें और WAV डाउनलोड करें।");

    } catch (e) {
      console.error(e);
      status("समस्या: " + (e.message || "मॉडल लोड नहीं हुआ।"));
    } finally {
      busy = false;
      $("localTTSGenerate").disabled = false;
      $("localTTSCancel").disabled = true;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addPanel, { once: true });
  } else {
    addPanel();
  }
})();
       
