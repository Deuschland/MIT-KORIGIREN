
'use strict';

import {
  config,
  save,
  makeNodeId,
  normalizeImages,
  setConfig,
  sanitizeConfig
} from './config.js';

import {
  currentPath,
  editorPath,
  setCurrentPath,
  setEditorPath,
  allNodes,
  findNode,
  findRootById,
  getNodeByPath,
  getDisplayNodeByPath,
  getParentByPath,
  getRootNameById,
  effectiveNode,
  resolveVehicle,
  nodeTitle,
  isTourRoot,
  isAutoNode,
  getVehicles,
  vehicleDisplayName,
  makeEmptyNode,
  reorderChildren,
  reorderRoots,
  deleteNodeByPath,
  renameFieldEverywhere
} from './data.js';

import {
  photoDisplaySrc,
  storePhotoDataURL,
  loadPhotoObjectUrl,
  fileToDataURL,
  openImageCropper,
  makeExportConfig,
  migrateConfigPhotos,
  deleteUnreferencedPhotos
} from './photos.js';

let editor;
let callbacks = {};

function el(tag, attrs = {}, text) {
  const node = document.createElement(tag);

  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'class') {
      node.className = value;
    } else if (key === 'dataset') {
      Object.assign(node.dataset, value);
    } else {
      node.setAttribute(key, value);
    }
  });

  if (text !== undefined) node.textContent = text;

  return node;
}

function field(label, value, attrs = {}) {
  const wrap = el('label', {
    class: 'editor-field'
  });

  wrap.append(el('span', {}, label));

  const input = el('input', {
    type: 'text'
  });

  input.value = value ?? '';

  Object.entries(attrs).forEach(([key, val]) => {
    input.dataset[key] = val;
  });

  wrap.append(input);

  return wrap;
}

function button(text, action, extra = {}) {
  const node = el('button', {
    type: 'button'
  }, text);

  node.dataset.action = action;

  Object.entries(extra).forEach(([key, value]) => {
    if (key === 'class') {
      node.className = value;
    } else {
      node.dataset[key] = value;
    }
  });

  return node;
}

function section(title) {
  const node = el('section', {
    class: 'editor-section'
  });

  node.append(el('h3', {}, title));

  return node;
}

// Повертає вузол для редактора з урахуванням віртуального шляху
// через vehicleRef. Сам вузол залишається реальним об'єктом дерева.
function editorCurrentNode() {
  return editorPath.length
    ? getDisplayNodeByPath(editorPath)
    : null;
}

function currentRootEntry() {
  return editorPath.length
    ? findRootById(editorPath[0])
    : null;
}

function getImages(nodeId) {
  const node = findNode(nodeId);
  return node ? normalizeImages(node) : [];
}

// Видалення за ID реального вузла.
// Потрібне для віртуального шляху до дочірньої кнопки AUTO,
// яка не є фізичною дочірньою кнопкою TOUR.
function deleteEditorNode(path) {
  if (!path?.length) return false;

  if (path.length === 1) {
    return deleteNodeByPath(path);
  }

  const targetId = path[path.length - 1];

  const parentEntry = allNodes().find(({ node }) =>
    (node.children || []).some(child => child.id === targetId)
  );

  if (!parentEntry) return false;

  parentEntry.node.children = (parentEntry.node.children || [])
    .filter(child => child.id !== targetId);

  return true;
}

