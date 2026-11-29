/* MY CLOUD AI - Shared Private File Storage */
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
      throw new Error("Please login to MY CLOUD AI first.");
    }
    return cloud.client;
  }

  async function save(file, options = {}) {
    if (!(file instanceof Blob)) {
      throw new Error("A valid File or Blob is required.");
    }

    const sb = getClient();
    const { data: authData, error: authError } =
      await sb.auth.getUser();

    if (authError || !authData.user) {
      throw new Error("Login required. Please login again.");
    }

    const userId = authData.user.id;
    const originalName = options.filename ||
      file.name || "mycloud-file";
    const category = safeName(options.category || "File");
    const filename = Date.now() + "-" +
      category + "-" + safeName(originalName);

    const path = userId + "/" + filename;

    const { error } = await sb.storage
      .from(window.MY_CLOUD_CONFIG.storageBucket)
      .upload(path, file, {
        upsert: false,
        contentType: file.type || "application/octet-stream"
      });

    if (error) {
      throw new Error("Cloud upload failed: " + error.message);
    }

    return {
      ok: true,
      name: filename,
      path: path,
      size: file.size,
      message: "Saved to My All Files"
    };
  }

  function download(blob, filename) {
    if (!(blob instanceof Blob)) {
      throw new Error("A valid Blob is required.");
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
})();
