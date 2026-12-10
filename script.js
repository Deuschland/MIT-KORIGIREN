
'use strict';

const DEFAULT_FIELDS = [
  "Name",
  "Kostenträger-Nr.",
  "Kostenträger - Name / Ort",
  "Von Objekt / Ort",
  "Nach Objekt / Ort",
  "Zusatzfeld",
  "Tarif",
  "Statistik",
  "Zusatztext für Rechnung"
];

const DEFAULT_CATEGORIES = {
  "SCHMIEDER KLINIK": {
    icon: "fa-hospital",
    data: {
      "Name": "",
      "Kostenträger-Nr.": "3491",
      "Kostenträger - Name / Ort": "SCHMIEDER KLINIK",
      "Von Objekt / Ort": "SCHM. GAILINGEN",
      "Nach Objekt / Ort": "SCHM. ALLENSBACH / MRT",
      "Zusatzfeld": "",
      "Tarif": "",
      "Statistik": "",
      "Zusatztext für Rechnung": ""
    },
    subOptions: [
      { label: "3 - Tragestuhl", "Tarif": "9211", icon: "" },
      { label: "4 - gehfähig", "Tarif": "9111", icon: "fa-person-walking" },
      { label: "5 - Rollstuhl", "Tarif": "9711", icon: "fa-wheelchair-move" }
    ]
  },
  "PRIVAT": {
    icon: "fa-user",
    data: {
      "Name": "",
      "Kostenträger-Nr.": "1",
      "Kostenträger - Name / Ort": "PRIVAT",
      "Von Objekt / Ort": "WHG",
      "Nach Objekt / Ort": "",
      "Zusatzfeld": "",
      "Tarif": "6600",
      "Statistik": "",
      "Zusatztext für Rechnung": ""
    }
  },
  "Hilfeleistung bzw. Tragehilfen/privat": {
    icon: "fa-hands-helping",
    data: {
      "Name": "",
      "Kostenträger-Nr.": "1",
      "Kostenträger - Name / Ort": "Hilfeleistung bzw. Tragehilfen/privat",
      "Von Objekt / Ort": "4204",
      "Nach Objekt / Ort": "WHG",
      "Zusatzfeld": "",
      "Tarif": "2800",
      "Statistik": "93",
      "Zusatztext für Rechnung": "HOCH HELFEN"
    }
  },
  "HAUSNOTRUF": {
    icon: "fa-phone-volume",
    data: {
      "Name": "",
      "Kostenträger-Nr.": "8",
      "Kostenträger - Name / Ort": "HAUSNOTRUF",
      "Von Objekt / Ort": "4204",
      "Nach Objekt / Ort": "WHG",
      "Zusatzfeld": "8",
      "Tarif": "8609",
      "Statistik": "89",
      "Zusatztext für Rechnung": "HNR NR._ _ _ _ _"
    }
  },
  "ZFP Reichenau": {
    icon: "fa-clinic-medical",
    data: {
      "Name": "",
      "Kostenträger-Nr.": "2775",
      "Kostenträger - Name / Ort": "ZFP Reichenau",
      "Von Objekt / Ort": "ZFP ST. 92",
      "Nach Objekt / Ort": "",
      "Zusatzfeld": "",
      "Tarif": "9203",
      "Statistik": "",
      "Zusatztext für Rechnung": ""
    }
  },
  "LEERFAHRT": {
    icon: "fa-car-side",
    data: {
      "Name": "DIENSTFAHRT",
      "Kostenträger-Nr.": "9",
      "Kostenträger - Name / Ort": "LEERFAHRT",
      "Von Objekt / Ort": "4204",
      "Nach Objekt / Ort": "4202 / 4203 / 4205 / 4206",
      "Zusatzfeld": "7",
      "Tarif": "Kein",
      "Statistik": "91",
      "Zusatztext für Rechnung": ""
    }
  },
  "FEHLFAHRT": {
    icon: "fa-exclamation-triangle",
    data: {
      "Name": "FEHLFAHRT",
      "Kostenträger-Nr.": "9",
      "Kostenträger - Name / Ort": "LEERFAHRT",
      "Von Objekt / Ort": "4204",
      "Nach Objekt / Ort": "",
      "Zusatzfeld": "6",
      "Tarif": "Kein",
      "Statistik": "81",
      "Zusatztext für Rechnung": ""
    }
  },
  "KRANKENHAUS": {
    icon: "fa-hospital-user",
    data: {},
    subOptions: [
      {
        label: "KH - KONSTANZ",
        "Kostenträger - Name / Ort": "KH - KONSTANZ",
        "Von Objekt / Ort": "ZNA MED KONSTANZ",
        "Nach Objekt / Ort": "ZNA MED SINGEN",
        "Statistik": "21",
        "Kostenträger-Nr.": "1203",
        "Tarif": "9101",
        icon: "fa-hospital"
      },
      {
        label: "DR. ZWICKER",
        "Kostenträger - Name / Ort": "KH - KN",
        "Von Objekt / Ort": "PO3",
        "Nach Objekt / Ort": "ZWICKER",
        "Statistik": "23 / 24",
        "Kostenträger-Nr.": "1203",
        "Tarif": "9101",
        icon: "fa-user-doctor"
      },
      {
        label: "KH - SINGEN",
        "Kostenträger - Name / Ort": "KH - SINGEN",
        "Von Objekt / Ort": "ZNA MED SINGEN",
        "Nach Objekt / Ort": "ZNA MED KONSTANZ",
        "Statistik": "21",
        "Kostenträger-Nr.": "3214",
        "Tarif": "9201",
        icon: "fa-hospital"
      },
      {
        label: "KH - STOCKACH",
        "Kostenträger - Name / Ort": "KH - STOCKACH",
        "Von Objekt / Ort": "ZNA MED STOCKACH",
        "Nach Objekt / Ort": "ZNA MED KONSTANZ",
        "Statistik": "21",
        "Kostenträger-Nr.": "3151",
        "Tarif": "9203",
        icon: "fa-hospital"
      }
    ]
  },
  "HEGAU JUGENDWERK": {
    icon: "fa-user-md",
    data: {
      "Name": "",
      "Kostenträger-Nr.": "3472",
      "Kostenträger - Name / Ort": "",
      "Von Objekt / Ort": "",
      "Nach Objekt / Ort": "",
      "Zusatzfeld": "",
      "Tarif": "9201",
      "Statistik": "",
      "Zusatztext für Rechnung": ""
    }
  },
  "Tarife für Rollstuhlfahrten": {
    icon: "fa-notes-medical",
    data: {},
    subOptions: [
      { label: "DAK", "Kostenträger - Name / Ort": "DAK", "Kostenträger-Nr.": "600", "Tarif": "7611", icon: "fa-wheelchair" },
      { label: "TK", "Kostenträger - Name / Ort": "TK", "Kostenträger-Nr.": "163", "Tarif": "7611", icon: "fa-wheelchair" },
      { label: "BEK", "Kostenträger - Name / Ort": "BEK", "Kostenträger-Nr.": "748", "Tarif": "7611", icon: "fa-wheelchair" },
      { label: "KKH", "Kostenträger - Name / Ort": "KKH", "Kostenträger-Nr.": "590", "Tarif": "7611", icon: "fa-wheelchair" },
      { label: "hkk", "Kostenträger - Name / Ort": "hkk", "Kostenträger-Nr.": "1602", "Tarif": "7611", icon: "fa-wheelchair" },
      { label: "HEK", "Kostenträger - Name / Ort": "HEK", "Kostenträger-Nr.": "175", "Tarif": "7611", icon: "fa-wheelchair" },
      { label: "IKK", "Kostenträger - Name / Ort": "IKK", "Kostenträger-Nr.": "1770", "Tarif": "7621", icon: "fa-wheelchair" }
    ]
  }
};