function photoManager(images, nodeId) {
  const box = el('div', {
    class: 'photo-manager'
  });

  box.append(
    el('h4', {}, 'Фотографії під таблицею')
  );

  const addLabel = el('label', {
    class: 'import-button'
  }, '＋ Додати фото (можна вибрати кілька)');

  const input = el('input', {
    type: 'file',
    accept: 'image/*',
    multiple: 'multiple'
  });

  input.dataset.addPhotos = '1';
  input.dataset.nodeId = nodeId;

  addLabel.append(input);
  box.append(addLabel);

  const list = el('div', {
    class: 'photo-list'
  });

  if (!images.length) {
    list.append(
      el('p', { class: 'muted' }, 'Фото ще не додано.')
    );
  }

  images.forEach((image, index) => {
    const item = el('div', {
      class: 'photo-item'
    });

    const thumb = el('img', {
      src: photoDisplaySrc(image.src),
      alt: 'Фото ' + (index + 1)
    });

    item.append(thumb);

    const controls = el('div', {
      class: 'photo-item-controls'
    });

    const size = el('div', {
      class: 'photo-size-row'
    });

    size.append(el('span', {}, 'Розмір:'));

    const range = el('input', {
      type: 'range',
      min: '20',
      max: '100',
      step: '5',
      value: String(image.width || 100)
    });

    range.dataset.photoResize = String(index);
    range.dataset.nodeId = nodeId;

    const value = el(
      'span',
      {},
      (image.width || 100) + '%'
    );

    range.addEventListener('input', () => {
      image.width = Number(range.value);
      value.textContent = range.value + '%';
    });

    range.addEventListener('change', () => {
      image.width = Number(range.value);
      save();
    });

    size.append(range, value);
    controls.append(size);

    const actions = el('div', {
      class: 'photo-buttons-row'
    });

    [
      ['✂️ Редагувати', 'edit-photo'],
      ['↑', 'move-photo-up'],
      ['↓', 'move-photo-down'],
      ['Видалити', 'remove-photo']
    ].forEach(([label, action]) => {
      const control = button(label, action, {
        nodeId,
        photoIndex: String(index)
      });

      if (action === 'remove-photo') {
        control.classList.add('danger');
      }

      if (
        (action === 'move-photo-up' && index === 0) ||
        (
          action === 'move-photo-down' &&
          index === images.length - 1
        )
      ) {
        control.disabled = true;
      }

      actions.append(control);
    });

    controls.append(actions);
    item.append(controls);
    list.append(item);
  });

  box.append(list);

  return box;
}

function renderHeading() {
  const head = el('div', {
    class: 'editor-heading'
  });

  const group = el('div');

  group.append(
    el('h2', {}, 'Редактор додатка'),
    el(
      'p',
      { class: 'muted' },
      'Редагуються вибраний елемент і його безпосередні дочірні кнопки. Зміни зберігаються автоматично.'
    )
  );

  head.append(
    group,
    button('✕', 'close', {
      class: 'editor-close'
    })
  );

  editor.append(head);
}

function renderGeneralSettings() {
  const general = section('Загальні налаштування');
  const grid = el('div', {
    class: 'editor-grid'
  });

  grid.append(
    field('Назва додатка', config.title, {
      global: 'title'
    }),

    field('Текст кнопки «Назад»', config.resetLabel, {
      global: 'resetLabel'
    }),

    field('Текст кнопки редагування', config.editLabel, {
      global: 'editLabel'
    })
  );

  general.append(grid);
  editor.append(general);
}

function renderRootList() {
  const roots = Object.entries(config.categories);
  const rootSection = section('Основні кнопки');

  if (!roots.length) {
    rootSection.append(
      el('p', { class: 'muted' }, 'Категорій ще немає.')
    );
  }

  roots.forEach(([name, node], index) => {
    const line = el('div', {
      class: 'option-editor'
    });

    const row = el('div', {
      class: 'editor-section-title'
    });

    row.append(el('strong', {}, name));

    row.append(
      button('Відкрити →', 'open-root', {
        nodeId: node.id
      })
    );

    line.append(row);

    const controls = el('div', {
      class: 'photo-buttons-row'
    });

    controls.append(
      button('↑', 'move-root-up', {
        nodeId: node.id
      }),
      button('↓', 'move-root-down', {
        nodeId: node.id
      }),
      button('Видалити', 'delete-root-from-list', {
        nodeId: node.id,
        class: 'danger'
      })
    );

    controls.children[0].disabled = index === 0;
    controls.children[1].disabled = index === roots.length - 1;

    line.append(controls);

    line.append(
      field('Назва категорії', name, {
        rootLabel: node.id
      })
    );

    rootSection.append(line);
  });

  rootSection.append(
    button('＋ Додати основну кнопку', 'add-root')
  );

  editor.append(rootSection);
}

// Повертає шлях до реального вузла автомобіля в категорії AUTO.
function getVehicleEditorPath(vehicleId) {
  const autoEntry = Object.entries(config.categories)
    .find(([name]) =>
      name.trim().toLocaleUpperCase('de') === 'AUTO'
    );

  if (!autoEntry) return null;

  const autoRoot = autoEntry[1];

  if (autoRoot.id === vehicleId) {
    return [autoRoot.id];
  }

  const vehicle = (autoRoot.children || [])
    .find(child => child.id === vehicleId);

  if (vehicle) {
    return [autoRoot.id, vehicle.id];
  }

  return null;
}

