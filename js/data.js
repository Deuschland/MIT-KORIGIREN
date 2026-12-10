
'use strict';

import { config, makeNodeId } from './config.js';

export let currentPath = [];
export let editorPath = [];

export function setCurrentPath(path) {
  currentPath = [...path];
}

export function setEditorPath(path) {
  editorPath = [...path];
}

export function allNodes() {
  const result = [];

  function visit(node, parent = null, category = '') {
    result.push({ node, parent, category });

    (node.children || []).forEach(child => {
      visit(child, node, category);
    });
  }

  Object.entries(config.categories).forEach(([name, node]) => {
    visit(node, null, name);
  });

  return result;
}

export function findNode(id) {
  return allNodes().find(item => item.node.id === id)?.node || null;
}

export function findRootById(id) {
  return Object.entries(config.categories)
    .find(([, node]) => node.id === id) || null;
}

export function isTourRoot(name) {
  return String(name).trim().toLocaleLowerCase('de') === 'die touren';
}

export function isAutoNode(node) {
  if (!node) return false;

  const item = allNodes().find(entry => entry.node.id === node.id);

  return item?.category?.trim().toLocaleUpperCase('de') === 'AUTO';
}

export function getVehicles() {
  const entry = Object.entries(config.categories)
    .find(([name]) =>
      name.trim().toLocaleUpperCase('de') === 'AUTO'
    );

  if (!entry) return [];

  const root = entry[1];

  return root.children?.length
    ? root.children
    : [root];
}

export function vehicleDisplayName(vehicle) {
  return vehicle.label ||
    vehicle.data?.Name ||
    vehicle.data?.['Kostenträger - Name / Ort'] ||
    vehicle.data?.['Kostenträger-Nr.'] ||
    'Авто';
}

export function resolveVehicle(node) {
  if (!node?.vehicleRef) return null;

  // Вузли категорії AUTO не можуть бути прив'язані до автомобіля.
  if (isAutoNode(node)) return null;

  const vehicle = findNode(node.vehicleRef);

  if (!vehicle) return null;

  // Захист від прив'язки вузла до самого себе.
  if (vehicle.id === node.id) return null;

  // Дозволяємо прив'язувати тільки вузли зі списку AUTO.
  if (!getVehicles().some(item => item.id === vehicle.id)) {
    return null;
  }

  return vehicle;
}

// Використовується для відображення даних прив'язаного автомобіля.
// Не використовувати для зміни реальної структури дерева.
export function effectiveNode(node) {
  return resolveVehicle(node) || node;
}

// Назва кнопки з урахуванням прив'язаного автомобіля.
export function nodeTitle(node, fallback = 'Кнопка') {
  if (!node) return fallback;

  const base = node.label || node.data?.Name || fallback;
  const vehicle = resolveVehicle(node);

  if (!vehicle) return base;

  return `${base} ${vehicleDisplayName(vehicle)}`;
}

// Пошук вузла за шляхом для звичайної структури дерева.
// Ця функція не переходить за vehicleRef.
export function getNodeByPath(path) {
  if (!path?.length) return null;

  let node = Object.values(config.categories)
    .find(item => item.id === path[0]) || null;

  for (let i = 1; node && i < path.length; i++) {
    node = (node.children || [])
      .find(child => child.id === path[i]) || null;
  }

  return node;
}

// Повертає вузол для відображення та контекст прив'язаного автомобіля.
// vehiclePathIndex — індекс вузла в path, на якому встановлено vehicleRef.
// nodes — послідовність вузлів, включно з віртуальними дочірніми вузлами авто.
export function getDisplayContextByPath(path) {
  if (!path?.length) {
    return {
      node: null,
      linkedVehicle: null,
      vehiclePathIndex: -1,
      nodes: []
    };
  }

  let node = Object.values(config.categories)
    .find(item => item.id === path[0]) || null;

  if (!node) {
    return {
      node: null,
      linkedVehicle: null,
      vehiclePathIndex: -1,
      nodes: []
    };
  }

  const nodes = [node];
  let linkedVehicle = null;
  let vehiclePathIndex = -1;

  for (let i = 1; i < path.length; i++) {
    const directVehicle = resolveVehicle(node);

    if (directVehicle) {
      linkedVehicle = directVehicle;
      vehiclePathIndex = i - 1;
    }

    const displayParent = directVehicle || node;

    node = (displayParent.children || [])
      .find(child => child.id === path[i]) || null;

    if (!node) {
      return {
        node: null,
        linkedVehicle: null,
        vehiclePathIndex: -1,
        nodes: []
      };
    }

    nodes.push(node);
  }

  // Важливо перевірити також останній вузол шляху:
  // він може бути безпосередньо прив'язаний до автомобіля.
  const finalVehicle = resolveVehicle(node);

  if (finalVehicle) {
    linkedVehicle = finalVehicle;
    vehiclePathIndex = path.length - 1;
  }

  return {
    node,
    linkedVehicle,
    vehiclePathIndex,
    nodes
  };
}

