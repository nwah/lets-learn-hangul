import React from 'react';
import { Link } from 'react-router';
import { branch } from '../utils/branch';
import { startHistory } from '../actions/user';
import LandingBrushTitle from './LandingBrushTitle';

class Landing extends React.Component {
  componentDidMount() {
    TweenLite.from(this.circle, 0.6,
      {width: '7rem', height: '7rem', ease: Back.easeOut},
    );
  }

  render() {
    let {actions, latest} = this.props;

    return (
      <div className="landing">
        <div className="landing__circle" ref={el => this.circle = el} />
        <LandingBrushTitle className="landing__brush-title" />

        <div className="landing__inner">
          <h1>Let’s Learn <b>Hangul!</b></h1>
          <p>Learn to read Hangul, the simple, beautiful Korean alphabet.</p>
          <p><i>It only takes about an hour. Really.</i> </p>
        </div>

        <Link className="button button--forward"
          to={latest ? '/return' : '/level/1'}
          onMouseDown={actions.startHistory}
          data-autofocus="true">
          Let’s go!
        </Link>
      </div>
    );
  }
}

export default branch(Landing, {
  cursors: {
    latest: ['user', 'latest'],
  },
  actions: {
    startHistory,
  }
});