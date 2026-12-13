import { createElement, useMemo } from 'react';
import { branch as baobabBranch } from 'baobab-react/higher-order';
import { mapValues } from 'lodash';

// Binds a component to the Baobab tree, keeping the call style the app was
// written against:
//
//   branch(Component, { cursors, actions })
//
// `cursors` is a mapping (or a function of props returning one); the values
// arrive as props. `actions` are functions taking the tree as their first
// argument; they arrive bound as `props.actions`.
export function branch(Component, { cursors = {}, actions } = {}) {
  if (!actions) return baobabBranch(cursors, Component);

  function WithActions({ dispatch, ...props }) {
    const bound = useMemo(
      () => mapValues(actions, fn => (...args) => dispatch(fn, ...args)),
      [dispatch]
    );
    return createElement(Component, { ...props, actions: bound });
  }
  WithActions.displayName = Component.displayName || Component.name;

  return baobabBranch(cursors, WithActions);
}