const STORAGE_KEY = 'tarif20-off-editor-v2';
const $ = id => document.getElementById(id);
const clone = x => JSON.parse(JSON.stringify(x));

// Photos are stored as Blob records in IndexedDB; localStorage keeps only IDs.
const PHOTO_DB_NAME = 'tarif20-photo-storage';
const PHOTO_DB_VERSION = 1;
const PHOTO_STORE = 'photos';
const photoObjectUrls = new Map();
let photoDbPromise;

function openPhotoDB() {
  if (photoDbPromise) return photoDbPromise;
  photoDbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }
    const request = indexedDB.open(PHOTO_DB_NAME, PHOTO_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PHOTO_STORE)) {
        db.createObjectStore(PHOTO_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open photo database.'));
  });
  return photoDbPromise;
}

async function photoDBRequest(mode, operation) {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, mode);
    const store = tx.objectStore(PHOTO_STORE);
    let request;
    let result;
    try { request = operation(store); }
    catch (error) { reject(error); return; }
    if (request) {
      request.onsuccess = () => { result = request.result; };
      request.onerror = () => reject(request.error || tx.error);
    }
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error || new Error('Photo database transaction failed.'));
    tx.onabort = () => reject(tx.error || new Error('Photo database transaction aborted.'));
  });
}

function makePhotoId() {
  return (window.crypto?.randomUUID?.() || ('photo-' + Date.now() + '-' + Math.random().toString(36).slice(2)));
}

function dataUrlToBlob(dataUrl) {
  const comma = dataUrl.indexOf(',');
  if (comma < 0) throw new Error('Invalid image data URL.');
  const header = dataUrl.slice(0, comma);
  const mime = header.match(/^data:([^;]+)/)?.[1] || 'image/jpeg';
  const binary = atob(dataUrl.slice(comma + 1));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read photo.'));
    reader.readAsDataURL(blob);
  });
}

async function storePhotoDataURL(dataUrl) {
  const id = makePhotoId();
  const blob = dataUrlToBlob(dataUrl);
  await photoDBRequest('readwrite', store => store.put({ id, blob, type: blob.type }));
  const oldUrl = photoObjectUrls.get(id);
  if (oldUrl) URL.revokeObjectURL(oldUrl);
  photoObjectUrls.set(id, URL.createObjectURL(blob));
  return 'idb:' + id;
}

function photoIdFromSrc(src) {
  return typeof src === 'string' && src.startsWith('idb:') ? src.slice(4) : null;
}

function photoDisplaySrc(src) {
  const id = photoIdFromSrc(src);
  return id ? (photoObjectUrls.get(id) || '') : src;
}

async function loadPhotoObjectUrl(src) {
  const id = photoIdFromSrc(src);
  if (!id) return src;
  if (photoObjectUrls.has(id)) return photoObjectUrls.get(id);
  const record = await photoDBRequest('readonly', store => store.get(id));
  if (!record?.blob) throw new Error('Photo not found in IndexedDB: ' + id);
  const url = URL.createObjectURL(record.blob);
  photoObjectUrls.set(id, url);
  return url;
}

function forEachConfigPhoto(targetConfig, callback) {
  const visit = node => {
    if (!node || typeof node !== 'object') return;
    normalizeImages(node).forEach(callback);
    (node.children || node.subOptions || []).forEach(visit);
  };
  Object.values(targetConfig.categories || {}).forEach(visit);
}

async function migrateConfigPhotos(targetConfig) {
  // Migrate legacy Base64 photos and imported Base64 photos into IndexedDB.
  const legacyImages = [];
  forEachConfigPhoto(targetConfig, image => {
    if (typeof image.src === 'string' && image.src.startsWith('data:image/')) legacyImages.push(image);
  });
  // Migrate sequentially to avoid holding many large Base64 strings and Blobs in memory.
  for (const image of legacyImages) {
    image.src = await storePhotoDataURL(image.src);
  }

  // Resolve all referenced records so rendering remains synchronous afterwards.
  const urls = [];
  forEachConfigPhoto(targetConfig, image => urls.push(loadPhotoObjectUrl(image.src)));
  await Promise.all(urls);
}

async function makeExportConfig() {
  const exported = clone(config);
  const tasks = [];
  forEachConfigPhoto(exported, image => {
    if (!photoIdFromSrc(image.src)) return;
    tasks.push((async () => {
      const id = photoIdFromSrc(image.src);
      const record = await photoDBRequest('readonly', store => store.get(id));
      if (!record?.blob) throw new Error('Не знайдено фото для експорту.');
      image.src = await blobToDataURL(record.blob);
    })());
  });
  await Promise.all(tasks);
  return exported;
}

