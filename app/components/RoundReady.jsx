import React from 'react';
import { Link } from 'react-router';
import { branch } from '../utils/branch';
import Markdown from './Markdown';
import Circle from './Circle';
import { AppearContext } from './TransitionGroup';
import { startSession } from '../actions/session';

// Rendered with Remarkable's defaults (no inline HTML, no line breaks).
const plainMarkdown = {html: false, breaks: false};

class RoundReady extends React.Component {
  static contextType = AppearContext;

  componentDidMount() {
    // Slower when the page first loads than when navigating here.
    const appearing = this.context;
    const circle = this.el.querySelector('.round__ready__circle');
    TweenLite.from(circle, appearing ? 0.6 : 0.3,
      {width: '7rem', height: '7rem', ease: Back.easeOut},
    );
  }

  render() {
    let {params, actions, level, round} = this.props;
    let headword = (round.text.word || []).length - 1;

    return (
      <div className="round__ready" ref={el => this.el = el}>
        <Circle className="round__ready__circle" r="128" />

        <div className="bubble bubble--blue round__ready__round">
          {round.round}
        </div>
        <label className="round__ready__round-label">
          Round
        </label>

        <div className="round__ready__inner">
          <h3>Ready?</h3>
          { round.text.start ? (
            <Markdown source={round.text.start[0]} options={plainMarkdown} />
          ) : (
            <p>Ready to learn this round's words?</p>
          )}
        </div>

        <div className="round__ready__buttons back-forward-buttons">
          <Link
            className="button button--back button--link"
            to={`/level/${params.level}/round/${params.round}/headword${headword > 0 ? `/${headword}` : ''}`}>
            Back
          </Link>

          <button
            className="button button--forward"
            onClick={() => actions.startSession(level, round)}
            data-autofocus="true">
            Start!
          </button>
        </div>
      </div>
    );
  }
}

export default branch(RoundReady, {
  actions: { startSession }
});