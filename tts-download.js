
/* =====================================================
   MY CLOUD AI — VAAKYA SINGLE-VOICE TTS + AUDIO CONVERTER
   Original voice model unchanged.
   WAV / MP3 conversion, preview, download, cloud save.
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
  let convertedBlob = null;
  let convertedUrl = null;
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
        AI मॉडल सर्वर पर चलेगा। फोन में भारी मॉडल डाउनलोड नहीं होगा।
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
          ⬇ Download Original Audio
        </button>
        <button id="vaakyaSave">
          ☁ Save Original to My All Files
        </button>
      </div>

      <div id="vaakyaConverter" class="panel"
        style="margin-top:18px" hidden>

        <h2>🎧 Audio Converter</h2>

        <p>
          ऊपर बनी हुई उसी आवाज़ को WAV या MP3 में बदलें।
          Converter आवाज़ की पिच या स्पीड नहीं बदलेगा।
        </p>

        <label for="vaakyaFormat"><b>Download Format</b></label>

        <select id="vaakyaFormat"
          style="width:100%;padding:12px;margin:8px 0">
          <option value="wav">WAV Audio — बेहतर गुणवत्ता</option>
          <option value="mp3">MP3 Audio — कम File Size</option>
        </select>

        <button class="primary" id="vaakyaConvert">
          🔄 Convert Audio
        </button>

        <div class="status" id="vaakyaConvertStatus"
          aria-live="polite" style="margin-top:10px">
          Format चुनकर Convert Audio दबाएँ।
        </div>

        <audio id="vaakyaConvertedPlayer" controls
          style="width:100%;margin-top:12px" hidden></audio>

        <div class="actions" id="vaakyaConvertedActions"
          style="margin-top:12px" hidden>
          <button class="primary" id="vaakyaConvertedDownload">
            ⬇ Download Converted Audio
          </button>
          <button id="vaakyaConvertedSave">
            ☁ Save Converted Audio
          </button>
        </div>

        <p class="note">
          WAV में PCM Audio बनेगा। MP3 में File Size कम करने के लिए
          compression होगी; आवाज़ की पहचान, pitch और speed नहीं बदली जाएगी।
        </p>
      </div>

      <p class="note">
        यह मॉडल एक ही महिला आवाज़ देता है।
        Male/Female/Kids voice selection इसमें उपलब्ध नहीं है।
        Server उपलब्ध न होने पर Voice Generation नहीं चलेगी।
      </p>
    `;

    const original = source.closest(".panel");

    if (original?.parentNode) {
      original.parentNode.insertBefore(panel, original.nextSibling);
    } else {
      document.querySelector("main")?.prepend(panel);
    }

    $("vaakyaGenerate").addEventListener("click", generate);
    $("vaakyaDownload").addEventListener("click", downloadOriginal);
    $("vaakyaSave").addEventListener("click", saveOriginal);
    $("vaakyaConvert").addEventListener("click", convertAudio);
    $("vaakyaConvertedDownload").addEventListener("click", downloadConverted);
    $("vaakyaConvertedSave").addEventListener("click", saveConverted);
  }

  function status(message) {
    if ($("vaakyaStatus")) $("vaakyaStatus").textContent = message;
  }

  function converterStatus(message) {
    if ($("vaakyaConvertStatus")) {
      $("vaakyaConvertStatus").textContent = message;
    }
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
      return /^https?:\/\//i.test(value) ? value : null;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        const found = findAudioFile(item, depth + 1);
        if (found) return found;
      }
      return null;
    }

    if (typeof value === "object") {
      if (typeof value.url === "string" &&
          /^https?:\/\//i.test(value.url)) {
        return value.url;
      }

      for (const key of ["data", "output", "audio", "value", "path"]) {
        if (value[key]) {
          const found = findAudioFile(value[key], depth + 1);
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
          status("Voice Server शुरू हो रहा है। प्रतीक्षा करें...");
        } else if (info?.status === "error") {
          status("Voice Server में समस्या है।");
        } else if (info?.status === "generating") {
          status("Voice Generate हो रही है...");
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
      throw new Error("Server पर कोई Public API उपलब्ध नहीं है।");
    }

    const suitable = candidates.find(([name, info]) => {
      const params = info?.parameters || [];
      const outputs = info?.returns || [];

      const hasTextInput = params.some(p =>
        p.type === "string" &&
        /text|script|prompt|input/i.test(p.label || "")
      );

      const hasAudioOutput = outputs.some(p =>
        /audio/i.test((p.component || "") + " " + (p.label || ""))
      );

      return hasTextInput && hasAudioOutput;
    });

    if (!suitable) {
      throw new Error("Server का Text-to-Audio API format नहीं मिला।");
    }

    const [endpoint, info] = suitable;
    const params = info.parameters || [];

    if (params.length !== 1) {
      throw new Error(
        "Server API में अतिरिक्त inputs हैं। सही defaults configure करने होंगे।"
      );
    }

    status("Vaakya Voice Model आवाज़ बना रहा है...");

    const result = await client.predict(endpoint, [text]);
    const audioFile = findAudioFile(result?.data);

    if (!audioFile) {
      throw new Error("Server ने Audio File नहीं लौटाई।");
    }

    status("तैयार Audio डाउनलोड हो रही है...");

    const response = await fetch(audioFile);

    if (!response.ok) {
      throw new Error("Audio डाउनलोड नहीं हुई। HTTP " + response.status);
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
      status("एक बार में अधिकतम 5,000 अक्षर रखें।");
      return;
    }

    const lines = text.split(/\r?\n/).filter(x => x.trim());

    if (lines.length > 10) {
      status("अभी अधिकतम 10 भरी हुई लाइनें रखें।");
      return;
    }

    setBusy(true);
    audioBlob = null;
    convertedBlob = null;

    $("vaakyaActions").hidden = true;
    $("vaakyaPlayer").hidden = true;
    $("vaakyaConverter").hidden = true;
    $("vaakyaConvertedActions").hidden = true;
    $("vaakyaConvertedPlayer").hidden = true;

    try {
      audioBlob = await callVoiceServer(text);

      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (convertedUrl) URL.revokeObjectURL(convertedUrl);

      convertedUrl = null;
      convertedBlob = null;

      audioUrl = URL.createObjectURL(audioBlob);

      const player = $("vaakyaPlayer");
      player.src = audioUrl;
      player.hidden = false;

      $("vaakyaActions").hidden = false;
      $("vaakyaConverter").hidden = false;

      status("Voice तैयार है! पहले सुनें, फिर नीचे Convert करें।");
      converterStatus("अब WAV या MP3 चुनकर Convert Audio दबाएँ।");

    } catch (error) {
      console.error("VAAKYA TTS ERROR:", error);

      status(
        "Generation असफल: " +
        (error?.message || "Server अभी उपलब्ध नहीं है।")
      );

    } finally {
      setBusy(false);
    }
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function downloadOriginal() {
    if (!audioBlob) {
      status("पहले Voice Generate करें।");
      return;
    }

    downloadBlob(audioBlob, "MY-CLOUD-AI-Vaakya-Original.wav");
    status("Original Audio Download शुरू हुआ।");
  }

  async function saveBlob(blob, filename) {
    if (!window.MYCloudFiles?.save) {
      throw new Error("Cloud Helper नहीं मिला। Login करके Refresh करें।");
    }

    await window.MYCloudFiles.save(blob, {
      filename,
      category: "Voice"
    });
  }

  async function saveOriginal() {
    if (!audioBlob) return status("पहले Voice Generate करें।");

    try {
      status("Original Audio Cloud में Save हो रही है...");
      await saveBlob(audioBlob, "MY-CLOUD-AI-Vaakya-Original.wav");
      status("Original Audio My All Files में Save हो गई।");
    } catch (error) {
      status("Cloud Save असफल: " + error.message);
    }
  }

  async function decodeAudio(blob) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      throw new Error("इस Browser में Audio Converter उपलब्ध नहीं है।");
    }

    const context = new AudioContextClass();

    try {
      const buffer = await blob.arrayBuffer();
      return await context.decodeAudioData(buffer);
    } finally {
      await context.close();
    }
  }

  function audioBufferToWav(buffer) {
    const channels = Math.min(buffer.numberOfChannels, 2);
    const sampleRate = buffer.sampleRate;
    const frames = buffer.length;
    const bytesPerSample = 2;
    const dataSize = frames * channels * bytesPerSample;

    const output = new ArrayBuffer(44 + dataSize);
    const view = new DataView(output);

    function writeString(offset, value) {
      for (let i = 0; i < value.length; i++) {
        view.setUint8(offset + i, value.charCodeAt(i));
      }
    }

    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * channels * bytesPerSample, true);
    view.setUint16(32, channels * bytesPerSample, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);

    const channelData = [];

    for (let c = 0; c < channels; c++) {
      channelData.push(buffer.getChannelData(c));
    }

    let offset = 44;

    for (let i = 0; i < frames; i++) {
      for (let c = 0; c < channels; c++) {
        let sample = Math.max(-1, Math.min(1, channelData[c][i]));

        const value = sample < 0
          ? sample * 32768
          : sample * 32767;

        view.setInt16(offset, value, true);
        offset += 2;
      }
    }

    return new Blob([output], { type: "audio/wav" });
  }

  function loadLameJs() {
    if (window.lamejs?.Mp3Encoder) return Promise.resolve();

    if (window.__myCloudLameLoading) {
      return window.__myCloudLameLoading;
    }

    window.__myCloudLameLoading = new Promise((resolve, reject) => {
      const script = document.createElement("script");

      script.src =
        "https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js";

      script.onload = () => {
        if (window.lamejs?.Mp3Encoder) {
          resolve();
        } else {
          reject(new Error("MP3 Converter Library उपलब्ध नहीं हुई।"));
        }
      };

      script.onerror = () => reject(
        new Error("MP3 Library लोड नहीं हुई। Internet जाँचें।")
      );

      document.head.appendChild(script);
    });

    return window.__myCloudLameLoading;
  }

  async function audioBufferToMp3(buffer) {
    await loadLameJs();

    const channels = Math.min(buffer.numberOfChannels, 2);
    const sampleRate = buffer.sampleRate;

    if (sampleRate < 8000 || sampleRate > 48000) {
      throw new Error("इस Audio की Sample Rate MP3 Converter में समर्थित नहीं है।");
    }

    const encoder = new window.lamejs.Mp3Encoder(
      channels,
      sampleRate,
      128
    );

    const left = buffer.getChannelData(0);
    const right = channels > 1 ? buffer.getChannelData(1) : null;

    const chunkSize = 1152;
    const mp3Chunks = [];

    function toInt16(floatData, start, end) {
      const result = new Int16Array(end - start);

      for (let i = start; i < end; i++) {
        const sample = Math.max(-1, Math.min(1, floatData[i]));
        result[i - start] = sample < 0
          ? sample * 32768
          : sample * 32767;
      }

      return result;
    }

    for (let i = 0; i < buffer.length; i += chunkSize) {
      const end = Math.min(i + chunkSize, buffer.length);
      const leftChunk = toInt16(left, i, end);

      let encoded;

      if (channels > 1) {
        const rightChunk = toInt16(right, i, end);
        encoded = encoder.encodeBuffer(leftChunk, rightChunk);
      } else {
        encoded = encoder.encodeBuffer(leftChunk);
      }

      if (encoded.length) {
        mp3Chunks.push(new Uint8Array(encoded));
      }
    }

    const finalChunk = encoder.flush();

    if (finalChunk.length) {
      mp3Chunks.push(new Uint8Array(finalChunk));
    }

    return new Blob(mp3Chunks, { type: "audio/mpeg" });
  }

  async function convertAudio() {
    if (!audioBlob || busy) {
      converterStatus("पहले Voice Generate करें।");
      return;
    }

    const button = $("vaakyaConvert");
    const format = $("vaakyaFormat").value;

    button.disabled = true;
    button.textContent = "⏳ Converting...";

    $("vaakyaConvertedActions").hidden = true;
    $("vaakyaConvertedPlayer").hidden = true;

    try {
      converterStatus("Audio तैयार की जा रही है...");

      const decoded = await decodeAudio(audioBlob);

      if (format === "wav") {
        convertedBlob = audioBufferToWav(decoded);
      } else {
        converterStatus("MP3 Converter लोड हो रहा है...");
        convertedBlob = await audioBufferToMp3(decoded);
      }

      if (!convertedBlob?.size) {
        throw new Error("Converted Audio खाली है।");
      }

      if (convertedUrl) URL.revokeObjectURL(convertedUrl);

      convertedUrl = URL.createObjectURL(convertedBlob);

      const player = $("vaakyaConvertedPlayer");
      player.src = convertedUrl;
      player.hidden = false;

      $("vaakyaConvertedActions").hidden = false;

      converterStatus(
        format.toUpperCase() +
        " Conversion पूरा हुआ! नीचे Play करके सुनें।"
      );

    } catch (error) {
      console.error("AUDIO CONVERTER ERROR:", error);
      converterStatus("Conversion असफल: " + error.message);

    } finally {
      button.disabled = false;
      button.textContent = "🔄 Convert Audio";
    }
  }

  function downloadConverted() {
    if (!convertedBlob) {
      converterStatus("पहले Audio Convert करें।");
      return;
    }

    const format = $("vaakyaFormat").value;
    const extension = format === "mp3" ? "mp3" : "wav";

    downloadBlob(
      convertedBlob,
      "MY-CLOUD-AI-Vaakya-Converted." + extension
    );

    converterStatus("Converted Audio Download शुरू हुआ।");
  }

  async function saveConverted() {
    if (!convertedBlob) {
      converterStatus("पहले Audio Convert करें।");
      return;
    }

    const format = $("vaakyaFormat").value;
    const extension = format === "mp3" ? "mp3" : "wav";
    const filename = "MY-CLOUD-AI-Vaakya-Converted." + extension;

    try {
      converterStatus("Converted Audio My All Files में Save हो रही है...");
      await saveBlob(convertedBlob, filename);
      converterStatus("Converted Audio My All Files में Save हो गई।");
    } catch (error) {
      converterStatus("Cloud Save असफल: " + error.message);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addPanel, { once: true });
  } else {
    addPanel();
  }

})();
         