async function deleteUnreferencedPhotos() {
  const used = new Set();
  forEachConfigPhoto(config, image => {
    const id = photoIdFromSrc(image.src);
    if (id) used.add(id);
  });
  const allKeys = await photoDBRequest('readonly', store => store.getAllKeys());
  for (const key of allKeys || []) {
    const id = String(key);
    if (!used.has(id)) {
      await photoDBRequest('readwrite', store => store.delete(key));
      const url = photoObjectUrls.get(id);
      if (url) URL.revokeObjectURL(url);
      photoObjectUrls.delete(id);
    }
  }
}

const menuContainer = $('menu-buttons');
const subOptions = $('sub-options');
const output = $('output');
const resetContainer = $('reset-container');
const resetBtn = $('reset-button');
const editBtn = $('edit-button');
const editor = $('editor-panel');
const appTitle = $('app-title');

function normalizeImages(obj) {
  if (!obj) return [];
  if (Array.isArray(obj.images)) {
    obj.images = obj.images
      .filter(v => v && (typeof v === 'string' || typeof v.src === 'string'))
      .map(v =>
        typeof v === 'string'
          ? { src: v, width: 100 }
          : { src: v.src, width: Math.min(100, Math.max(20, Number(v.width) || 100)) }
      );
  } else {
    obj.images = [];
  }
  if (typeof obj.image === 'string' && obj.image) {
    obj.images.unshift({ src: obj.image, width: 100 });
    delete obj.image;
  }
  return obj.images;
}

function makeNodeId() {
  return window.crypto?.randomUUID?.() || ('node-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
}

function sanitizeConfig(raw) {
  const isPlainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  if (!isPlainObject(raw) || !Array.isArray(raw.fields) || !isPlainObject(raw.categories)) return null;
  const fields = [...new Set(raw.fields.filter(f => typeof f === 'string').map(f => f.trim()).filter(Boolean))];
  if (!fields.length) return null;

  const usedIds = new Set();
  const normalizeNode = (source, root = false) => {
    if (!isPlainObject(source)) return null;
    const sourceData = isPlainObject(source.data) ? source.data : source;
    const data = {};
    fields.forEach(f => { data[f] = sourceData[f] == null ? '' : String(sourceData[f]); });
    let id = typeof source.id === 'string' && source.id ? source.id : makeNodeId();
    while (usedIds.has(id)) id = makeNodeId();
    usedIds.add(id);
    const node = {
      id,
      label: root ? '' : (typeof source.label === 'string' ? source.label : ''),
      icon: typeof source.icon === 'string' ? source.icon : '',
      layout: source.layout === 'grid2' ? 'grid2' : 'list',
      data,
      images: normalizeImages(source),
      children: []
    };
    if (typeof source.vehicleRef === 'string' && source.vehicleRef) node.vehicleRef = source.vehicleRef;
    const oldChildren = Array.isArray(source.children) ? source.children : (Array.isArray(source.subOptions) ? source.subOptions : []);
    node.children = oldChildren.map(child => normalizeNode(child, false)).filter(Boolean);
    return node;
  };

  const categories = {};
  Object.entries(raw.categories).forEach(([key, val]) => {
    if (!key.trim() || !isPlainObject(val)) return;
    categories[key] = normalizeNode(val, true);
  });
  if (!Object.keys(categories).length) return null;
  return {
    title: typeof raw.title === 'string' ? raw.title : 'Tarif Auswahl',
    resetLabel: typeof raw.resetLabel === 'string' ? raw.resetLabel : 'Zurück',
    editLabel: typeof raw.editLabel === 'string' ? raw.editLabel : 'Редагувати',
    fields, categories
  };
}

function makeDefault() {
  return sanitizeConfig({
    title: 'Tarif Auswahl',
    resetLabel: 'Zurück',
    editLabel: 'Редагувати',
    fields: [...DEFAULT_FIELDS],
    categories: clone(DEFAULT_CATEGORIES)
  });
}

function loadConfig() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const valid = sanitizeConfig(parsed);
    if (valid) return valid;
  } catch (e) {
    console.warn('Config load failed', e);
  }
  return makeDefault();
}

let config = loadConfig();
let currentPath = [];
let editorPath = [];

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); }
  catch (e) { alert('Не вдалося зберегти налаштування. Можливо, сховище переповнене через великі фото. Видаліть зайві фото або зменште їхню кількість.'); }
}

