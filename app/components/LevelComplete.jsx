import React from 'react';
import { Link } from 'react-router';
import Circle from './Circle';

class LevelComplete extends React.Component {
  componentDidMount() {
    const circle = this.el.querySelector('.level__complete__circle');
    TweenLite.from(circle, 0.6,
      {width: '7rem', height: '7rem', ease: Back.easeOut},
    );
  }

  render() {
    let {params, level, levels} = this.props;
    let nextLevel = levels[parseFloat(params.level) + 1];
    let path =  
      nextLevel && nextLevel.level == 5 ? `/learnedemall`
      : nextLevel ? `/level/${nextLevel.level}`
      : `/learnedeverything`
    ;

    return (
      <div className="level__complete" ref={el => this.el = el}>
        <Circle className="level__complete__circle" r="128" />

        <div className="level__complete__inner">
          <h1>
            <b>Level&nbsp;Complete!</b><br />
            <span style={{whiteSpace: 'nowrap'}}>“{level.name}”</span>
          </h1>
        </div>

        <div className="bubble level__complete__level">
          {params.level}
        </div>
        <label className="level__complete__level-label">
          Level
        </label>

        <div className="level__intro__buttons back-forward-buttons">
          <Link to={path} className="button button--forward level__complete__continue" data-autofocus="true">
            Continue
          </Link>
        </div>
      </div>
    );
  }
}

export default LevelComplete;