// Пошук вузла для відображення.
// Якщо поточна кнопка прив'язана до автомобіля,
// наступний рівень шукається серед дочірніх кнопок автомобіля.
export function getDisplayNodeByPath(path) {
  return getDisplayContextByPath(path).node;
}

export function getParentByPath(path) {
  if (!path || path.length < 2) return null;

  return getNodeByPath(path.slice(0, -1));
}

export function getRootNameById(id) {
  return findRootById(id)?.[0] || '';
}

// Формує дані та фотографії для відображення.
//
// Якщо остання кнопка безпосередньо прив'язана до авто,
// показуємо дані кореня AUTO (якщо він містить список авто)
// та вибраного автомобіля.
//
// Якщо відкрито дочірню кнопку прив'язаного автомобіля,
// додаємо також дані всіх дочірніх вузлів на поточному шляху.
// Реальне дерево при цьому не змінюється.
export function mergedEntry(path) {
  const entry = {};
  const images = [];

  if (!path?.length) {
    return {
      entry,
      images,
      node: null
    };
  }

  const context = getDisplayContextByPath(path);
  const lastNode = context.node;

  if (!lastNode) {
    return {
      entry,
      images,
      node: null
    };
  }

  if (context.linkedVehicle) {
    const autoEntry = Object.entries(config.categories)
      .find(([name]) =>
        name.trim().toLocaleUpperCase('de') === 'AUTO'
      );

    const autoRoot = autoEntry?.[1];

    // Дані кореня AUTO додаються лише тоді,
    // коли автомобілі представлені його дочірніми вузлами.
    if (autoRoot && autoRoot.children?.length) {
      Object.assign(entry, autoRoot.data || {});
      images.push(...(autoRoot.images || []));
    }

    // Дані прив'язаного автомобіля.
    Object.assign(entry, context.linkedVehicle.data || {});
    images.push(...(context.linkedVehicle.images || []));

    // Дані дочірніх кнопок автомобіля на поточному шляху.
    for (
      let i = context.vehiclePathIndex + 1;
      i < context.nodes.length;
      i++
    ) {
      const child = context.nodes[i];

      Object.assign(entry, child.data || {});
      images.push(...(child.images || []));
    }

    return {
      entry,
      images,
      node: lastNode === context.nodes[context.vehiclePathIndex]
        ? context.linkedVehicle
        : lastNode
    };
  }

  // Звичайне відображення шляху.
  // На кожному рівні враховується прив'язаний автомобіль.
  for (let i = 0; i < path.length; i++) {
    const node = getDisplayNodeByPath(path.slice(0, i + 1));

    if (!node) continue;

    const actual = effectiveNode(node);

    Object.assign(entry, actual.data || {});
    images.push(...(actual.images || []));
  }

  return {
    entry,
    images,
    node: effectiveNode(lastNode)
  };
}

export function renameFieldEverywhere(oldName, newName) {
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

export function makeEmptyNode(label = 'Нова підкнопка', fields = []) {
  return {
    id: makeNodeId(),
    label,
    icon: '',
    layout: 'list',
    data: Object.fromEntries(fields.map(field => [field, ''])),
    images: [],
    children: []
  };
}

export function reorderChildren(parent, index, direction) {
  if (!parent?.children) return false;

  const target = index + direction;

  if (target < 0 || target >= parent.children.length) {
    return false;
  }

  [parent.children[index], parent.children[target]] =
    [parent.children[target], parent.children[index]];

  return true;
}

export function reorderRoots(id, direction) {
  const entries = Object.entries(config.categories);
  const index = entries.findIndex(([, node]) => node.id === id);

  if (index < 0) return false;

  const target = index + direction;

  if (target < 0 || target >= entries.length) return false;

  [entries[index], entries[target]] =
    [entries[target], entries[index]];

  config.categories = Object.fromEntries(entries);
  return true;
}

export function deleteNodeByPath(path) {
  if (!path?.length) return false;

  if (path.length === 1) {
    const entry = findRootById(path[0]);
    if (!entry) return false;

    delete config.categories[entry[0]];
    return true;
  }

  const parent = getParentByPath(path);
  if (!parent) return false;

  parent.children = (parent.children || [])
    .filter(node => node.id !== path[path.length - 1]);

  return true;
}

export function addChild(parent, fields) {
  if (!parent) return null;

  parent.children ||= [];

  const child = makeEmptyNode('Нова підкнопка', fields);
  parent.children.push(child);

  return child;
}
