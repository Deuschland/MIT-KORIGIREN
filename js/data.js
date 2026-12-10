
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

// Пошук вузла для відображення.
// Якщо поточна кнопка прив'язана до автомобіля,
// наступний рівень шукається серед дочірніх кнопок автомобіля.
export function getDisplayNodeByPath(path) {
  if (!path?.length) return null;

  let node = Object.values(config.categories)
    .find(item => item.id === path[0]) || null;

  for (let i = 1; node && i < path.length; i++) {
    const displayParent = effectiveNode(node);

    node = (displayParent.children || [])
      .find(child => child.id === path[i]) || null;
  }

  return node;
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
// показуємо ті самі дані, що й при виборі цього авто
// в категорії AUTO.
//
// Якщо вибрано дочірню кнопку прив'язаного авто,
// додаємо дані автомобіля та дані цієї дочірньої кнопки.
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

  const lastNode = getDisplayNodeByPath(path);

  if (!lastNode) {
    return {
      entry,
      images,
      node: null
    };
  }

  const linkedVehicle = resolveVehicle(lastNode);

  // Якщо остання кнопка безпосередньо прив'язана до авто,
  // відтворюємо дані кореня AUTO та вибраного автомобіля.
  if (linkedVehicle) {
    const autoEntry = Object.entries(config.categories)
      .find(([name]) =>
        name.trim().toLocaleUpperCase('de') === 'AUTO'
      );

    const autoRoot = autoEntry?.[1];

    if (autoRoot && autoRoot.children?.length) {
      Object.assign(entry, autoRoot.data || {});
      images.push(...(autoRoot.images || []));
    }

    Object.assign(entry, linkedVehicle.data || {});
    images.push(...(linkedVehicle.images || []));

    return {
      entry,
      images,
      node: linkedVehicle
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
