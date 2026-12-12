```javascript
'use strict';

export const STORAGE_KEY = 'tarif20-off-editor-v3';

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

const emptyData = () => Object.fromEntries(DEFAULT_FIELDS.map(field => [field, '']));

function makeNode(id, label, options = {}) {
  return {
    id,
    label,
    icon: options.icon || '',
    layout: options.layout || 'list',
    data: { ...emptyData(), ...(options.data || {}) },
    images: [],
    children: options.children || [],
    ...(options.vehicleRef ? { vehicleRef: options.vehicleRef } : {})
  };
}

// Для кожного автомобіля створюється точний вкладений ланцюжок:
// Автомобіль → Passwort Auto → Passwort Fahrer → Daten.
function makeVehicle(id, number, legacyIds = {}) {
  const passwordAuto = makeNode(
    legacyIds.passwordAuto || `auto-${number}-password-auto`,
    'Passwort Auto',
    {
      children: [
        makeNode(
          legacyIds.passwordDriver || `auto-${number}-password-driver`,
          'Passwort Fahrer',
          {
            children: [
              makeNode(
                legacyIds.data || `auto-${number}-data`,
                'Daten'
              )
            ]
          }
        )
      ]
    }
  );

  return makeNode(id, number, {
    children: [passwordAuto]
  });
}

const AUTO = {
  id: '7d57a4bc-7194-4fb6-9926-5cb6f4ed72f4',
  label: '',
  icon: 'fa-user',
  layout: 'grid2',
  data: emptyData(),
  images: [],
  children: [
    makeVehicle('478bdab0-a406-44f9-8175-9714f9fac3bc', '8600'),

    makeVehicle(
      '1e35b899-071d-4c79-91e4-424dd54e74bf',
      '8601',
      {
        passwordAuto: 'a81ff9a7-2478-4178-8d8e-10e9437e2688',
        passwordDriver: '374a6d11-1cf4-4c5b-a58f-bb13319462c2',
        data: 'daff5d6b-218f-4839-b1e8-019bb28ba95e'
      }
    ),

    makeVehicle('2d5929b9-0a52-4944-ae99-fce79f107e92', '8602'),
    makeVehicle('311e468e-656c-4c90-b8ad-ed6faf1407a8', '8603'),
    makeVehicle('0bd49f4a-4fd5-4046-b800-bd07d3d41a24', '8604'),
    makeVehicle('192e6fe1-7f90-4ef6-bd64-0d2fd674b491', '8605'),
    makeVehicle('efa7d93e-79aa-433a-bb5b-89fd05e07e9a', '8606'),
    makeVehicle('c18b0d75-20be-4452-aa5b-135df4125040', '8608'),
    makeVehicle('a5cb2377-1fac-418c-865b-4b4c5746f35e', '8609'),
    makeVehicle('e679bc62-56af-4d23-bf6f-566bdc685c31', '8611'),
    makeVehicle('b291509d-a4ea-4d44-873c-63b512849c79', '8615'),
    makeVehicle('d9f114e4-831f-494a-aa28-cd9aae0c5619', '8617'),
    makeVehicle('d146c39f-1197-4d81-8739-9d90639db704', '8699'),
    makeVehicle('40bc7ea1-f2f0-4f7d-a6ec-e92bf863cefc', '502'),
    makeVehicle('1582ac97-2d05-4b56-8a63-f94c9db56a37', '503')
  ]
};

const tourData = {
  'Kostenträger-Nr.': '3491',
  'Kostenträger - Name / Ort': 'SCHMIEDER KLINIK',
  'Von Objekt / Ort': 'SCHM. GAILINGEN',
  'Nach Objekt / Ort': 'SCHM. ALLENSBACH / MRT'
};

const blankTour = (id, label, options = {}) =>
  makeNode(id, label, options);

const TOUREN = {
  id: 'b75b2d3b-7240-497c-9b39-7e9906af4c23',
  label: '',
  icon: 'fa-hospital',
  layout: 'list',
  data: { ...emptyData(), ...tourData },
  images: [],
  children: [
    blankTour('da0d0ed7-503a-4ffc-b4c3-fdb0641370dd', 'B1 TOUR', {
      children: [
        blankTour('0fd61378-2e3a-49d7-b0ec-618a2d1a2fba', 'HIN', {
          vehicleRef: 'e679bc62-56af-4d23-bf6f-566bdc685c31'
        }),
        blankTour('6282877a-5749-4366-8841-59d21022e005', 'ZURÜCK', {
          vehicleRef: 'b291509d-a4ea-4d44-873c-63b512849c79'
        })
      ]
    }),
    blankTour('bd51371a-1673-4cd9-9307-4cbda130a28c', 'B2 TOUR', {
      icon: 'fa-person-walking',
      children: [
        blankTour('4dfd0f7b-1424-4f90-ac59-cfb100a92036', 'HIN', {
          vehicleRef: 'b291509d-a4ea-4d44-873c-63b512849c79'
        }),
        blankTour('3d4ca497-8ae7-4884-a740-2073e8164d79', 'ZURÜCK', {
          vehicleRef: 'e679bc62-56af-4d23-bf6f-566bdc685c31'
        })
      ]
    }),
    blankTour('c2488a74-3e7e-4e27-838b-1fd81601a44d', 'B3 TOUR', {
      icon: 'fa-wheelchair-move',
      data: { Tarif: '9711' },
      vehicleRef: '478bdab0-a406-44f9-8175-9714f9fac3bc'
    }),
    blankTour('3e46c469-9b0d-40cd-984c-93735a2663f3', 'B4 TOUR', {
      vehicleRef: 'd9f114e4-831f-494a-aa28-cd9aae0c5619'
    }),
    blankTour('1599b757-3804-44e9-8e10-c6b303f23365', 'B5 TOUR', {
      vehicleRef: 'd146c39f-1197-4d81-8739-9d90639db704'
    }),
    blankTour('e830e2a2-59be-40dc-8ae5-90f92e07345f', 'SPAW'),
    blankTour('4f5042f6-6c64-448b-89c4-2bd30bcda29b', 'L.B.', {
      vehicleRef: '192e6fe1-7f90-4ef6-bd64-0d2fd674b491'
    }),
    blankTour('b89ee888-1c85-4f58-86d8-6ee69dfaba79', 'SB HAUSHERREN', {
      vehicleRef: '1582ac97-2d05-4b56-8a63-f94c9db56a37'
    }),
    blankTour('3c2e59dd-ccc3-49f9-9be8-14fd1516bd78', 'SB RATOLDUS / TEGGINGER', {
      vehicleRef: '40bc7ea1-f2f0-4f7d-a6ec-e92bf863cefc'
    }),
    blankTour('a7fdd59e-1f9e-40ea-b15b-fad8e0163c80', 'TAGESPFLEGE TOUR 1', {
      vehicleRef: '0bd49f4a-4fd5-4046-b800-bd07d3d41a24'
    }),
    blankTour('33b6a05f-35c4-43cb-a954-024b013773ec', 'TAGESPFLEGE TOUR 2', {
      vehicleRef: '311e468e-656c-4c90-b8ad-ed6faf1407a8'
    }),
    blankTour('16e8cfb1-3eb9-414b-9c94-501a79600569', 'APO', {
      vehicleRef: 'd146c39f-1197-4d81-8739-9d90639db704'
    }),
    blankTour('97af580a-d218-44ed-b9fc-f1b9463b313a', 'SCHMIEDER', {
      vehicleRef: '1e35b899-071d-4c79-91e4-424dd54e74bf'
    }),
    blankTour('cbcfa986-1b51-43a7-9b70-1ef19045d2b6', 'LUISENTOUR', {
      vehicleRef: 'c18b0d75-20be-4452-aa5b-135df4125040'
    })
  ]
};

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
  },

  "AUTO": AUTO,
  "die TOUREN": TOUREN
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