// Селектор автомобіля для конкретного вузла.
function createVehicleSelect(targetNode, labelText = 'Прив’язаний автомобіль') {
  const vehicleField = el('label', {
    class: 'editor-field'
  });

  vehicleField.append(
    el('span', {}, labelText)
  );

  const select = el('select');

  select.dataset.vehicleNode = targetNode.id;

  select.append(
    el('option', { value: '' }, '— Не прив’язувати —')
  );

  const vehicles = getVehicles();

  vehicles.forEach(vehicle => {
    const option = el(
      'option',
      { value: vehicle.id },
      vehicleDisplayName(vehicle)
    );

    if (targetNode.vehicleRef === vehicle.id) {
      option.selected = true;
    }

    select.append(option);
  });

  if (
    targetNode.vehicleRef &&
    !vehicles.some(vehicle =>
      vehicle.id === targetNode.vehicleRef
    )
  ) {
    select.value = '';
  }

  vehicleField.append(select);

  return vehicleField;
}

function renderSelectedNode() {
  const node = editorCurrentNode();

  if (!node) return;

  const rootEntry = currentRootEntry();
  const rootName = rootEntry?.[0] || '';

  const linkedVehicle = resolveVehicle(node);

  // Дані таблиці та фотографії беруться з прив'язаного авто.
  // Власні іконка та layout залишаються налаштуваннями поточного вузла.
  const contentNode = linkedVehicle || node;

  const current = section(
    editorPath.length === 1
      ? 'Вибрана основна кнопка'
      : 'Вибрана вкладена кнопка'
  );

  const titleRow = el('div', {
    class: 'editor-section-title'
  });

  if (editorPath.length > 1) {
    titleRow.append(
      button('← Назад у редакторі', 'editor-back')
    );
  } else {
    titleRow.append(
      button('← До списку основних кнопок', 'editor-home')
    );
  }

  titleRow.append(
    el(
      'span',
      { class: 'muted' },
      `Рівень вкладеності: ${editorPath.length}`
    )
  );

  current.append(titleRow);

  const grid = el('div', {
    class: 'editor-grid'
  });

  if (editorPath.length === 1) {
    grid.append(
      field('Назва кнопки', rootName, {
        nodeLabel: node.id
      })
    );
  } else {
    grid.append(
      field('Назва кнопки', node.label || '', {
        nodeLabel: node.id
      })
    );
  }

  // Іконка належить поточній кнопці, а не автомобілю.
  grid.append(
    field('Клас значка', node.icon || '', {
      nodeIcon: node.id
    })
  );

  const layoutWrap = el('label', {
    class: 'editor-field'
  });

  layoutWrap.append(
    el('span', {}, 'Режим дочірніх кнопок')
  );

  const layout = el('select');

  layout.dataset.nodeLayout = node.id;

  [
    ['list', '1 колонка'],
    ['grid2', '2 колонки'],
    ['grid3', '3 колонки']
  ].forEach(([value, label]) => {
    layout.append(el('option', { value }, label));
  });

  layout.value = node.layout || 'list';

  layoutWrap.append(layout);
  grid.append(layoutWrap);

  // Селектор усередині картки прив'язаного вузла.
  if (
    linkedVehicle &&
    isTourRoot(rootName) &&
    (editorPath.length === 2 || editorPath.length === 3)
  ) {
    grid.append(
      createVehicleSelect(node)
    );
  }

  current.append(grid);

  if (linkedVehicle) {
    const infoBox = el('div', {
      class: 'option-editor'
    });

    const infoRow = el('div', {
      class: 'editor-section-title'
    });

    infoRow.append(
      el(
        'span',
        { class: 'muted' },
        `Поля таблиці та фотографії нижче належать автомобілю «${vehicleDisplayName(linkedVehicle)}». Власні назва, іконка та структура цієї кнопки зберігаються окремо.`
      ),
      button('Перейти до авто в AUTO →', 'jump-to-vehicle', {
        vehicleId: linkedVehicle.id
      })
    );

    infoBox.append(infoRow);
    current.append(infoBox);
  }

  config.fields.forEach(name => {
    grid.append(
      field(
        name,
        contentNode.data?.[name] ?? '',
        {
          nodeField: contentNode.id,
          field: name
        }
      )
    );
  });

  current.append(
    photoManager(
      normalizeImages(contentNode),
      contentNode.id
    )
  );

  if (editorPath.length === 1) {
    current.append(
      button('Видалити основну кнопку', 'delete-current', {
        class: 'danger'
      })
    );
  } else {
    current.append(
      button('Видалити цю кнопку', 'delete-current', {
        class: 'danger'
      })
    );
  }

  editor.append(current);

  renderChildren(node, rootName);
}

