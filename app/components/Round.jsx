import React from 'react';
import { Outlet } from 'react-router';
import { branch } from '../utils/branch';
import TransitionGroup from './TransitionGroup';

const Round = ({location, level, round, shapes, jamos, words}) => {
  let match = /\/round\/(\d+)(\/?[^\/\?]*|)/.exec(location.pathname);
  let key = `${match[1]}${match[2] || '/intro'}`;

  if (/\/letter(\/\d+)?$/.exec(location.pathname)) key += RegExp.$1 || '';

  return (
    !round ? <noscript /> :
    <div className="round">
      <TransitionGroup>
        <Outlet key={key} context={{level, round, shapes, jamos, words}} />
      </TransitionGroup>
    </div>
  );
};

export default branch(Round, {
  cursors({params}) {
    let {level, round} = params;
    return {
      level: ['levels', level],
      round: ['rounds', `${level}.${round}`],
      jamos: ['jamos'],
      shapes: ['shapes'],
      words: ['words']
    };
  }
});
