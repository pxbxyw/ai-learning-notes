(function () {
  "use strict";

  const DB_NAME = "zhibu-ai-notes";
  const DB_VERSION = 1;
  let databasePromise = null;

  function requestToPromise(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function transactionDone(transaction) {
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error || new Error("数据库操作已取消"));
    });
  }

  function openDatabase() {
    if (databasePromise) {
      return databasePromise;
    }

    databasePromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("当前浏览器不支持 IndexedDB"));
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;

        if (!db.objectStoreNames.contains("notes")) {
          const notes = db.createObjectStore("notes", { keyPath: "id" });
          notes.createIndex("updatedAt", "updatedAt");
          notes.createIndex("subject", "subject");
        }

        if (!db.objectStoreNames.contains("attachments")) {
          const attachments = db.createObjectStore("attachments", { keyPath: "id" });
          attachments.createIndex("noteId", "noteId");
        }

        if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings", { keyPath: "key" });
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => db.close();
        resolve(db);
      };

      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("数据库被其他页面占用，请关闭后重试"));
    });

    return databasePromise;
  }

  async function getAllNotes() {
    const db = await openDatabase();
    const transaction = db.transaction("notes", "readonly");
    const result = await requestToPromise(transaction.objectStore("notes").getAll());
    await transactionDone(transaction);
    return result;
  }

  async function putNote(note) {
    const db = await openDatabase();
    const transaction = db.transaction("notes", "readwrite");
    transaction.objectStore("notes").put(note);
    await transactionDone(transaction);
    return note;
  }

  async function deleteNote(noteId) {
    const db = await openDatabase();
    const transaction = db.transaction(["notes", "attachments"], "readwrite");
    transaction.objectStore("notes").delete(noteId);

    const attachmentIndex = transaction.objectStore("attachments").index("noteId");
    const cursorRequest = attachmentIndex.openKeyCursor(IDBKeyRange.only(noteId));
    const keys = [];

    await new Promise((resolve, reject) => {
      cursorRequest.onsuccess = () => {
        const cursor = cursorRequest.result;
        if (!cursor) {
          resolve();
          return;
        }
        keys.push(cursor.primaryKey);
        cursor.continue();
      };
      cursorRequest.onerror = () => reject(cursorRequest.error);
    });

    const attachmentStore = transaction.objectStore("attachments");
    keys.forEach((key) => attachmentStore.delete(key));
    await transactionDone(transaction);
  }

  async function getAllAttachments() {
    const db = await openDatabase();
    const transaction = db.transaction("attachments", "readonly");
    const result = await requestToPromise(transaction.objectStore("attachments").getAll());
    await transactionDone(transaction);
    return result;
  }

  async function getAttachmentsByNote(noteId) {
    const db = await openDatabase();
    const transaction = db.transaction("attachments", "readonly");
    const index = transaction.objectStore("attachments").index("noteId");
    const result = await requestToPromise(index.getAll(IDBKeyRange.only(noteId)));
    await transactionDone(transaction);
    return result;
  }

  async function putAttachment(attachment) {
    const db = await openDatabase();
    const transaction = db.transaction("attachments", "readwrite");
    transaction.objectStore("attachments").put(attachment);
    await transactionDone(transaction);
    return attachment;
  }

  async function deleteAttachment(attachmentId) {
    const db = await openDatabase();
    const transaction = db.transaction("attachments", "readwrite");
    transaction.objectStore("attachments").delete(attachmentId);
    await transactionDone(transaction);
  }

  async function getSetting(key, fallback = null) {
    const db = await openDatabase();
    const transaction = db.transaction("settings", "readonly");
    const row = await requestToPromise(transaction.objectStore("settings").get(key));
    await transactionDone(transaction);
    return row ? row.value : fallback;
  }

  async function setSetting(key, value) {
    const db = await openDatabase();
    const transaction = db.transaction("settings", "readwrite");
    transaction.objectStore("settings").put({ key, value });
    await transactionDone(transaction);
    return value;
  }

  async function clearAllNotes() {
    const db = await openDatabase();
    const transaction = db.transaction(["notes", "attachments"], "readwrite");
    transaction.objectStore("notes").clear();
    transaction.objectStore("attachments").clear();
    await transactionDone(transaction);
  }

  window.NotesDB = {
    openDatabase,
    getAllNotes,
    putNote,
    deleteNote,
    getAllAttachments,
    getAttachmentsByNote,
    putAttachment,
    deleteAttachment,
    getSetting,
    setSetting,
    clearAllNotes,
  };
})();