// Окремо показує дерево дочірніх кнопок автомобіля.
// Воно лише для перегляду: жодні вузли не додаються до node.children.
function renderLinkedVehicleChildren(linkedVehicle) {
  const linkedSec = section(
    `Дочірні кнопки прив’язаного авто «${vehicleDisplayName(linkedVehicle)}»`
  );

  const topRow = el('div', {
    class: 'editor-section-title'
  });

  topRow.append(
    el(
      'span',
      { class: 'muted' },
      'Це реальні кнопки картки автомобіля. Вони не є дочірніми кнопками поточної TOUR.'
    ),
    button('Редагувати авто та його кнопки →', 'jump-to-vehicle', {
      vehicleId: linkedVehicle.id
    })
  );

  linkedSec.append(topRow);

  const vehicleChildren = linkedVehicle.children || [];

  if (!vehicleChildren.length) {
    linkedSec.append(
      el(
        'p',
        { class: 'muted' },
        'У цього автомобіля ще немає вкладених кнопок.'
      )
    );

    editor.append(linkedSec);
    return;
  }

  function appendVehicleTree(parent, depth = 0) {
    (parent.children || []).forEach(child => {
      const line = el('div', {
        class: 'option-editor'
      });

      if (depth > 0) {
        line.style.marginLeft = `${depth * 16}px`;
      }

      line.append(
        el('strong', {}, nodeTitle(child, 'Підкнопка авто'))
      );

      linkedSec.append(line);

      appendVehicleTree(child, depth + 1);
    });
  }

  appendVehicleTree(linkedVehicle);

  editor.append(linkedSec);
}

function renderChildren(node, rootName) {
  const linkedVehicle = resolveVehicle(node);

  // Інформаційний блок прив'язаного автомобіля.
  if (linkedVehicle) {
    renderLinkedVehicleChildren(linkedVehicle);
  }

  // Структуру завжди беремо з реального вузла.
  const children = node.children || [];

  const childrenSection = section(
    linkedVehicle
      ? 'Власні дочірні кнопки цієї підкнопки'
      : 'Безпосередні дочірні кнопки'
  );

  childrenSection.append(
    button('＋ Додати дочірню кнопку', 'add-child')
  );

  if (!children.length) {
    childrenSection.append(
      el('p', { class: 'muted' }, 'Дочірніх кнопок немає.')
    );
  }

  function appendVehicleSelect(line, targetNode) {
    line.append(
      createVehicleSelect(
        targetNode,
        'Автомобіль для цієї кнопки'
      )
    );
  }

  children.forEach((child, index) => {
    const line = el('div', {
      class: 'option-editor'
    });

    const row = el('div', {
      class: 'editor-section-title'
    });

    row.append(
      el('strong', {}, nodeTitle(child, 'Нова кнопка'))
    );

    row.append(
      button('Відкрити для редагування →', 'open-node', {
        nodeId: child.id
      })
    );

    line.append(row);

    line.append(
      field(
        'Назва підкнопки',
        child.label || '',
        {
          nodeLabel: child.id
        }
      )
    );

    const controls = el('div', {
      class: 'photo-buttons-row'
    });

    const up = button('↑', 'move-child-up', {
      nodeId: child.id
    });

    const down = button('↓', 'move-child-down', {
      nodeId: child.id
    });

    up.disabled = index === 0;
    down.disabled = index === children.length - 1;

    controls.append(
      up,
      down,
      button('Видалити', 'delete-child', {
        nodeId: child.id,
        class: 'danger'
      })
    );

    line.append(controls);

    if (isTourRoot(rootName)) {
      if (editorPath.length === 1) {
        if (!(child.children || []).length) {
          appendVehicleSelect(line, child);
        }
      } else if (editorPath.length === 2) {
        appendVehicleSelect(line, child);
      }
    }

    childrenSection.append(line);
  });

  editor.append(childrenSection);
}