function allNodes() {
  const out = [];
  const visit = (node, parent = null, category = '') => {
    out.push({ node, parent, category });
    (node.children || []).forEach(child => visit(child, node, category));
  };
  Object.entries(config.categories).forEach(([name, node]) => visit(node, null, name));
  return out;
}
function findNode(id) { return allNodes().find(x => x.node.id === id)?.node || null; }
function getNodeByPath(path) {
  if (!path.length) return null;
  let node = Object.values(config.categories).find(x => x.id === path[0]) || null;
  for (let i = 1; node && i < path.length; i++) { const owner = effectiveNode(node); node = (owner.children || []).find(x => x.id === path[i]) || null; }
  return node || null;
}
function getParentByPath(path) { return path.length > 1 ? effectiveNode(getNodeByPath(path.slice(0, -1))) : null; }
function resolveVehicle(node) { return node?.vehicleRef ? findNode(node.vehicleRef) : null; }
function nodeTitle(node, fallback = 'Кнопка') {
  const base = node.label || node.data?.Name || fallback;
  const vehicle = resolveVehicle(node);
  const vehicleName = vehicle ? (vehicle.label || vehicle.data?.Name || vehicle.data?.['Kostenträger - Name / Ort'] || 'Авто') : '';
  return vehicleName ? `${base} ${vehicleName}` : base;
}
function effectiveNode(node) {
  const vehicle = resolveVehicle(node);
  return vehicle || node;
}
function mergedEntry(path) {
  let entry = {};
  let images = [];
  let node = null;
  for (let i = 0; i < path.length; i++) {
    node = getNodeByPath(path.slice(0, i + 1));
    if (!node) continue;
    const actual = effectiveNode(node);
    Object.assign(entry, actual.data || {});
    images = images.concat(normalizeImages(actual));
  }
  return { entry, images, node: path.length ? effectiveNode(getNodeByPath(path)) : null };
}
function makeButton(text, icon, handler, cls = '') {
  const b = document.createElement('button');
  b.className = ('icon-button ' + cls).trim();
  if (icon) { const i = document.createElement('i'); i.className = 'fas ' + icon; b.append(i); }
  const span = document.createElement('span'); span.textContent = text; b.append(span);
  if (handler) b.addEventListener('click', handler);
  return b;
}
function clearView() { menuContainer.replaceChildren(); subOptions.replaceChildren(); output.replaceChildren(); }
function renderTable(entry, images = []) {
  output.replaceChildren();
  const table = document.createElement('div'); table.className = 'vertical-table';
  config.fields.forEach(f => {
    const v = entry?.[f]; if (v === undefined || String(v).trim() === '') return;
    const row = document.createElement('div'); row.className = 'row';
    const label = document.createElement('div'); label.className = 'label'; label.textContent = f;
    const value = document.createElement('div'); value.className = 'value';
    const low = f.toLocaleLowerCase('de');
    if (low.includes('nr.') || low.includes('nummer') || low.includes('tarif')) value.classList.add('highlight');
    if (low.includes('statistik')) value.classList.add('gros');
    value.textContent = v; row.append(label, value); table.append(row);
  });
  if (table.children.length) output.append(table);
  if (images.length) {
    const list = document.createElement('div'); list.className = 'detail-images-list';
    images.forEach((photo, i) => { const im = document.createElement('img'); im.src = photoDisplaySrc(photo.src); im.alt = 'Фото ' + (i + 1); im.className = 'detail-image'; im.style.width = (photo.width || 100) + '%'; list.append(im); });
    output.append(list);
  }
}
function renderCurrentLevel() {
  clearView();
  const parent = getNodeByPath(currentPath);
  const activeParent = parent ? effectiveNode(parent) : null;
  const children = parent ? activeParent.children || [] : Object.entries(config.categories).map(([label, node]) => ({ ...node, _rootLabel: label }));
  subOptions.classList.toggle('grid-2', !!parent && activeParent.layout === 'grid2');
  if (!parent) {
    resetContainer.style.display = 'none';
    children.forEach(node => menuContainer.append(makeButton(node._rootLabel, node.icon, () => { currentPath = [node.id]; renderCurrentLevel(); })));
    return;
  }
  resetContainer.style.display = 'block';
  const active = effectiveNode(parent);
  menuContainer.append(makeButton(nodeTitle(parent, 'Вибрано'), parent.icon, null, 'selected'));
  if (children.length) {
    children.forEach(child => subOptions.append(makeButton(nodeTitle(child, child.label || 'Підкнопка'), child.icon, () => {
      currentPath.push(child.id);
      renderCurrentLevel();
    })));
  } else {
    const resolved = mergedEntry(currentPath);
    renderTable(resolved.entry, resolved.images);
  }
}
function resetView() { currentPath = []; renderCurrentLevel(); }
function refresh() { renderCurrentLevel(); }

function updateTitle() {
  document.title = config.title;
  if (appTitle) appTitle.textContent = config.title;
  resetBtn.textContent = config.resetLabel;
  editBtn.textContent = editor.classList.contains('open') ? 'Закрити редактор' : config.editLabel;
}

function el(tag, attrs = {}, text) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') n.className = v;
    else if (k === 'dataset') Object.assign(n.dataset, v);
    else n.setAttribute(k, v);
  });
  if (text !== undefined) n.textContent = text;
  return n;
}

function field(label, value, attrs = {}) {
  const wrap = el('label', { class: 'editor-field' });
  wrap.append(el('span', {}, label));
  const inp = el('input', { type: 'text' });
  inp.value = value ?? '';
  Object.entries(attrs).forEach(([k, v]) => {
    inp.dataset[k] = v;
  });
  wrap.append(inp);
  return wrap;
}

function button(text, action, extra = {}) {
  const b = el('button', { type: 'button' }, text);
  b.dataset.action = action;
  Object.entries(extra).forEach(([k, v]) => {
    if (k === 'class') b.className = v;
    else b.dataset[k] = v;
  });
  return b;
}

function section(title) {
  const s = el('section', { class: 'editor-section' });
  s.append(el('h3', {}, title));
  return s;
}

function getImages(nodeId) {
  const node = findNode(nodeId);
  return node ? normalizeImages(node) : [];
}

