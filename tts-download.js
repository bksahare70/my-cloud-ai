/* MY CLOUD AI — Local AI Voice Generator
   Generates real WAV audio in the browser.
   No API key or per-request payment.
*/
(() => {
  "use strict";

  if (window.__MYCLOUD_LOCAL_TTS__) return;
  window.__MYCLOUD_LOCAL_TTS__ = true;

  const $ = id => document.getElementById(id);

  const style = document.createElement("style");
  style.textContent = `
    #localTTSPanel .tts-row {
      display:flex;gap:9px;flex-wrap:wrap;margin-top:12px
    }
    #localTTSPanel .tts-row button {flex:1 1 145px}
    #localTTSPanel .tts-info {
      padding:11px;border:1px solid var(--line,#dce5f2);
      border-radius:10px;background:var(--bg,#f3f6fc);
      color:var(--muted,#64748b);margin-top:10px
    }
    #localTTSPanel audio {width:100%;margin-top:12px}
    #localTTSPanel select {
      width:100%;padding:11px;border:1px solid var(--line);
      border-radius:10px;background:var(--bg);color:var(--ink)
    }
  `;
  document.head.appendChild(style);

  let pipelines = {};
  let outputBlob = null;
  let outputUrl = null;
  let busy = false;

  function status(msg) {
    if ($("localTTSStatus")) $("localTTSStatus").textContent = msg;
  }

  function addPanel() {
    if (!$("speechText") || $("localTTSPanel")) return;

    const panel = document.createElement("section");
    panel.id = "localTTSPanel";
    panel.className = "panel";

    panel.innerHTML = `
      <h2>🎙️ AI Voice Generator — WAV Download</h2>
      <p>AI मॉडल से असली ऑडियो बनाएँ और डाउनलोड करें।</p>

      <label for="localTTSLanguage">भाषा चुनें</label>
      <select id="localTTSLanguage">
        <option value="hi">हिंदी</option>
        <option value="en">English</option>
      </select>

      <div class="tts-info">
        पहली बार मॉडल डाउनलोड होगा। Hindi मॉडल लगभग 114 MB है।
        डाउनलोड पूरा होने तक पेज खुला रखें।
      </div>

      <div class="tts-row">
        <button class="primary" id="localTTSGenerate">
          🎙️ Generate Voice
        </button>
        <button id="localTTSStop">⏹ Stop Preview</button>
      </div>

      <div class="status" id="localTTSStatus">
        ऊपर Script लिखें और Generate Voice दबाएँ।
      </div>

      <audio id="localTTSPlayer" controls hidden></audio>

      <div class="tts-row" id="localTTSActions" hidden>
        <button class="primary" id="localTTSDownload">
          ⬇️ Download WAV
        </button>
        <button id="localTTSCloud">
          ☁ Save to My All Files
        </button>
      </div>

      <div class="tts-info">
        <b>महत्वपूर्ण:</b> इस मॉडल की मूल लाइसेंस शर्तें
        Non-commercial हैं। Monetized YouTube या व्यावसायिक
        उपयोग के लिए commercial-use अनुमति वाला मॉडल चाहिए।
        इसमें अलग Male/Female/Kids voice selection उपलब्ध नहीं है।
      </div>
    `;

    const first = $("speechText").closest("section.panel");
    if (first) first.parentNode.insertBefore(panel, first.nextSibling);
    else document.querySelector("main")?.prepend(panel);

    $("localTTSGenerate").onclick = generate;

    $("localTTSStop").onclick = () => {
      $("localTTSPlayer").pause();
      $("localTTSPlayer").currentTime = 0;
      status("Preview रोक दिया गया।");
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

  function splitText(text, limit = 240) {
    const sentences = text.match(/[^.!?।]+[.!?।]*/gu) || [text];
    const chunks = [];
    let current = "";

    for (const sentence of sentences) {
      const s = sentence.trim();
      if (!s) continue;

      if ((current + " " + s).trim().length <= limit) {
        current = (current + " " + s).trim();
      } else {
        if (current) chunks.push(current);

        if (s.length <= limit) {
          current = s;
        } else {
          const words = s.split(/\s+/);
          current = "";
          for (const word of words) {
            if ((current + " " + word).trim().length > limit && current) {
              chunks.push(current);
              current = word;
            } else {
              current = (current + " " + word).trim();
            }
          }
        }
      }
    }

    if (current) chunks.push(current);
    return chunks;
  }

  async function loadModel(language) {
    if (pipelines[language]) return pipelines[language];

    status("AI engine लोड हो रहा है...");

    const { pipeline, env } = await import(
      "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"
    );

    env.allowLocalModels = false;
    env.useBrowserCache = true; 
    env.backends.onnx.wasm.numThreads = 1;

    const model = language === "hi"
      ? "Xenova/mms-tts-hin"
      : "Xenova/mms-tts-eng";

    pipelines[language] = await pipeline(
      "text-to-speech",
      model,
      {
        quantized: true,
        progress_callback: p => {
          if (p?.status === "progress" && Number.isFinite(p.progress)) {
            status("मॉडल डाउनलोड: " + Math.round(p.progress) + "%");
          } else if (p?.status) {
            status("मॉडल: " + p.status);
          }
        }
      }
    );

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
    if (text.length > 6000) {
      return status("एक बार में अधिकतम 6000 अक्षर रखें।");
    }

    busy = true;
    $("localTTSGenerate").disabled = true;
    $("localTTSActions").hidden = true;

    try {
      const language = $("localTTSLanguage").value;
      const synth = await loadModel(language);
      const parts = splitText(text);
      const audioParts = [];
      let sampleRate = 16000;

      for (let i = 0; i < parts.length; i++) {
        status("आवाज़ बनाई जा रही है: " + (i + 1) + "/" + parts.length);

        const result = await synth(parts[i]);

        if (!result?.audio?.length) {
          throw new Error("इस हिस्से की आवाज़ नहीं बन पाई।");
        }

        sampleRate = result.sampling_rate || sampleRate;
        audioParts.push(result.audio);

        if (i < parts.length - 1) {
          audioParts.push(new Float32Array(
            Math.round(sampleRate * 0.18)
          ));
        }
      }

      const total = audioParts.reduce((n, p) => n + p.length, 0);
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
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addPanel, { once: true });
  } else {
    addPanel();
  }
})();
  