function renderFieldsEditor() {
  const fieldsSection = section('Поля таблиці (рядки)');

  fieldsSection.append(
    el(
      'p',
      { class: 'muted' },
      'Назви полів застосовуються до всіх вузлів меню.'
    )
  );

  const list = el('div', {
    class: 'field-list'
  });

  config.fields.forEach((name, index) => {
    const line = el('div', {
      class: 'field-edit'
    });

    const input = el('input', {
      type: 'text'
    });

    input.value = name;
    input.dataset.fieldName = String(index);

    line.append(
      input,
      button('Видалити', 'delete-field', {
        index: String(index),
        class: 'danger small'
      })
    );

    list.append(line);
  });

  fieldsSection.append(
    list,
    button('＋ Додати поле', 'add-field')
  );

  editor.append(fieldsSection);
}

function renderFooter() {
  const footer = el('div', {
    class: 'editor-footer'
  });

  footer.append(
    button(
      'Готово — повернутися до додатка',
      'close',
      { class: 'primary-action' }
    ),

    button(
      'Експортувати налаштування',
      'export'
    )
  );

  const importLabel = el('label', {
    class: 'import-button'
  }, 'Імпортувати налаштування');

  const file = el('input', {
    type: 'file',
    accept: 'application/json'
  });

  file.id = 'import-config';

  importLabel.append(file);
  footer.append(importLabel);

  editor.append(footer);
}

export function renderEditor() {
  if (!editor) return;

  // Перевіряємо шлях з урахуванням віртуальних дочірніх вузлів авто.
  if (
    editorPath.length &&
    !getDisplayNodeByPath(editorPath)
  ) {
    setEditorPath([]);
  }

  editor.replaceChildren();

  renderHeading();
  renderGeneralSettings();

  if (!editorPath.length) {
    renderRootList();
  } else {
    renderSelectedNode();
  }

  renderFieldsEditor();
  renderFooter();

  callbacks.updateTitle?.();
}

function addRoot() {
  let name = 'Нова кнопка';
  let index = 2;

  while (config.categories[name]) {
    name = 'Нова кнопка ' + index++;
  }

  const node = makeEmptyNode('', config.fields);

  config.categories[name] = node;
  setEditorPath([node.id]);

  save();
  renderEditor();
}

function renameRoot(nodeId, newName) {
  const entry = findRootById(nodeId);

  if (!entry) return false;

  const [oldName, node] = entry;
  const name = newName.trim();

  if (!name || (name !== oldName && config.categories[name])) {
    alert('Назва порожня або вже використовується.');
    renderEditor();
    return false;
  }

  if (name !== oldName) {
    const entries = Object.entries(config.categories)
      .map(([key, value]) => [
        key === oldName ? name : key,
        value
      ]);

    config.categories = Object.fromEntries(entries);
  }

  return true;
}

async function importConfig(file) {
  try {
    const parsed = JSON.parse(await file.text());
    const validated = sanitizeConfig(parsed);

    if (!validated) {
      throw new Error('Invalid config');
    }

    await migrateConfigPhotos(validated);

    setConfig(validated);

    setEditorPath([]);
    setCurrentPath([]);

    await deleteUnreferencedPhotos();

    save();

    renderEditor();
    callbacks.refresh?.();

    alert('Налаштування успішно імпортовано.');
  } catch (error) {
    console.error(error);
    alert(
      'Файл налаштувань пошкоджений або має неправильний формат.'
    );
  }
}