function photoManager(images, nodeId) {
  const box = el('div', { class: 'photo-manager' });
  box.append(el('h4', {}, 'Фотографії під таблицею'));

  const addLabel = el('label', { class: 'import-button' }, '＋ Додати фото (можна вибрати кілька)');
  const input = el('input', {
    type: 'file',
    accept: 'image/*',
    multiple: 'multiple'
  });
  input.dataset.addPhotos = '1';
  input.dataset.nodeId = nodeId;
  addLabel.append(input);
  box.append(addLabel);

  const list = el('div', { class: 'photo-list' });
  if (!images.length) {
    list.append(el('p', { class: 'muted' }, 'Фото ще не додано.'));
  }

  images.forEach((im, i) => {
    const item = el('div', { class: 'photo-item' });
    const thumb = el('img', { src: photoDisplaySrc(im.src), alt: 'Фото ' + (i + 1) });
    item.append(thumb);

    const controls = el('div', { class: 'photo-item-controls' });
    const size = el('div', { class: 'photo-size-row' });
    size.append(el('span', {}, 'Розмір:'));

    const range = el('input', {
      type: 'range',
      min: '20',
      max: '100',
      step: '5',
      value: String(im.width || 100)
    });
    range.dataset.photoResize = String(i);
    range.dataset.nodeId = nodeId;

    const val = el('span', {}, (im.width || 100) + '%');
    range.addEventListener('input', () => {
      im.width = Number(range.value);
      val.textContent = range.value + '%';
    });
    range.addEventListener('change', () => {
      im.width = Number(range.value);
      save();
    });

    size.append(range, val);
    controls.append(size);

    const actions = el('div', { class: 'photo-buttons-row' });
    [
      ['✂️ Редагувати', 'edit-photo'],
      ['↑', 'move-photo-up'],
      ['↓', 'move-photo-down'],
      ['Видалити', 'remove-photo']
    ].forEach(([txt, act]) => {
      const extra = { nodeId, photoIndex: String(i) };
      const b = button(txt, act, extra);
      if (act === 'remove-photo') b.classList.add('danger');
      if ((act === 'move-photo-up' && i === 0) || (act === 'move-photo-down' && i === images.length - 1)) {
        b.disabled = true;
      }
      actions.append(b);
    });

    controls.append(actions);
    item.append(controls);
    list.append(item);
  });

  box.append(list);
  return box;
}
function editorCurrentNode() { return editorPath.length ? getNodeByPath(editorPath) : null; }
function renderEditor() {
  const roots = Object.keys(config.categories);
  if (!editorPath.length || !getNodeByPath(editorPath)) editorPath = roots.length ? [config.categories[roots[0]].id] : [];
  // Resolve category key from the root ID so renaming roots does not break editor navigation.
  const rootEntry = Object.entries(config.categories).find(([, n]) => n.id === editorPath[0]);
  if (!rootEntry) editorPath = roots.length ? [config.categories[roots[0]].id] : [];
  const rootName = Object.entries(config.categories).find(([, n]) => n.id === editorPath[0])?.[0] || '';
  const node = editorCurrentNode();
  const contentNode = node ? effectiveNode(node) : null;
  editor.replaceChildren();
  const head = el('div', { class: 'editor-heading' });
  const hg = el('div'); hg.append(el('h2', {}, 'Редактор додатка'), el('p', { class: 'muted' }, 'Редагуються вибраний елемент і його безпосередні дочірні кнопки. Зміни зберігаються автоматично.'));
  head.append(hg, button('✕', 'close', { class: 'editor-close' })); editor.append(head);
  const general = section('Загальні налаштування'); const gg = el('div', { class: 'editor-grid' });
  gg.append(field('Назва додатка', config.title, { global: 'title' }), field('Текст кнопки «Назад»', config.resetLabel, { global: 'resetLabel' }), field('Текст кнопки редагування', config.editLabel, { global: 'editLabel' }));
  general.append(gg); editor.append(general);

  const rootsSec = section('Основні кнопки');
  const rootSelect = el('select'); rootSelect.id = 'editor-category';
  roots.forEach(name => { const op = el('option', { value: config.categories[name].id }, name); if (config.categories[name].id === editorPath[0]) op.selected = true; rootSelect.append(op); });
  rootsSec.append(rootSelect, button('＋ Додати основну кнопку', 'add-root')); editor.append(rootsSec);

  if (node) {
    const current = section(editorPath.length === 1 ? 'Вибрана основна кнопка' : 'Вибрана вкладена кнопка');
    const backRow = el('div', { class: 'editor-section-title' });
    if (editorPath.length > 1) backRow.append(button('← Назад у редакторі', 'editor-back'));
    backRow.append(el('span', { class: 'muted' }, `Рівень вкладеності: ${editorPath.length}`)); current.append(backRow);
    const grid = el('div', { class: 'editor-grid' });
    if (editorPath.length === 1) grid.append(field('Назва кнопки', rootName, { nodeLabel: node.id }));
    else grid.append(field('Назва кнопки', node.label || '', { nodeLabel: node.id }));
    grid.append(field('Клас значка', node.icon || '', { nodeIcon: node.id }));
    const layoutWrap = el('label', { class: 'editor-field' }); layoutWrap.append(el('span', {}, 'Режим дочірніх кнопок'));
    const layout = el('select'); layout.dataset.nodeLayout = contentNode.id; layout.append(el('option', { value: 'list' }, '1 колонка'), el('option', { value: 'grid2' }, '2 колонки')); layout.value = contentNode.layout || 'list'; layoutWrap.append(layout); grid.append(layoutWrap);
    config.fields.forEach(f => grid.append(field(f, contentNode.data?.[f] ?? '', { nodeField: contentNode.id, field: f })));
    current.append(grid, photoManager(normalizeImages(contentNode), contentNode.id));
    if (editorPath.length === 1) current.append(button('Видалити основну кнопку', 'delete-root', { class: 'danger' }));
    else current.append(button('Видалити цю кнопку', 'delete-node', { class: 'danger' }));
    editor.append(current);

    const childrenSec = section('Безпосередні дочірні кнопки');
    childrenSec.append(button('＋ Додати дочірню кнопку', 'add-child'));
    (contentNode.children || []).forEach(child => {
      const line = el('div', { class: 'option-editor' });
      const row = el('div', { class: 'editor-section-title' });
      row.append(el('strong', {}, nodeTitle(child, 'Нова кнопка')));
      row.append(button('Відкрити для редагування →', 'open-node', { nodeId: child.id }));
      line.append(row);
      if (isTourRoot(rootName) && editorPath.length === 1) {
        const vehicleField = el('label', { class: 'editor-field' }); vehicleField.append(el('span', {}, 'Автомобіль для цієї підкнопки'));
        const vehicleSelect = el('select'); vehicleSelect.dataset.vehicleNode = child.id;
        vehicleSelect.append(el('option', { value: '' }, '— Не прив’язувати —'));
        getVehicles().forEach(v => { const op = el('option', { value: v.id }, vehicleDisplayName(v)); if (child.vehicleRef === v.id) op.selected = true; vehicleSelect.append(op); });
        if (child.vehicleRef && !findNode(child.vehicleRef)) vehicleSelect.value = '';
        vehicleField.append(vehicleSelect); line.append(vehicleField);
      }
      childrenSec.append(line);
    });
    editor.append(childrenSec);
  }

  const fs = section('Поля таблиці (рядки)'); fs.append(el('p', { class: 'muted' }, 'Назви полів застосовуються до всіх вузлів меню.'));
  const fl = el('div', { class: 'field-list' });
  config.fields.forEach((f, i) => { const line = el('div', { class: 'field-edit' }); const inp = el('input', { type: 'text' }); inp.value = f; inp.dataset.fieldName = String(i); line.append(inp, button('Видалити', 'delete-field', { index: String(i), class: 'danger small' })); fl.append(line); });
  fs.append(fl, button('＋ Додати поле', 'add-field')); editor.append(fs);
  const foot = el('div', { class: 'editor-footer' }); foot.append(button('Готово — повернутися до додатка', 'close', { class: 'primary-action' }), button('Експортувати налаштування', 'export'));
  const importLabel = el('label', { class: 'import-button' }, 'Імпортувати налаштування'); const file = el('input', { type: 'file', accept: 'application/json' }); file.id = 'import-config'; importLabel.append(file); foot.append(importLabel); editor.append(foot);
  updateTitle();
}

