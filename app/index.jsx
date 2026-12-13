import './vendor/gsap';
import './styles/index.scss';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { root } from 'baobab-react/higher-order';

import { loadUser } from './actions/user';
import { createRoutes } from './config/routes';
import { setRouter } from './config/navigation';
import tree from './config/state';

const router = createBrowserRouter(createRoutes(tree));
setRouter(router);

// For debugging
window.tree = tree;

// Load saved user data (if there is any)
loadUser(tree);

const Root = root(tree, () => <RouterProvider router={router} />);

createRoot(document.getElementById('mount')).render(<Root />);

// Turn on hover for non-touch
let hasTouch = 'ontouchstart' in window;
if (!hasTouch) {
  document.querySelector('html').classList.add('can-hover');
}

// Temporary hack to make [Enter] work
let down = false;
window.addEventListener('keydown', ({keyCode, target}) => {
  if (keyCode !== 13) return;
  if (down) return;
  down = true;
  let elem = document.querySelector('[data-autofocus]');
  let hasActive = document.activeElement && document.activeElement.tagName !== 'BODY';
  if (!hasActive && elem) elem.click();
});

window.addEventListener('keyup', ({keyCode, target}) => {
  down = false;
});