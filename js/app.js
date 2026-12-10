
'use strict';

import {
  config,
  save,
  clone,
  setConfig,
  makeDefault
} from './config.js';

import {
  currentPath,
  setCurrentPath,
  getDisplayNodeByPath,
  getRootNameById,
  effectiveNode,
  nodeTitle,
  mergedEntry
} from './data.js';

import {
  photoDisplaySrc,
  migrateConfigPhotos
} from './photos.js';

import {
  initEditor,
  openEditor,
  closeEditor
} from './editor.js';

const $ = id => document.getElementById(id);

const menuContainer = $('menu-buttons');
const subOptions = $('sub-options');
const output = $('output');
const resetContainer = $('reset-container');
const resetBtn = $('reset-button');
const editBtn = $('edit-button');
const editor = $('editor-panel');
const appTitle = $('app-title');

// Класи кольорів для кожного рівня навігації.
// Після 9-го рівня палітра повторюється по колу.
const levelClasses = [
  'selected',
  'sub-selected',
  'third-selected',
  'fourth-selected',
  'fifth-selected',
  'sixth-selected',
  'seventh-selected',
  'eighth-selected',
  'ninth-selected'
];

function getLevelClass(index) {
  return levelClasses[index % levelClasses.length];
}

function makeButton(text, icon, handler, className = '') {
  const button = document.createElement('button');

  button.className = ('icon-button ' + className).trim();

  if (icon) {
    const iconElement = document.createElement('i');
    iconElement.className = 'fas ' + icon;
    button.append(iconElement);
  }

  const span = document.createElement('span');
  span.textContent = text;

  button.append(span);

  if (handler) {
    button.addEventListener('click', handler);
  }

  return button;
}

function clearView() {
  menuContainer.replaceChildren();
  subOptions.replaceChildren();
  output.replaceChildren();
}

function updateTitle() {
  document.title = config.title;

  if (appTitle) {
    appTitle.textContent = config.title;
  }

  if (resetBtn) {
    resetBtn.textContent = config.resetLabel;
  }

  if (editBtn) {
    editBtn.textContent = editor.classList.contains('open')
      ? 'Закрити редактор'
      : config.editLabel;
  }
}

function renderTable(entry, images = []) {
  output.replaceChildren();

  const table = document.createElement('div');
  table.className = 'vertical-table';

  config.fields.forEach(field => {
    const value = entry?.[field];

    if (
      value === undefined ||
      String(value).trim() === ''
    ) {
      return;
    }

    const row = document.createElement('div');
    row.className = 'row';

    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = field;

    const valueElement = document.createElement('div');
    valueElement.className = 'value';

    const lower = field.toLocaleLowerCase('de');

    if (
      lower.includes('nr.') ||
      lower.includes('nummer') ||
      lower.includes('tarif')
    ) {
      valueElement.classList.add('highlight');
    }

    if (lower.includes('statistik')) {
      valueElement.classList.add('gros');
    }

    valueElement.textContent = value;

    row.append(label, valueElement);
    table.append(row);
  });

  if (table.children.length) {
    output.append(table);
  }

  if (images.length) {
    const list = document.createElement('div');
    list.className = 'detail-images-list';

    images.forEach((photo, index) => {
      const image = document.createElement('img');

      image.src = photoDisplaySrc(photo.src);
      image.alt = 'Фото ' + (index + 1);
      image.className = 'detail-image';
      image.style.width = (photo.width || 100) + '%';

      list.append(image);
    });

    output.append(list);
  }
}

function updateLayout(parent) {
  subOptions.classList.toggle(
    'grid-2',
    !!parent && parent.layout === 'grid2'
  );

  subOptions.classList.toggle(
    'grid-3',
    !!parent && parent.layout === 'grid3'
  );
}

// Назва кнопки з урахуванням прив'язаного автомобіля.
function navigationTitle(node, index) {
  if (!node) return '';

  if (index === 0) {
    return getRootNameById(node.id) || node.label || '';
  }

  return nodeTitle(node, node.label || node.data?.Name || '');
}