function isTourRoot(name) { return String(name).trim().toLocaleLowerCase('de') === 'die touren'; }
function getVehicles() {
  const entry = Object.entries(config.categories).find(([name]) => name.trim().toLocaleUpperCase('de') === 'AUTO');
  if (!entry) return [];
  const root = entry[1]; return root.children?.length ? root.children : [root];
}
function vehicleDisplayName(v) { return v.label || v.data?.Name || v.data?.['Kostenträger - Name / Ort'] || v.data?.['Kostenträger-Nr.'] || 'Авто'; }

function fileToDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}

async function openImageCropper(src, initialWidth = 100) {
  const img = await loadImage(src);
  return new Promise(resolve => {
    let rotation = 0;
    let crop = { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
    let widthPercent = initialWidth;
    let drag = null;
    let rotCanvas;

    const back = el('div', { class: 'photo-modal-backdrop' });
    const modal = el('div', { class: 'photo-modal' });
    modal.append(
      el('h3', {}, 'Редагування фото'),
      el('p', { class: 'muted' }, 'Перетягніть рамку або її кути. Після повороту можна налаштувати обрізання.')
    );

    const stage = el('div', { class: 'crop-stage' });
    const wrap = el('div', { class: 'crop-wrapper' });
    const canvas = el('canvas');
    wrap.append(canvas);

    const box = el('div', { class: 'crop-box' });
    ['nw', 'ne', 'sw', 'se'].forEach(k => {
      const h = el('span', { class: 'crop-handle ' + k });
      h.dataset.handle = k;
      box.append(h);
    });
    wrap.append(box);
    stage.append(wrap);
    modal.append(stage);

    const tools = el('div', { class: 'photo-modal-tools' });
    const left = el('button', { type: 'button' }, '↺ Вліво 90°');
    const right = el('button', { type: 'button' }, '↻ Вправо 90°');
    const reset = el('button', { type: 'button' }, 'Скинути рамку');
    const ratio = el('select');
    [
      ['Вільне співвідношення', 'free'],
      ['1:1', '1:1'],
      ['4:3', '4:3'],
      ['16:9', '16:9'],
      ['3:4', '3:4']
    ].forEach(([t, v]) => ratio.append(el('option', { value: v }, t)));
    tools.append(left, right, reset, ratio);

    const scaleLabel = el('label', {}, 'Розмір у таблиці');
    const scale = el('input', {
      type: 'range',
      min: '20',
      max: '100',
      step: '5',
      value: String(widthPercent)
    });
    const scaleVal = el('span', {}, widthPercent + '%');
    scaleLabel.append(scale, scaleVal);
    tools.append(scaleLabel);
    modal.append(tools);

    const actions = el('div', { class: 'photo-modal-actions' });
    const cancel = el('button', { type: 'button' }, 'Скасувати');
    const apply = el('button', { type: 'button', class: 'primary-action' }, 'Зберегти фото');
    actions.append(cancel, apply);
    modal.append(actions);

    back.append(modal);
    document.body.append(back);

    const ctx = canvas.getContext('2d');

    function makeRotated() {
      const swap = rotation % 180 !== 0;
      const c = document.createElement('canvas');
      c.width = swap ? img.height : img.width;
      c.height = swap ? img.width : img.height;
      const x = c.getContext('2d');
      x.translate(c.width / 2, c.height / 2);
      x.rotate((rotation * Math.PI) / 180);
      x.drawImage(img, -img.width / 2, -img.height / 2);
      return c;
    }

    function updateCropBox() {
      box.style.left = (crop.x * 100) + '%';
      box.style.top = (crop.y * 100) + '%';
      box.style.width = (crop.w * 100) + '%';
      box.style.height = (crop.h * 100) + '%';
    }

    function draw() {
      rotCanvas = makeRotated();
      const maxStageW = Math.min(580, window.innerWidth - 64);
      const maxStageH = Math.round(window.innerHeight * 0.52);
      const s = Math.min(1, maxStageW / rotCanvas.width, maxStageH / rotCanvas.height);
      const dispW = Math.max(1, Math.round(rotCanvas.width * s));
      const dispH = Math.max(1, Math.round(rotCanvas.height * s));

      canvas.width = dispW;
      canvas.height = dispH;
      canvas.style.width = dispW + 'px';
      canvas.style.height = dispH + 'px';
      wrap.style.width = dispW + 'px';
      wrap.style.height = dispH + 'px';

      ctx.clearRect(0, 0, dispW, dispH);
      ctx.drawImage(rotCanvas, 0, 0, dispW, dispH);
      updateCropBox();
    }

    function setRatio(v) {
      if (v === 'free' || !rotCanvas) return;
      const [rw, rh] = v.split(':').map(Number);
      const targetPhysicalRatio = rw / rh;
      const imgRatio = rotCanvas.width / rotCanvas.height;
      const normRatio = targetPhysicalRatio / imgRatio;

      let w = crop.w;
      let h = crop.h;
      if (w / h > normRatio) {
        w = h * normRatio;
      } else {
        h = w / normRatio;
      }
      if (w > 1) {
        w = 1;
        h = w / normRatio;
      }
      if (h > 1) {
        h = 1;
        w = h * normRatio;
      }

      crop = {
        x: Math.max(0, Math.min(1 - w, crop.x + (crop.w - w) / 2)),
        y: Math.max(0, Math.min(1 - h, crop.y + (crop.h - h) / 2)),
        w,
        h
      };
      updateCropBox();
    }

    box.addEventListener('pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      drag = {
        handle: e.target.dataset.handle || 'move',
        x: e.clientX,
        y: e.clientY,
        orig: { ...crop },
        rect: r
      };
      box.setPointerCapture(e.pointerId);
    });

    box.addEventListener('pointermove', e => {
      if (!drag) return;
      e.preventDefault();
      const dx = (e.clientX - drag.x) / drag.rect.width;
      const dy = (e.clientY - drag.y) / drag.rect.height;
      const o = drag.orig;
      const min = 0.06;

      let x1 = o.x;
      let y1 = o.y;
      let x2 = o.x + o.w;
      let y2 = o.y + o.h;

      if (drag.handle === 'move') {
        crop.x = Math.max(0, Math.min(1 - o.w, o.x + dx));
        crop.y = Math.max(0, Math.min(1 - o.h, o.y + dy));
      } else {
        if (drag.handle.includes('w')) x1 = Math.max(0, Math.min(x2 - min, o.x + dx));
        if (drag.handle.includes('e')) x2 = Math.min(1, Math.max(x1 + min, o.x + o.w + dx));
        if (drag.handle.includes('n')) y1 = Math.max(0, Math.min(y2 - min, o.y + dy));
        if (drag.handle.includes('s')) y2 = Math.min(1, Math.max(y1 + min, o.y + o.h + dy));
        crop = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      }
      updateCropBox();
    });

    const endDrag = e => {
      if (drag && box.hasPointerCapture(e.pointerId)) {
        box.releasePointerCapture(e.pointerId);
      }
      drag = null;
    };
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);

    left.addEventListener('click', () => {
      rotation = (rotation + 270) % 360;
      crop = { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
      draw();
      if (ratio.value !== 'free') setRatio(ratio.value);
    });

    right.addEventListener('click', () => {
      rotation = (rotation + 90) % 360;
      crop = { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
      draw();
      if (ratio.value !== 'free') setRatio(ratio.value);
    });

    reset.addEventListener('click', () => {
      ratio.value = 'free';
      crop = { x: 0, y: 0, w: 1, h: 1 };
      updateCropBox();
    });

    ratio.addEventListener('change', () => setRatio(ratio.value));
    scale.addEventListener('input', () => {
      widthPercent = Number(scale.value);
      scaleVal.textContent = widthPercent + '%';
    });

    cancel.addEventListener('click', () => {
      back.remove();
      resolve(null);
    });

    apply.addEventListener('click', () => {
      const sx = Math.round(crop.x * rotCanvas.width);
      const sy = Math.round(crop.y * rotCanvas.height);
      const sw = Math.max(1, Math.round(crop.w * rotCanvas.width));
      const sh = Math.max(1, Math.round(crop.h * rotCanvas.height));
      const s = Math.min(1, 1400 / Math.max(sw, sh));
      const out = document.createElement('canvas');
      out.width = Math.max(1, Math.round(sw * s));
      out.height = Math.max(1, Math.round(sh * s));
      out.getContext('2d').drawImage(rotCanvas, sx, sy, sw, sh, 0, 0, out.width, out.height);
      const result = { src: out.toDataURL('image/jpeg', 0.86), width: widthPercent };
      back.remove();
      resolve(result);
    });

    draw();
  });
}

