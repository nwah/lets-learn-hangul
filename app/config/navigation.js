// Lets actions (which live outside React) change the route.
let router = null;

export function setRouter(r) {
  router = r;
}

export function navigate(path, options) {
  return router.navigate(path, options);
}
