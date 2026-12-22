export function appendToBody(tag, content, count) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement(tag);
    el.textContent = content;
    document.body.append(el);
  }
}

export function generateTree(childrenCount, level) {
  function createNode(currentLevel) {
    const div = document.createElement('div');
    div.className = `item_${currentLevel}`;

    if (currentLevel < level) {
      for (let i = 0; i < childrenCount; i++) {
        div.append(createNode(currentLevel + 1));
      }
    }

    return div;
  }

  const root = document.createElement('div');
  root.className = 'item_1';

  if (level > 1) {
    for (let i = 0; i < childrenCount; i++) {
      root.append(createNode(2));
    }
  }

  return root;
}

export function replaceNodes() {
  const tree = generateTree(2, 3);
  const items = tree.querySelectorAll('.item_2');

  items.forEach((item) => {
    const section = document.createElement('section');
    section.className = item.className;
    section.append(...item.childNodes);
    item.replaceWith(section);
  });

  return tree;
}