function renameFieldEverywhere(oldName, newName) {
  allNodes().forEach(({ node }) => {
    node.data ||= {};
    if (oldName in node.data) {
      node.data[newName] = node.data[oldName];
      delete node.data[oldName];
    } else {
      node.data[newName] = '';
    }
  });
}

editor.addEventListener('change', async e => {
  const t = e.target;

  if (t.id === 'editor-category') {
    const root = findNode(t.value);
    if (root) editorPath = [root.id];
    renderEditor();
    return;
  }

  if (t.dataset.global) {
    config[t.dataset.global] = t.value;
    save();
    updateTitle();
    return;
  }

  if (t.dataset.nodeLabel) {
    const node = findNode(t.dataset.nodeLabel);
    if (!node) return;
    const value = t.value.trim();

    if (editorPath.length === 1) {
      const old = Object.entries(config.categories).find(([, n]) => n.id === node.id)?.[0];
      if (!value || (value !== old && config.categories[value])) {
        alert('Назва порожня або вже використовується.');
        renderEditor();
        return;
      }
      if (old !== value) {
        const entries = Object.entries(config.categories).map(([k, v]) => [k === old ? value : k, v]);
        config.categories = Object.fromEntries(entries);
      }
    } else {
      node.label = value;
    }

    save();
    renderEditor();
    refresh();
    return;
  }

  if (t.dataset.nodeIcon) {
    const n = findNode(t.dataset.nodeIcon);
    if (n) n.icon = t.value.trim();
    save();
    refresh();
    return;
  }

  if (t.dataset.nodeLayout) {
    const n = findNode(t.dataset.nodeLayout);
    if (n) n.layout = t.value === 'grid2' ? 'grid2' : 'list';
    save();
    refresh();
    return;
  }

  if (t.dataset.nodeField !== undefined) {
    const n = findNode(t.dataset.nodeField);
    if (n) n.data[t.dataset.field] = t.value;
    save();
    return;
  }

  if (t.dataset.vehicleNode) {
    const n = findNode(t.dataset.vehicleNode);
    if (n) {
      if (t.value) n.vehicleRef = t.value;
      else delete n.vehicleRef;
    }
    save();
    renderEditor();
    refresh();
    return;
  }

  if (t.dataset.fieldName !== undefined) {
    const i = Number(t.dataset.fieldName);
    const old = config.fields[i];
    const name = t.value.trim();

    if (!name || config.fields.some((x, j) => x === name && j !== i)) {
      alert('Назва поля порожня або вже використовується.');
      renderEditor();
      return;
    }

    config.fields[i] = name;
    renameFieldEverywhere(old, name);
    save();
    renderEditor();
    return;
  }

  if (t.dataset.addPhotos) {
    const arr = getImages(t.dataset.nodeId);
    const files = Array.from(t.files || []);

    try {
      for (const f of files) {
        if (!f.type.startsWith('image/')) continue;
        const edited = await openImageCropper(await fileToDataURL(f));
        if (edited) arr.push({ src: await storePhotoDataURL(edited.src), width: edited.width });
      }
      save();
    } catch (err) {
      console.error(err);
      alert('Не вдалося обробити фото.');
    } finally {
      t.value = '';
    }

    renderEditor();
    return;
  }

  if (t.id === 'import-config' && t.files?.length) {
    try {
      const parsed = JSON.parse(await t.files[0].text());
      const validated = sanitizeConfig(parsed);
      if (!validated) throw new Error('Invalid config');
      await migrateConfigPhotos(validated);
      config = validated;
      editorPath = Object.keys(config.categories).length ? [Object.values(config.categories)[0].id] : [];
      currentPath = [];
      await deleteUnreferencedPhotos();
      save();
      renderEditor();
      refresh();
      alert('Налаштування успішно імпортовано.');
    } catch (err) {
      console.error(err);
      alert('Файл налаштувань пошкоджений або має неправильний формат.');
    } finally {
      t.value = '';
    }
  }
});

