import {
  dish,
  stack,
  vault,
  hub,
  relay,
  slow,
  cabinet,
  terrain,
} from './hairline.esm.js';

const FIGURES = { dish, stack, vault, hub, relay, slow, cabinet, terrain };

document.querySelectorAll('[data-hairline]').forEach((el) => {
  const name = el.getAttribute('data-hairline');
  const mountFn = name && FIGURES[name];
  if (typeof mountFn === 'function') {
    mountFn(el, { intensity: 0.95, play: false });
  }
});
