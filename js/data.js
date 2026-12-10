
export function mergedEntry(path) {
  const entry = {};
  let images = [];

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

    // Дані кореня AUTO.
    if (autoRoot && autoRoot.children?.length) {
      Object.assign(entry, autoRoot.data || {});
    }

    // Дані прив'язаного автомобіля.
    Object.assign(entry, context.linkedVehicle.data || {});

    // Дані дочірніх кнопок автомобіля.
    for (
      let i = context.vehiclePathIndex + 1;
      i < context.nodes.length;
      i++
    ) {
      const child = context.nodes[i];
      Object.assign(entry, child.data || {});
    }

    // Фотографії тільки поточного рівня.
    // Якщо відкрито саму кнопку з vehicleRef —
    // показуємо фотографії прив'язаного автомобіля.
    // Якщо відкрито підкнопку автомобіля —
    // показуємо тільки її власні фотографії.
    if (lastNode === context.nodes[context.vehiclePathIndex]) {
      images = [...(context.linkedVehicle.images || [])];
    } else {
      images = [...(lastNode.images || [])];
    }

    return {
      entry,
      images,
      node: lastNode === context.nodes[context.vehiclePathIndex]
        ? context.linkedVehicle
        : lastNode
    };
  }

  // Звичайне відображення даних.
  // Дані попередніх рівнів об'єднуються,
  // але фотографії беремо тільки з поточного вузла.
  for (let i = 0; i < path.length; i++) {
    const node = getDisplayNodeByPath(path.slice(0, i + 1));

    if (!node) continue;

    const actual = effectiveNode(node);

    Object.assign(entry, actual.data || {});
  }

  const currentNode = effectiveNode(lastNode);

  images = [...(currentNode.images || [])];

  return {
    entry,
    images,
    node: currentNode
  };
}
