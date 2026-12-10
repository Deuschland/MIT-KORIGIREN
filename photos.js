'use strict';

import { config, clone } from './config.js';

const PHOTO_DB_NAME = 'tarif20-photo-storage';
const PHOTO_DB_VERSION = 1;
const PHOTO_STORE = 'photos';

const photoObjectUrls = new Map();
let photoDbPromise = null;

export function openPhotoDB() {
  if (photoDbPromise) return photoDbPromise;

  photoDbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB is not supported.'));
      return;
    }

    const request = indexedDB.open(
      PHOTO_DB_NAME,
      PHOTO_DB_VERSION
    );

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(PHOTO_STORE)) {
        db.createObjectStore(PHOTO_STORE, {
          keyPath: 'id'
        });
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => {
      reject(request.error || new Error('Could not open photo database.'));
    };
  });

  return photoDbPromise;
}

export async function photoDBRequest(mode, operation) {
  const db = await openPhotoDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, mode);
    const store = tx.objectStore(PHOTO_STORE);

    let request;
    let result;

    try {
      request = operation(store);
    } catch (error) {
      reject(error);
      return;
    }

    if (request) {
      request.onsuccess = () => {
        result = request.result;
      };

      request.onerror = () => {
        reject(request.error || tx.error);
      };
    }

    tx.oncomplete = () => resolve(result);

    tx.onerror = () => {
      reject(tx.error || new Error('Photo transaction failed.'));
    };

    tx.onabort = () => {
      reject(tx.error || new Error('Photo transaction aborted.'));
    };
  });
}

function makePhotoId() {
  return window.crypto?.randomUUID?.() ||
    ('photo-' + Date.now() + '-' +
      Math.random().toString(36).slice(2));
}

export function dataUrlToBlob(dataUrl) {
  const comma = dataUrl.indexOf(',');

  if (comma < 0) {
    throw new Error('Invalid image data URL.');
  }

  const header = dataUrl.slice(0, comma);
  const mime = header.match(/^data:([^;]+)/)?.[1] || 'image/jpeg';

  const binary = atob(dataUrl.slice(comma + 1));
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return new Blob([bytes], { type: mime });
}

export function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);

    reader.onerror = () => {
      reject(reader.error || new Error('Could not read photo.'));
    };

    reader.readAsDataURL(blob);
  });
}

export async function storePhotoDataURL(dataUrl) {
  const id = makePhotoId();
  const blob = dataUrlToBlob(dataUrl);

  await photoDBRequest('readwrite', store =>
    store.put({
      id,
      blob,
      type: blob.type
    })
  );

  const oldUrl = photoObjectUrls.get(id);

  if (oldUrl) URL.revokeObjectURL(oldUrl);

  photoObjectUrls.set(id, URL.createObjectURL(blob));

  return 'idb:' + id;
}

export function photoIdFromSrc(src) {
  return typeof src === 'string' && src.startsWith('idb:')
    ? src.slice(4)
    : null;
}

export function photoDisplaySrc(src) {
  const id = photoIdFromSrc(src);

  if (!id) return src || '';

  return photoObjectUrls.get(id) || '';
}

export async function loadPhotoObjectUrl(src) {
  const id = photoIdFromSrc(src);

  if (!id) return src;

  if (photoObjectUrls.has(id)) {
    return photoObjectUrls.get(id);
  }

  const record = await photoDBRequest(
    'readonly',
    store => store.get(id)
  );

  if (!record?.blob) {
    throw new Error('Photo not found in IndexedDB: ' + id);
  }

  const url = URL.createObjectURL(record.blob);
  photoObjectUrls.set(id, url);

  return url;
}

export function forEachConfigPhoto(targetConfig, callback) {
  function visit(node) {
    if (!node || typeof node !== 'object') return;

    if (Array.isArray(node.images)) {
      node.images.forEach(callback);
    }

    const children = Array.isArray(node.children)
      ? node.children
      : Array.isArray(node.subOptions)
        ? node.subOptions
        : [];

    children.forEach(visit);
  }

  Object.values(targetConfig.categories || {}).forEach(visit);
}