async function handleChange(event) {
  const target = event.target;

  if (target.dataset.global) {
    config[target.dataset.global] = target.value;

    save();
    callbacks.updateTitle?.();

    return;
  }

  if (target.dataset.rootLabel) {
    renameRoot(
      target.dataset.rootLabel,
      target.value
    );

    save();
    renderEditor();
    callbacks.refresh?.();

    return;
  }

  if (target.dataset.nodeLabel) {
    const node = findNode(target.dataset.nodeLabel);

    if (!node) return;

    const rootEntry = findRootById(node.id);

    if (rootEntry) {
      renameRoot(node.id, target.value);
    } else {
      node.label = target.value.trim();
    }

    save();
    renderEditor();
    callbacks.refresh?.();

    return;
  }

  if (target.dataset.nodeIcon) {
    const node = findNode(target.dataset.nodeIcon);

    if (node) node.icon = target.value.trim();

    save();
    callbacks.refresh?.();

    return;
  }

  if (target.dataset.nodeLayout) {
    const node = findNode(target.dataset.nodeLayout);

    if (node) {
      node.layout = ['list', 'grid2', 'grid3'].includes(target.value)
        ? target.value
        : 'list';
    }

    save();
    callbacks.refresh?.();

    return;
  }

  if (target.dataset.nodeField !== undefined) {
    const node = findNode(target.dataset.nodeField);

    if (node) {
      node.data ||= {};
      node.data[target.dataset.field] = target.value;
    }

    save();

    return;
  }

  if (target.dataset.vehicleNode) {
    const node = findNode(target.dataset.vehicleNode);

    if (!node) return;

    if (target.value) {
      const vehicle = findNode(target.value);
      const vehicles = getVehicles();

      if (
        !isAutoNode(node) &&
        vehicle &&
        vehicles.some(item => item.id === vehicle.id) &&
        vehicle.id !== node.id
      ) {
        node.vehicleRef = vehicle.id;
      } else {
        delete node.vehicleRef;
      }
    } else {
      delete node.vehicleRef;
    }

    save();
    renderEditor();
    callbacks.refresh?.();

    return;
  }

  if (target.dataset.fieldName !== undefined) {
    const index = Number(target.dataset.fieldName);
    const oldName = config.fields[index];
    const newName = target.value.trim();

    if (
      !newName ||
      config.fields.some((value, i) =>
        value === newName && i !== index
      )
    ) {
      alert('Назва поля порожня або вже використовується.');
      renderEditor();
      return;
    }

    config.fields[index] = newName;

    renameFieldEverywhere(oldName, newName);

    save();
    renderEditor();

    return;
  }

  if (target.dataset.addPhotos) {
    const node = findNode(target.dataset.nodeId);
    if (!node) return;

    const images = normalizeImages(node);
    const files = Array.from(target.files || []);

    try {
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;

        const source = await fileToDataURL(file);
        const edited = await openImageCropper(source);

        if (edited) {
          images.push({
            src: await storePhotoDataURL(edited.src),
            width: edited.width
          });
        }
      }

      save();
    } catch (error) {
      console.error(error);
      alert('Не вдалося обробити фото.');
    } finally {
      target.value = '';
    }

    renderEditor();

    return;
  }

  if (target.id === 'import-config' && target.files?.length) {
    const file = target.files[0];

    await importConfig(file);

    target.value = '';
  }
}