editor.addEventListener('click', async e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;

  const action = b.dataset.action;
  const node = editorCurrentNode();

  if (action === 'close') {
    closeEditor();
    return;
  }

  if (action === 'editor-back') {
    editorPath.pop();
    renderEditor();
    return;
  }

  if (action === 'open-node') {
    const child = findNode(b.dataset.nodeId);
    if (child) {
      editorPath.push(child.id);
      renderEditor();
    }
    return;
  }

  if (action === 'add-root') {
    let name = 'Нова кнопка';
    let i = 2;
    while (config.categories[name]) name = 'Нова кнопка ' + i++;
    config.categories[name] = {
      id: makeNodeId(),
      label: '',
      icon: '',
      layout: 'list',
      data: Object.fromEntries(config.fields.map(f => [f, ''])),
      images: [],
      children: []
    };
    editorPath = [config.categories[name].id];
    save();
    renderEditor();
    return;
  }

  if (action === 'delete-root' || action === 'delete-node') {
    if (!confirm('Видалити цю кнопку та всі її вкладені дані?')) return;

    if (editorPath.length === 1) {
      const key = Object.keys(config.categories).find(k => config.categories[k].id === editorPath[0]);
      if (key) delete config.categories[key];
      editorPath = [];
    } else {
      const parent = getParentByPath(editorPath);
      if (parent) parent.children = parent.children.filter(x => x.id !== editorPath.at(-1));
      editorPath.pop();
    }

    save();
    await deleteUnreferencedPhotos();
    renderEditor();
    refresh();
    return;
  }

  if (action === 'add-child') {
    if (!node) return;
    const target = effectiveNode(node);
    target.children ||= [];
    target.children.push({
      id: makeNodeId(),
      label: 'Нова підкнопка',
      icon: '',
      layout: 'list',
      data: Object.fromEntries(config.fields.map(f => [f, ''])),
      images: [],
      children: []
    });
    save();
    renderEditor();
    return;
  }

  if (['edit-photo', 'move-photo-up', 'move-photo-down', 'remove-photo'].includes(action)) {
    const arr = getImages(b.dataset.nodeId);
    const i = Number(b.dataset.photoIndex);
    if (!arr[i]) return;

    if (action === 'edit-photo') {
      const edited = await openImageCropper(await loadPhotoObjectUrl(arr[i].src), arr[i].width || 100);
      if (edited) arr[i] = { src: await storePhotoDataURL(edited.src), width: edited.width };
    }

    if (action === 'move-photo-up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
    if (action === 'move-photo-down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
    if (action === 'remove-photo') arr.splice(i, 1);

    save();
    if (action === 'remove-photo' || action === 'edit-photo') await deleteUnreferencedPhotos();
    renderEditor();
    return;
  }

  if (action === 'add-field') {
    let name = 'Нове поле';
    let i = 2;
    while (config.fields.includes(name)) name = 'Нове поле ' + i++;
    config.fields.push(name);
    allNodes().forEach(({ node }) => node.data[name] = '');
    save();
    renderEditor();
    return;
  }

  if (action === 'delete-field') {
    const i = Number(b.dataset.index);
    const name = config.fields[i];
    if (config.fields.length === 1) {
      alert('Має залишитися хоча б одне поле.');
      return;
    }
    if (confirm(`Видалити поле «${name}» з усіх таблиць?`)) {
      config.fields.splice(i, 1);
      allNodes().forEach(({ node }) => delete node.data[name]);
      save();
      renderEditor();
    }
    return;
  }

  if (action === 'export') {
    try {
      const exported = await makeExportConfig();
      const blob = new Blob([JSON.stringify(exported, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = el('a', { href: url, download: 'tarif20-off-settings.json' });
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error(err);
      alert('Не вдалося експортувати налаштування з фотографіями.');
    }
  }
});

resetBtn.addEventListener('click', () => {
  if (currentPath.length > 1) currentPath.pop();
  else currentPath = [];
  renderCurrentLevel();
});

function openEditor() {
  editor.classList.add('open');
  editor.setAttribute('aria-hidden', 'false');
  renderEditor();
}

function closeEditor() {
  editor.classList.remove('open');
  editor.setAttribute('aria-hidden', 'true');
  save();
  refresh();
  updateTitle();
}

editBtn.addEventListener('click', () => editor.classList.contains('open') ? closeEditor() : openEditor());

(async () => {
  const original = clone(config);
  try {
    await migrateConfigPhotos(config);
    save();
    if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  } catch (err) {
    config = original;
    console.error('Photo storage initialization failed:', err);
    alert('Не вдалося ініціалізувати IndexedDB. Перевірте підтримку IndexedDB та повторіть спробу.');
  }
  updateTitle();
  resetView();
})();

if ('serviceWorker' in navigator) {
  let updatePromptShown = false;
  let reloadingForUpdate = false;
  let currentRegistration = null;

  const promptForUpdate = registration => {
    if (!registration?.waiting || updatePromptShown) return;
    updatePromptShown = true;
    if (confirm('Доступна нова версія. Оновити сторінку?')) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
  };

  navigator.serviceWorker.addEventListener('message', event => {
    if (event.data?.type === 'NEW_VERSION_AVAILABLE') promptForUpdate(currentRegistration);
  });

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!reloadingForUpdate) {
      reloadingForUpdate = true;
      location.reload();
    }
  });

  navigator.serviceWorker.register('./service-worker.js').then(reg => {
    currentRegistration = reg;
    if (reg.waiting) promptForUpdate(reg);

    reg.addEventListener('updatefound', () => {
      const installing = reg.installing;
      if (!installing) return;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'installed' && navigator.serviceWorker.controller) promptForUpdate(reg);
      });
    });
  }).catch(err => console.warn('Service worker:', err));
}