export async function migrateConfigPhotos(targetConfig) {
  const legacyImages = [];

  forEachConfigPhoto(targetConfig, image => {
    if (
      typeof image.src === 'string' &&
      image.src.startsWith('data:image/')
    ) {
      legacyImages.push(image);
    }
  });

  // Міграція послідовно, щоб не тримати всі великі Base64-фото в пам'яті.
  for (const image of legacyImages) {
    image.src = await storePhotoDataURL(image.src);
  }

  const tasks = [];

  forEachConfigPhoto(targetConfig, image => {
    if (image.src) {
      tasks.push(loadPhotoObjectUrl(image.src));
    }
  });

  await Promise.all(tasks);
}

export async function makeExportConfig() {
  const exported = clone(config);
  const tasks = [];

  forEachConfigPhoto(exported, image => {
    const id = photoIdFromSrc(image.src);

    if (!id) return;

    tasks.push((async () => {
      const record = await photoDBRequest(
        'readonly',
        store => store.get(id)
      );

      if (!record?.blob) {
        throw new Error('Не знайдено фото для експорту.');
      }

      image.src = await blobToDataURL(record.blob);
    })());
  });

  await Promise.all(tasks);

  return exported;
}

export async function deleteUnreferencedPhotos() {
  const used = new Set();

  forEachConfigPhoto(config, image => {
    const id = photoIdFromSrc(image.src);
    if (id) used.add(id);
  });

  const allKeys = await photoDBRequest(
    'readonly',
    store => store.getAllKeys()
  );

  for (const key of allKeys || []) {
    const id = String(key);

    if (!used.has(id)) {
      await photoDBRequest(
        'readwrite',
        store => store.delete(key)
      );

      const url = photoObjectUrls.get(id);

      if (url) URL.revokeObjectURL(url);

      photoObjectUrls.delete(id);
    }
  }
}

export function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);

    reader.readAsDataURL(file);
  });
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

/*
 * Cropper:
 * - поворот на 90 градусів;
 * - переміщення рамки;
 * - зміна розміру рамки за кути;
 * - пропорції 1:1, 4:3, 16:9, 3:4;
 * - ширина відображення фото в таблиці.
 */
