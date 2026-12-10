'use strict';

export const STORAGE_KEY = 'tarif20-off-editor-v2';

export const DEFAULT_FIELDS = [
  'Name',
  'Kostenträger-Nr.',
  'Kostenträger - Name / Ort',
  'Von Objekt / Ort',
  'Nach Objekt / Ort',
  'Zusatzfeld',
  'Tarif',
  'Statistik',
  'Zusatztext für Rechnung'
];

export const DEFAULT_CATEGORIES = {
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

export const clone = value =>
  JSON.parse(JSON.stringify(value));

export function makeNodeId() {
  return window.crypto?.randomUUID?.() ||
    ('node-' + Date.now().toString(36) + '-' +
      Math.random().toString(36).slice(2));
}

export function normalizeImages(node) {
  if (!node || typeof node !== 'object') return [];

  if (Array.isArray(node.images)) {
    node.images = node.images
      .filter(item =>
        item &&
        (typeof item === 'string' || typeof item.src === 'string')
      )
      .map(item =>
        typeof item === 'string'
          ? { src: item, width: 100 }
          : {
              ...item,
              src: item.src,
              width: Math.min(
                100,
                Math.max(20, Number(item.width) || 100)
              )
            }
      );
  } else {
    node.images = [];
  }

  if (typeof node.image === 'string' && node.image) {
    node.images.unshift({ src: node.image, width: 100 });
    delete node.image;
  }

  return node.images;
}

export function sanitizeConfig(raw) {
  const isObject = value =>
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value);

  if (!isObject(raw) || !isObject(raw.categories)) return null;

  const fields = Array.isArray(raw.fields)
    ? [...new Set(
        raw.fields
          .filter(value => typeof value === 'string')
          .map(value => value.trim())
          .filter(Boolean)
      )]
    : [...DEFAULT_FIELDS];

  if (!fields.length) return null;

  const usedIds = new Set();

  function normalizeNode(source, isRoot = false) {
    if (!isObject(source)) return null;

    const sourceData = isObject(source.data) ? source.data : source;
    const data = {};

    fields.forEach(field => {
      data[field] = sourceData[field] == null
        ? ''
        : String(sourceData[field]);
    });

    let id = typeof source.id === 'string' && source.id
      ? source.id
      : makeNodeId();

    while (usedIds.has(id)) id = makeNodeId();
    usedIds.add(id);

    const node = {
      id,
      label: isRoot
        ? ''
        : (typeof source.label === 'string' ? source.label : ''),
      icon: typeof source.icon === 'string' ? source.icon : '',
      layout: ['list', 'grid2', 'grid3'].includes(source.layout)
        ? source.layout
        : 'list',
      data,
      images: normalizeImages(source),
      children: []
    };

    if (
      typeof source.vehicleRef === 'string' &&
      source.vehicleRef.trim()
    ) {
      node.vehicleRef = source.vehicleRef.trim();
    }

    // Новий формат children має перевагу над старим subOptions.
    const children = Array.isArray(source.children)
      ? source.children
      : Array.isArray(source.subOptions)
        ? source.subOptions
        : [];

    node.children = children
      .map(child => normalizeNode(child))
      .filter(Boolean);

    return node;
  }

  const categories = {};

  Object.entries(raw.categories).forEach(([name, value]) => {
    if (!name.trim() || !isObject(value)) return;

    const node = normalizeNode(value, true);
    if (node) categories[name] = node;
  });

  if (!Object.keys(categories).length) return null;

  return {
    title: typeof raw.title === 'string'
      ? raw.title
      : 'Tarif Auswahl',

    resetLabel: typeof raw.resetLabel === 'string'
      ? raw.resetLabel
      : 'Zurück',

    editLabel: typeof raw.editLabel === 'string'
      ? raw.editLabel
      : 'Редагувати',

    fields,
    categories
  };
}

export function makeDefault() {
  return sanitizeConfig({
    title: 'Tarif Auswahl',
    resetLabel: 'Zurück',
    editLabel: 'Редагувати',
    fields: [...DEFAULT_FIELDS],
    categories: clone(DEFAULT_CATEGORIES)
  });
}

export function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw) {
      const valid = sanitizeConfig(JSON.parse(raw));
      if (valid) return valid;
    }
  } catch (error) {
    console.warn('Config load failed:', error);
  }

  return makeDefault();
}

export let config = loadConfig();

export function setConfig(nextConfig) {
  const valid = sanitizeConfig(nextConfig);
  if (!valid) throw new Error('Invalid configuration');
  config = valid;
  return config;
}

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch (error) {
    console.error('Config save failed:', error);
    alert(
      'Не вдалося зберегти налаштування. ' +
      'Можливо, сховище переповнене.'
    );
    return false;
  }
}