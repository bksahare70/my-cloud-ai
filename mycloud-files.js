/* MY CLOUD AI - Shared Private Files + Multiple Upload */
(function () {
  "use strict";

  function safeName(name) {
    return String(name || "file")
      .replace(/[^a-zA-Z0-9._-]/g, "_")
      .slice(-100) || "file";
  }

  function getClient() {
    const cloud = window.MY_CLOUD;
    if (!cloud || !cloud.client || !cloud.user) {
      throw new Error("पहले MY CLOUD AI में Login करें।");
    }
    return cloud.client;
  }

  async function save(file, options = {}) {
    if (!(file instanceof Blob)) {
      throw new Error("Valid File या Blob जरूरी है।");
    }

    const sb = getClient();
    const { data, error: authError } = await sb.auth.getUser();

    if (authError || !data.user) {
      throw new Error("Login required. दोबारा Login करें।");
    }

    const filename = Date.now() + "-" +
      safeName(options.category || "File") + "-" +
      safeName(options.filename || file.name || "mycloud-file");

    const path = data.user.id + "/" + filename;

    const { error } = await sb.storage
      .from(window.MY_CLOUD_CONFIG.storageBucket)
      .upload(path, file, {
        upsert: false,
        contentType: file.type || getMime(filename)
      });

    if (error) {
      throw new Error("Upload failed: " + error.message);
    }

    return {
      ok: true,
      name: filename,
      path: path,
      size: file.size,
      message: "Saved to My All Files"
    };
  }

  function getMime(name) {
    const ext = String(name).split(".").pop().toLowerCase();
    const types = {
      mp4: "video/mp4",
      webm: "video/webm",
      mov: "video/quicktime",
      "3gp": "video/3gpp",
      mp3: "audio/mpeg",
      wav: "audio/wav",
      m4a: "audio/mp4",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      webp: "image/webp",
      pdf: "application/pdf",
      txt: "text/plain"
    };
    return types[ext] || "application/octet-stream";
  }

  function download(blob, filename) {
    if (!(blob instanceof Blob)) {
      throw new Error("Valid Blob जरूरी है।");
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = safeName(filename || "download");
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function addMultipleUploader() {
    if (location.pathname.toLowerCase().endsWith("my-files.html")) return;
    if (!document.body || document.getElementById("mycloud-multi-panel")) return;

    const panel = document.createElement("section");
    panel.id = "mycloud-multi-panel";
    panel.style.cssText =
      "max-width:1100px;margin:18px auto;padding:16px;" +
      "border:1px solid #8aa4c8;border-radius:14px;" +
      "background:#eef4ff;color:#17233d;font:14px system-ui;" +
      "box-sizing:border-box;";

    panel.innerHTML = `
      <h3 style="margin:0 0 8px">📁 My All Files — Multiple Upload</h3>
      <p style="margin:5px 0 12px">
        एक साथ कई फोटो, वीडियो, ऑडियो और डॉक्यूमेंट चुनकर Private Cloud में सेव करें।
      </p>
      <input id="mycloud-multi-input" type="file" multiple
        style="display:block;width:100%;margin:10px 0;padding:10px;
        background:white;color:#17233d;border:1px solid #9aabc2;border-radius:8px">
      <div id="mycloud-multi-count" style="margin:8px 0">कोई फाइल नहीं चुनी गई।</div>
      <button id="mycloud-multi-upload" type="button"
        style="padding:11px 16px;border:0;border-radius:9px;
        background:#2563eb;color:white;font-weight:bold">
        ⬆️ सभी चुनी हुई फाइलें Upload करें
      </button>
      <button id="mycloud-multi-clear" type="button"
        style="padding:11px 16px;border:0;border-radius:9px;
        background:#64748b;color:white;margin-left:6px">
        ✖ Clear
      </button>
      <p id="mycloud-multi-status" style="margin:12px 0 0;overflow-wrap:anywhere">
        Upload के लिए फाइल चुनें।
      </p>
      <p style="font-size:12px;line-height:1.5;color:#475569">
        नोट: Free Cloud की फाइल-साइज और कुल Storage सीमाएँ लागू रहेंगी।
        बड़ी वीडियो के लिए केवल यह पैनल सीमा नहीं बढ़ा सकता।
      </p>
    `;

    document.body.appendChild(panel);

    const input = panel.querySelector("#mycloud-multi-input");
    const count = panel.querySelector("#mycloud-multi-count");
    const status = panel.querySelector("#mycloud-multi-status");
    const upload = panel.querySelector("#mycloud-multi-upload");
    const clear = panel.querySelector("#mycloud-multi-clear");

    input.addEventListener("change", () => {
      const files = Array.from(input.files || []);
      count.textContent = files.length
        ? files.length + " फाइलें चुनी गईं।"
        : "कोई फाइल नहीं चुनी गई।";
      status.textContent = "चयन पूरा हुआ। Upload बटन दबाएँ।";
    });

    clear.addEventListener("click", () => {
      if (upload.disabled) return;
      input.value = "";
      count.textContent = "कोई फाइल नहीं चुनी गई।";
      status.textContent = "Selection Clear हो गई।";
    });

    upload.addEventListener("click", async () => {
      if (upload.disabled) return;

      const files = Array.from(input.files || []);
      if (!files.length) {
        status.textContent = "पहले एक या अधिक फाइलें चुनें।";
        return;
      }

      upload.disabled = true;
      clear.disabled = true;
      let success = 0;
      let failed = 0;
      const errors = [];

      try {
        getClient();

        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          status.textContent =
            "Uploading " + (i + 1) + "/" + files.length + ": " + file.name;

          try {
            await save(file, {
              filename: file.name,
              category: "Upload"
            });
            success++;
          } catch (error) {
            failed++;
            errors.push(file.name + ": " + error.message);
          }
        }

        status.textContent =
          "पूरा हुआ ✓ सफल: " + success + " · असफल: " + failed +
          (errors.length ? "\n" + errors.join("\n") : "");

        if (failed === 0) {
          input.value = "";
          count.textContent = "कोई फाइल नहीं चुनी गई।";
        }
      } catch (error) {
        status.textContent = error.message;
      } finally {
        upload.disabled = false;
        clear.disabled = false;
      }
    });
  }

  window.MYCloudFiles = {
    save: save,
    download: download,
    ready: function () {
      return !!(
        window.MY_CLOUD &&
        window.MY_CLOUD.client &&
        window.MY_CLOUD.user
      );
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMultipleUploader);
  } else {
    addMultipleUploader();
  }
})();
  