export async function openImageCropper(src, initialWidth = 100) {
  const img = await loadImage(src);

  return new Promise(resolve => {
    let rotation = 0;
    let crop = {
      x: 0.05,
      y: 0.05,
      w: 0.9,
      h: 0.9
    };

    let widthPercent = initialWidth;
    let drag = null;
    let rotCanvas = null;

    const el = (tag, attrs = {}, text) => {
      const node = document.createElement(tag);

      Object.entries(attrs).forEach(([key, value]) => {
        if (key === 'class') node.className = value;
        else node.setAttribute(key, value);
      });

      if (text !== undefined) node.textContent = text;

      return node;
    };

    const back = el('div', {
      class: 'photo-modal-backdrop'
    });

    const modal = el('div', {
      class: 'photo-modal'
    });

    modal.append(
      el('h3', {}, 'Редагування фото'),
      el(
        'p',
        { class: 'muted' },
        'Перетягніть рамку або її кути. Після повороту можна налаштувати обрізання.'
      )
    );

    const stage = el('div', {
      class: 'crop-stage'
    });

    const wrap = el('div', {
      class: 'crop-wrapper'
    });

    const canvas = el('canvas');
    const ctx = canvas.getContext('2d');

    wrap.append(canvas);

    const box = el('div', {
      class: 'crop-box'
    });

    ['nw', 'ne', 'sw', 'se'].forEach(key => {
      const handle = el('span', {
        class: 'crop-handle ' + key
      });

      handle.dataset.handle = key;
      box.append(handle);
    });

    wrap.append(box);
    stage.append(wrap);
    modal.append(stage);

    const tools = el('div', {
      class: 'photo-modal-tools'
    });

    const left = el('button', {
      type: 'button'
    }, '↺ Вліво 90°');

    const right = el('button', {
      type: 'button'
    }, '↻ Вправо 90°');

    const reset = el('button', {
      type: 'button'
    }, 'Скинути рамку');

    const ratio = el('select');

    [
      ['Вільне співвідношення', 'free'],
      ['1:1', '1:1'],
      ['4:3', '4:3'],
      ['16:9', '16:9'],
      ['3:4', '3:4']
    ].forEach(([label, value]) => {
      ratio.append(el('option', { value }, label));
    });

    tools.append(left, right, reset, ratio);

    const scaleLabel = el('label', {}, 'Розмір у таблиці');

    const scale = el('input', {
      type: 'range',
      min: '20',
      max: '100',
      step: '5',
      value: String(widthPercent)
    });

    const scaleValue = el('span', {}, widthPercent + '%');

    scaleLabel.append(scale, scaleValue);
    tools.append(scaleLabel);
    modal.append(tools);

    const actions = el('div', {
      class: 'photo-modal-actions'
    });

    const cancel = el('button', {
      type: 'button'
    }, 'Скасувати');

    const apply = el('button', {
      type: 'button',
      class: 'primary-action'
    }, 'Зберегти фото');

    actions.append(cancel, apply);
    modal.append(actions);
    back.append(modal);
    document.body.append(back);

    function makeRotated() {
      const swap = rotation % 180 !== 0;

      const canvas = document.createElement('canvas');

      canvas.width = swap ? img.height : img.width;
      canvas.height = swap ? img.width : img.height;

      const context = canvas.getContext('2d');

      context.translate(
        canvas.width / 2,
        canvas.height / 2
      );

      context.rotate(rotation * Math.PI / 180);

      context.drawImage(
        img,
        -img.width / 2,
        -img.height / 2
      );

      return canvas;
    }

    function updateCropBox() {
      box.style.left = crop.x * 100 + '%';
      box.style.top = crop.y * 100 + '%';
      box.style.width = crop.w * 100 + '%';
      box.style.height = crop.h * 100 + '%';
    }

    function draw() {
      rotCanvas = makeRotated();

      const maxWidth = Math.min(580, window.innerWidth - 64);
      const maxHeight = Math.round(window.innerHeight * 0.52);

      const scale = Math.min(
        1,
        maxWidth / rotCanvas.width,
        maxHeight / rotCanvas.height
      );

      const width = Math.max(
        1,
        Math.round(rotCanvas.width * scale)
      );

      const height = Math.max(
        1,
        Math.round(rotCanvas.height * scale)
      );

      canvas.width = width;
      canvas.height = height;

      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      wrap.style.width = width + 'px';
      wrap.style.height = height + 'px';

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(rotCanvas, 0, 0, width, height);

      updateCropBox();
    }

    function setRatio(value) {
      if (value === 'free' || !rotCanvas) return;

      const [rw, rh] = value.split(':').map(Number);
      const targetRatio = rw / rh;
      const imageRatio = rotCanvas.width / rotCanvas.height;
      const normalizedRatio = targetRatio / imageRatio;

      let width = crop.w;
      let height = crop.h;

      if (width / height > normalizedRatio) {
        width = height * normalizedRatio;
      } else {
        height = width / normalizedRatio;
      }

      if (width > 1) {
        width = 1;
        height = width / normalizedRatio;
      }

      if (height > 1) {
        height = 1;
        width = height * normalizedRatio;
      }

      crop = {
        x: Math.max(
          0,
          Math.min(1 - width, crop.x + (crop.w - width) / 2)
        ),
        y: Math.max(
          0,
          Math.min(1 - height, crop.y + (crop.h - height) / 2)
        ),
        w: width,
        h: height
      };

      updateCropBox();
    }

    box.addEventListener('pointerdown', event => {
      event.preventDefault();
      event.stopPropagation();

      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      drag = {
        handle: event.target.dataset.handle || 'move',
        x: event.clientX,
        y: event.clientY,
        orig: { ...crop },
        rect
      };

      box.setPointerCapture(event.pointerId);
    });

    box.addEventListener('pointermove', event => {
      if (!drag) return;

      event.preventDefault();

      const dx = (event.clientX - drag.x) / drag.rect.width;
      const dy = (event.clientY - drag.y) / drag.rect.height;

      const original = drag.orig;
      const min = 0.06;

      let x1 = original.x;
      let y1 = original.y;
      let x2 = original.x + original.w;
      let y2 = original.y + original.h;

      if (drag.handle === 'move') {
        crop.x = Math.max(
          0,
          Math.min(1 - original.w, original.x + dx)
        );

        crop.y = Math.max(
          0,
          Math.min(1 - original.h, original.y + dy)
        );
      } else {
        if (drag.handle.includes('w')) {
          x1 = Math.max(0, Math.min(x2 - min, original.x + dx));
        }

        if (drag.handle.includes('e')) {
          x2 = Math.min(
            1,
            Math.max(x1 + min, original.x + original.w + dx)
          );
        }

        if (drag.handle.includes('n')) {
          y1 = Math.max(0, Math.min(y2 - min, original.y + dy));
        }

        if (drag.handle.includes('s')) {
          y2 = Math.min(
            1,
            Math.max(y1 + min, original.y + original.h + dy)
          );
        }

        crop = {
          x: x1,
          y: y1,
          w: x2 - x1,
          h: y2 - y1
        };
      }

      updateCropBox();
    });

    function endDrag(event) {
      if (
        drag &&
        box.hasPointerCapture(event.pointerId)
      ) {
        box.releasePointerCapture(event.pointerId);
      }

      drag = null;
    }

    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);

    left.addEventListener('click', () => {
      rotation = (rotation + 270) % 360;

      crop = {
        x: 0.05,
        y: 0.05,
        w: 0.9,
        h: 0.9
      };

      draw();

      if (ratio.value !== 'free') {
        setRatio(ratio.value);
      }
    });

    right.addEventListener('click', () => {
      rotation = (rotation + 90) % 360;

      crop = {
        x: 0.05,
        y: 0.05,
        w: 0.9,
        h: 0.9
      };

      draw();

      if (ratio.value !== 'free') {
        setRatio(ratio.value);
      }
    });

    reset.addEventListener('click', () => {
      ratio.value = 'free';

      crop = {
        x: 0,
        y: 0,
        w: 1,
        h: 1
      };

      updateCropBox();
    });

    ratio.addEventListener('change', () => {
      setRatio(ratio.value);
    });

    scale.addEventListener('input', () => {
      widthPercent = Number(scale.value);
      scaleValue.textContent = widthPercent + '%';
    });

    cancel.addEventListener('click', () => {
      back.remove();
      resolve(null);
    });

    apply.addEventListener('click', () => {
      const sx = Math.round(crop.x * rotCanvas.width);
      const sy = Math.round(crop.y * rotCanvas.height);

      const sw = Math.max(
        1,
        Math.round(crop.w * rotCanvas.width)
      );

      const sh = Math.max(
        1,
        Math.round(crop.h * rotCanvas.height)
      );

      const outputScale = Math.min(
        1,
        1400 / Math.max(sw, sh)
      );

      const output = document.createElement('canvas');

      output.width = Math.max(1, Math.round(sw * outputScale));
      output.height = Math.max(1, Math.round(sh * outputScale));

      output.getContext('2d').drawImage(
        rotCanvas,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        output.width,
        output.height
      );

      const result = {
        src: output.toDataURL('image/jpeg', 0.86),
        width: widthPercent
      };

      back.remove();
      resolve(result);
    });

    draw();
  });
}