import React from 'react';
import { Outlet } from 'react-router';
import { branch } from '../utils/branch';
import classNames from 'classnames';
import YouAreHere from './YouAreHere';
import Logo from './Logo';
import TransitionGroup from './TransitionGroup';

class Level extends React.Component {
  render() {
    let {params, location, level, levels} = this.props;
    if (!level) return <noscript />;

    let match = /^\/level\/(\d+)(\/?[^\/\?]*|)/.exec(location.pathname);
    let key = `${match[1]}${match[2] || '/intro'}`;

    return (
      <div className="level-container">
        <div className={classNames("level", {
          'level--learning': /\/learn/.test(location.pathname),
          'level--round-complete': /\/round\/\d+\/complete/.test(location.pathname),
        })}>
          <Logo />
          <YouAreHere params={params} />
          <TransitionGroup>
            <Outlet key={key} context={{levels, level}} />
          </TransitionGroup>
        </div>
      </div>
    );
  }
}

export default branch(Level, {
  cursors({params}) {
    return {
      levels: ['levels'],
      level: ['levels', params.level]
    };
  }
});