function renderCurrentLevel() {
  clearView();

  // Отримуємо вузол з урахуванням прив'язки автомобіля.
  const parent = getDisplayNodeByPath(currentPath);

  // Головний рівень: показуємо всі основні категорії.
  if (!parent) {
    resetContainer.style.display = 'none';
    updateLayout(null);

    Object.entries(config.categories).forEach(([name, node]) => {
      menuContainer.append(
        makeButton(name, node.icon, () => {
          setCurrentPath([node.id]);
          renderCurrentLevel();
        })
      );
    });

    return;
  }

  resetContainer.style.display = 'block';

  // Відображаємо весь шлях вибору:
  // DIE TOUREN → TOUR 1 → HIN → номер авто.
  currentPath.forEach((id, index) => {
    const node = getDisplayNodeByPath(
      currentPath.slice(0, index + 1)
    );

    if (!node) return;

    const className = getLevelClass(index);

    menuContainer.append(
      makeButton(
        navigationTitle(node, index),
        node.icon,
        null,
        className
      )
    );
  });

  // Для відображення дітей беремо прив'язаний автомобіль,
  // якщо поточна кнопка має vehicleRef.
  const displayParent = effectiveNode(parent);
  const children = displayParent.children || [];

  // Розташування дочірніх кнопок визначається вузлом,
  // вміст якого зараз відображається.
  updateLayout(displayParent);

  // Якщо є дочірні кнопки, показуємо їх.
  if (children.length) {
    children.forEach(child => {
      subOptions.append(
        makeButton(
          nodeTitle(child, child.label || ''),
          child.icon,
          () => {
            setCurrentPath([...currentPath, child.id]);
            renderCurrentLevel();
          }
        )
      );
    });
  }

  // Показуємо дані та фотографії поточного рівня,
  // навіть якщо він має дочірні кнопки.
  const resolved = mergedEntry(currentPath);

  renderTable(
    resolved.entry,
    resolved.images
  );
}

function resetView() {
  if (currentPath.length > 1) {
    setCurrentPath(currentPath.slice(0, -1));
  } else {
    setCurrentPath([]);
  }

  renderCurrentLevel();
}

function refresh() {
  renderCurrentLevel();
}

function resetToMainMenu() {
  setCurrentPath([]);
  renderCurrentLevel();
}

function initNavigation() {
  resetBtn.addEventListener('click', resetView);

  editBtn.addEventListener('click', () => {
    if (editor.classList.contains('open')) {
      closeEditor();
    } else {
      openEditor();
    }

    updateTitle();
  });
}

function initServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  let updatePromptShown = false;
  let reloadingForUpdate = false;
  let currentRegistration = null;

  function promptForUpdate(registration) {
    if (!registration?.waiting || updatePromptShown) return;

    updatePromptShown = true;

    if (confirm('Доступна нова версія. Оновити сторінку?')) {
      registration.waiting.postMessage({
        type: 'SKIP_WAITING'
      });
    }
  }

  navigator.serviceWorker.addEventListener(
    'message',
    event => {
      if (event.data?.type === 'NEW_VERSION_AVAILABLE') {
        promptForUpdate(currentRegistration);
      }
    }
  );

  navigator.serviceWorker.addEventListener(
    'controllerchange',
    () => {
      if (reloadingForUpdate) return;

      reloadingForUpdate = true;
      location.reload();
    }
  );

  navigator.serviceWorker
    .register('./service-worker.js')
    .then(registration => {
      currentRegistration = registration;

      if (registration.waiting) {
        promptForUpdate(registration);
      }

      registration.addEventListener(
        'updatefound',
        () => {
          const installing = registration.installing;

          if (!installing) return;

          installing.addEventListener(
            'statechange',
            () => {
              if (
                installing.state === 'installed' &&
                navigator.serviceWorker.controller
              ) {
                promptForUpdate(registration);
              }
            }
          );
        }
      );
    })
    .catch(error => {
      console.warn('Service worker:', error);
    });
}

async function initApp() {
  initEditor(editor, {
    refresh,
    updateTitle,
    closeEditor
  });

  initNavigation();

  const original = clone(config);

  try {
    await migrateConfigPhotos(config);

    save();

    if (navigator.storage?.persist) {
      navigator.storage.persist().catch(() => {});
    }
  } catch (error) {
    console.error(
      'Photo storage initialization failed:',
      error
    );

    setConfig(original);

    alert(
      'Не вдалося ініціалізувати IndexedDB. ' +
      'Перевірте підтримку IndexedDB та повторіть спробу.'
    );
  }

  updateTitle();
  resetToMainMenu();

  initServiceWorker();
}

initApp();