async function handleClick(event) {
  const control = event.target.closest('[data-action]');

  if (!control) return;

  const action = control.dataset.action;
  const node = editorCurrentNode();

  if (action === 'close') {
    callbacks.closeEditor?.();
    return;
  }

  if (action === 'editor-home') {
    setEditorPath([]);
    renderEditor();
    return;
  }

  if (action === 'editor-back') {
    setEditorPath(editorPath.slice(0, -1));
    renderEditor();
    return;
  }

  if (action === 'open-root' || action === 'open-node') {
    const target = findNode(control.dataset.nodeId);

    if (!target) return;

    if (action === 'open-root') {
      setEditorPath([target.id]);
    } else {
      setEditorPath([...editorPath, target.id]);
    }

    renderEditor();
    return;
  }

  if (action === 'jump-to-vehicle') {
    const vehicleId = control.dataset.vehicleId;
    const vehiclePath = getVehicleEditorPath(vehicleId);

    if (!vehiclePath) {
      alert('Не вдалося знайти цей автомобіль у категорії AUTO.');
      return;
    }

    setEditorPath(vehiclePath);
    renderEditor();

    return;
  }

  if (action === 'add-root') {
    addRoot();
    return;
  }

  if (action === 'move-root-up' || action === 'move-root-down') {
    const direction = action === 'move-root-up' ? -1 : 1;

    reorderRoots(control.dataset.nodeId, direction);

    save();
    renderEditor();

    return;
  }

  if (
    action === 'delete-root-from-list' ||
    action === 'delete-current'
  ) {
    if (!confirm('Видалити цю кнопку та всі її вкладені дані?')) {
      return;
    }

    const path = action === 'delete-root-from-list'
      ? [control.dataset.nodeId]
      : [...editorPath];

    // Для віртуального шляху видаляємо вузол за його реальним ID.
    if (deleteEditorNode(path)) {
      if (path.length === 1) {
        setEditorPath([]);
      } else {
        setEditorPath(path.slice(0, -1));
      }

      save();

      await deleteUnreferencedPhotos();

      renderEditor();
      callbacks.refresh?.();
    }

    return;
  }

  if (action === 'add-child') {
    if (!node) return;

    node.children ||= [];

    node.children.push(
      makeEmptyNode('Нова підкнопка', config.fields)
    );

    save();
    renderEditor();

    return;
  }

  if (
    action === 'move-child-up' ||
    action === 'move-child-down'
  ) {
    if (!node) return;

    const index = (node.children || []).findIndex(
      child => child.id === control.dataset.nodeId
    );

    if (index < 0) return;

    reorderChildren(
      node,
      index,
      action === 'move-child-up' ? -1 : 1
    );

    save();
    renderEditor();

    return;
  }

  if (action === 'delete-child') {
    if (!confirm('Видалити цю кнопку та всі її вкладені дані?')) {
      return;
    }

    if (!node) return;

    node.children = (node.children || [])
      .filter(child => child.id !== control.dataset.nodeId);

    save();

    await deleteUnreferencedPhotos();

    renderEditor();
    callbacks.refresh?.();

    return;
  }

  if (action === 'add-field') {
    let name = 'Нове поле';
    let index = 2;

    while (config.fields.includes(name)) {
      name = 'Нове поле ' + index++;
    }

    config.fields.push(name);

    allNodes().forEach(({ node }) => {
      node.data ||= {};
      node.data[name] = '';
    });

    save();
    renderEditor();

    return;
  }

  if (action === 'delete-field') {
    const index = Number(control.dataset.index);
    const name = config.fields[index];

    if (config.fields.length === 1) {
      alert('Має залишитися хоча б одне поле.');
      return;
    }

    if (!confirm(`Видалити поле «${name}» з усіх таблиць?`)) {
      return;
    }

    config.fields.splice(index, 1);

    allNodes().forEach(({ node }) => {
      if (node.data) {
        delete node.data[name];
      }
    });

    save();
    renderEditor();

    return;
  }

  if (
    [
      'edit-photo',
      'move-photo-up',
      'move-photo-down',
      'remove-photo'
    ].includes(action)
  ) {
    const targetNode = findNode(control.dataset.nodeId);
    if (!targetNode) return;

    const images = normalizeImages(targetNode);
    const index = Number(control.dataset.photoIndex);

    if (!images[index]) return;

    if (action === 'edit-photo') {
      const source = await loadPhotoObjectUrl(images[index].src);

      const edited = await openImageCropper(
        source,
        images[index].width || 100
      );

      if (edited) {
        images[index] = {
          src: await storePhotoDataURL(edited.src),
          width: edited.width
        };
      }
    }

    if (action === 'move-photo-up' && index > 0) {
      [images[index - 1], images[index]] =
        [images[index], images[index - 1]];
    }

    if (
      action === 'move-photo-down' &&
      index < images.length - 1
    ) {
      [images[index + 1], images[index]] =
        [images[index], images[index + 1]];
    }

    if (action === 'remove-photo') {
      images.splice(index, 1);
    }

    save();

    if (
      action === 'remove-photo' ||
      action === 'edit-photo'
    ) {
      await deleteUnreferencedPhotos();
    }

    renderEditor();

    return;
  }

  if (action === 'export') {
    try {
      const exported = await makeExportConfig();

      const blob = new Blob(
        [JSON.stringify(exported, null, 2)],
        { type: 'application/json' }
      );

      const url = URL.createObjectURL(blob);
      const link = el('a', {
        href: url,
        download: 'tarif20-off-settings.json'
      });

      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error(error);
      alert('Не вдалося експортувати налаштування з фотографіями.');
    }
  }
}

export function initEditor(panel, actions = {}) {
  editor = panel;
  callbacks = actions;

  editor.addEventListener('change', handleChange);
  editor.addEventListener('click', handleClick);
}

export function openEditor() {
  editor.classList.add('open');
  editor.setAttribute('aria-hidden', 'false');

  setEditorPath([...currentPath]);

  renderEditor();
}

export function closeEditor() {
  editor.classList.remove('open');
  editor.setAttribute('aria-hidden', 'true');

  save();

  callbacks.refresh?.();
  callbacks.updateTitle?.();
}
