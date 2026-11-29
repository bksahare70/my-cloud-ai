/* MY CLOUD AI - TTS Record & Download */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);

  function addButton() {
    const speak = $("speakBtn");
    if (!speak || $("ttsDownloadBtn")) return;

    const btn = document.createElement("button");
    btn.id = "ttsDownloadBtn";
    btn.className = "primary";
    btn.textContent = "🎙️ Speak & Download Audio";
    speak.parentNode.insertBefore(btn, speak.nextSibling);

    const note = document.createElement("p");
    note.className = "note";
    note.textContent = "Download के लिए फोन का Speaker चालू रखें और Microphone अनुमति दें।";
    speak.parentNode.parentNode.appendChild(note);

    btn.onclick = async () => {
      const text = $("speechText")?.value.trim();
      const status = $("speechStatus");
      const show = msg => { if (status) status.textContent = msg; };

      if (!text) return show("पहले Script लिखें।");
      if (!window.speechSynthesis || !window.MediaRecorder ||
          !navigator.mediaDevices?.getUserMedia) {
        return show("इस Browser में TTS Recording उपलब्ध नहीं है।");
      }

      btn.disabled = true;
      let stream;

      try {
        show("Microphone अनुमति दें...");
        stream = await navigator.mediaDevices.getUserMedia({audio:true});

        const types = ["audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"];
        const mime = types.find(t => MediaRecorder.isTypeSupported(t));
        const recorder = mime ? new MediaRecorder(stream,{mimeType:mime}) : new MediaRecorder(stream);
        const chunks = [];

        recorder.ondataavailable = e => {
          if (e.data?.size) chunks.push(e.data);
        };

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = $("langSelect").value;
        utterance.rate = Number($("rate").value);
        utterance.pitch = Number($("pitch").value);

        const voices = speechSynthesis.getVoices();
        const selected = $("voiceSelect").value;
        if (selected !== "" && voices[Number(selected)]) {
          utterance.voice = voices[Number(selected)];
        }

        utterance.onstart = () => show("आवाज़ रिकॉर्ड हो रही है। Speaker चालू रखें।");
        utterance.onerror = () => {
          if (recorder.state !== "inactive") recorder.stop();
          show("Voice चलाने में समस्या आई।");
        };
        utterance.onend = () => {
          if (recorder.state !== "inactive") recorder.stop();
        };

        recorder.onstop = () => {
          const type = recorder.mimeType || "audio/webm";
          const ext = type.includes("ogg") ? "ogg" : "webm";
          const blob = new Blob(chunks,{type});
          stream.getTracks().forEach(t => t.stop());
          btn.disabled = false;

          if (!blob.size) return show("रिकॉर्डिंग खाली मिली। दोबारा प्रयास करें।");

          const filename = "MY-CLOUD-AI-TTS-" + Date.now() + "." + ext;
          const url = URL.createObjectURL(blob);
          const old = $("ttsDownloadResult");
          if (old) old.remove();

          const result = document.createElement("div");
          result.id = "ttsDownloadResult";

          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.textContent = "⬇ Download Audio (" + ext.toUpperCase() + ")";
          result.appendChild(link);

          const save = document.createElement("button");
          save.textContent = "☁ Save to My All Files";
          save.style.margin = "10px";
          save.onclick = async () => {
            try {
              await window.MYCloudFiles.save(blob,{
                filename,
                category:"Voice"
              });
              show("Audio My All Files में सेव हो गया।");
            } catch(e) {
              show(e.message || "Cloud Save नहीं हुआ। Login जाँचें।");
            }
          };
          result.appendChild(save);
          btn.parentNode.parentNode.appendChild(result);
          show("रिकॉर्डिंग तैयार है। Download कर सकते हैं।");
          setTimeout(() => URL.revokeObjectURL(url),600000);
        };

        recorder.start();
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);

      } catch(e) {
        stream?.getTracks().forEach(t => t.stop());
        btn.disabled = false;
        show("Microphone अनुमति दें या Chrome में प्रयास करें।");
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",addButton);
  } else {
    addButton();
  }
})();
