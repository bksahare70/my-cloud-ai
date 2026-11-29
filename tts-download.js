
/* =====================================================
   MY CLOUD AI — VAAKYA SINGLE-VOICE HINDI + ENGLISH
   Server-side TTS | WAV | Download | My All Files
   Phone does NOT download or run the AI model.
   ===================================================== */

(() => {
  "use strict";

  if (window.__MYCLOUD_VAAKYA_TTS__) return;
  window.__MYCLOUD_VAAKYA_TTS__ = true;

  const SPACE = "voxaura-labs/vaakya-open-demo";
  const $ = id => document.getElementById(id);

  let busy = false;
  let audioBlob = null;
  let audioUrl = null;
  let gradioClient = null;

  function addPanel() {
    const source = $("speechText");
    if (!source || $("vaakyaPanel")) return;

    const panel = document.createElement("section");
    panel.id = "vaakyaPanel";
    panel.className = "panel";

    panel.innerHTML = `
      <h2>🎙️ MY CLOUD AI — Smart Hindi + English Voice</h2>

      <p>
        एक ही महिला आवाज़ में Hindi, English और Hinglish.
        भाषा बदलने पर आवाज़ अलग नहीं होगी।
      </p>

      <div class="note">
        फोन पर AI मॉडल डाउनलोड नहीं होगा।
        Voice Generation सर्वर पर होगी।
      </div>

      <div class="actions" style="margin-top:14px">
        <button class="primary" id="vaakyaGenerate">
          🎙️ Generate Voice
        </button>
      </div>

      <div class="status" id="vaakyaStatus" aria-live="polite">
        Script लिखकर Generate Voice दबाएँ।
      </div>

      <audio id="vaakyaPlayer" controls
        style="width:100%;margin-top:12px" hidden></audio>

      <div class="actions" id="vaakyaActions"
        style="margin-top:12px" hidden>
        <button class="primary" id="vaakyaDownload">
          ⬇ Download WAV
        </button>
        <button id="vaakyaSave">
          ☁ Save to My All Files
        </button>
      </div>

      <p class="note">
        यह मॉडल एक ही महिला आवाज़ देता है।
        Male/Female/Kids voice selection इसमें उपलब्ध नहीं है।
        सर्वर बंद या व्यस्त होने पर Generation उपलब्ध नहीं होगी।
      </p>
    `;

    const original = source.closest(".panel");

    if (original?.parentNode) {
      original.parentNode.insertBefore(
        panel,
        original.nextSibling
      );
    } else {
      document.querySelector("main")?.prepend(panel);
    }

    $("vaakyaGenerate").addEventListener("click", generate);
    $("vaakyaDownload").addEventListener("click", downloadAudio);
    $("vaakyaSave").addEventListener("click", saveAudio);
  }

  function status(message) {
    const el = $("vaakyaStatus");
    if (el) el.textContent = message;
  }

  function setBusy(value) {
    busy = value;

    const button = $("vaakyaGenerate");
    if (button) {
      button.disabled = value;
      button.textContent = value
        ? "⏳ Please Wait..."
        : "🎙️ Generate Voice";
    }
  }

  function getText() {
    return $("speechText")?.value?.trim() || "";
  }

  function findAudioFile(value, depth = 0) {
    if (!value || depth > 7) return null;

    if (typeof value === "string") {
      if (/^https?:\/\//i.test(value)) {
        return value;
      }
      return null;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        const found = findAudioFile(item, depth + 1);
        if (found) return found;
      }
      return null;
    }

    if (typeof value === "object") {
      if (
        typeof value.url === "string" &&
        /^https?:\/\//i.test(value.url)
      ) {
        return value.url;
      }

      for (const key of ["data", "output", "audio", "value", "path"]) {
        if (value[key]) {
          const found = findAudioFile(
            value[key],
            depth + 1
          );
          if (found) return found;
        }
      }
    }

    return null;
  }

  async function getClient() {
    if (gradioClient) return gradioClient;

    status("Voice Server से Connect हो रहे हैं...");

    const sdk = await import(
      "https://cdn.jsdelivr.net/npm/@gradio/client@1.15.0/dist/index.min.js"
    );

    if (!sdk.Client) {
      throw new Error("Gradio Client Library लोड नहीं हुई।");
    }

    gradioClient = await sdk.Client.connect(SPACE, {
      status_callback: info => {
        if (info?.status === "pending") {
          status("Voice Server शुरू हो रहा है। कृपया प्रतीक्षा करें...");
        } else if (info?.status === "error") {
          status("Voice Server में समस्या है। बाद में प्रयास करें।");
        } else if (info?.status === "generating") {
          status("Voice Server तैयार हो रहा है...");
        }
      }
    });

    return gradioClient;
  }

  async function callVoiceServer(text) {
    const client = await getClient();

    status("Voice API की जानकारी जाँची जा रही है...");

    const api = await client.view_api();
    const endpoints = api?.named_endpoints || {};

    const candidates = Object.entries(endpoints);

    if (!candidates.length) {
      throw new Error(
        "Server पर कोई Public API उपलब्ध नहीं है।"
      );
    }

    // Only use an endpoint whose inputs can be safely identified.
    const suitable = candidates.find(([name, info]) => {
      const params = info?.parameters || [];
      const outputs = info?.returns || [];

      const hasTextInput = params.some(p =>
        p.type === "string" &&
        /text|script|prompt|input/i.test(p.label || "")
      );

      const hasAudioOutput = outputs.some(p =>
        /audio/i.test(
          (p.component || "") + " " + (p.label || "")
        )
      );

      return hasTextInput && hasAudioOutput;
    });

    if (!suitable) {
      throw new Error(
        "Server API का Text-to-Audio format पहचान नहीं पाया। " +
        "Space API configuration जाँचनी होगी।"
      );
    }

    const [endpoint, info] = suitable;
    const params = info.parameters || [];

    // Do not guess values for extra model controls.
    if (params.length !== 1) {
      throw new Error(
        "Server API में अतिरिक्त inputs हैं। " +
        "उनके सही defaults configure होने तक Generation रोकी गई।"
      );
    }

    status("Hindi + English Voice Generate हो रही है...");

    const result = await client.predict(endpoint, [text]);

    const audioFile = findAudioFile(result?.data);

    if (!audioFile) {
      throw new Error(
        "Server ने Audio File नहीं लौटाई।"
      );
    }

    status("तैयार Audio डाउनलोड हो रही है...");

    const response = await fetch(audioFile);

    if (!response.ok) {
      throw new Error(
        "Audio डाउनलोड नहीं हुई। Server ने HTTP " +
        response.status + " लौटाया।"
      );
    }

    const blob = await response.blob();

    if (!blob.size) {
      throw new Error("Server से खाली Audio मिली।");
    }

    return new Blob([blob], {
      type: blob.type || "audio/wav"
    });
  }

  async function generate() {
    if (busy) return;

    const text = getText();

    if (!text) {
      status("पहले ऊपर Script लिखें।");
      return;
    }

    if (text.length > 5000) {
      status("अभी एक बार में अधिकतम 5,000 अक्षर रखें।");
      return;
    }

    const lines = text.split(/\r?\n/).filter(x => x.trim());

    if (lines.length > 10) {
      status("अभी अधिकतम 10 भरी हुई लाइनें रखें।");
      return;
    }

    setBusy(true);
    audioBlob = null;

    $("vaakyaActions").hidden = true;
    $("vaakyaPlayer").hidden = true;

    try {
      const generated = await callVoiceServer(text);

      audioBlob = generated;

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }

      audioUrl = URL.createObjectURL(audioBlob);

      const player = $("vaakyaPlayer");
      player.src = audioUrl;
      player.hidden = false;

      $("vaakyaActions").hidden = false;

      status(
        "Voice तैयार है! Play करके सुनें या WAV Download करें।"
      );

    } catch (error) {
      console.error("VAAKYA TTS ERROR:", error);

      const message = error?.message || "Unknown error";

      if (/runtime|sleep|connect|fetch|503|502/i.test(message)) {
        status(
          "Voice Server अभी उपलब्ध नहीं है या शुरू हो रहा है। " +
          "कुछ देर बाद फिर प्रयास करें।"
        );
      } else {
        status("Generation असफल: " + message);
      }

    } finally {
      setBusy(false);
    }
  }

  function downloadAudio() {
    if (!audioBlob || !audioUrl) {
      status("पहले Voice Generate करें।");
      return;
    }

    const link = document.createElement("a");
    link.href = audioUrl;
    link.download = "MY-CLOUD-AI-Vaakya-Voice.wav";

    document.body.appendChild(link);
    link.click();
    link.remove();

    status("WAV Download शुरू हुआ।");
  }

  async function saveAudio() {
    if (!audioBlob) {
      status("पहले Voice Generate करें।");
      return;
    }

    try {
      if (!window.MYCloudFiles?.save) {
        throw new Error(
          "Cloud Helper उपलब्ध नहीं है। Login करके Refresh करें।"
        );
      }

      status("My All Files में Save हो रहा है...");

      await window.MYCloudFiles.save(audioBlob, {
        filename: "MY-CLOUD-AI-Vaakya-Voice.wav",
        category: "Voice"
      });

      status("Voice My All Files में Save हो गई।");

    } catch (error) {
      status(
        "Cloud Save असफल: " +
        (error.message || "कृपया दोबारा प्रयास करें।")
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      addPanel,
      { once: true }
    );
  } else {
    addPanel();
  }

})();
     
