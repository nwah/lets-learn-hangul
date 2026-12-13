import React from 'react';
import Markdown from './Markdown';
import {Link} from 'react-router';
import Circle from './Circle';
import { AppearContext } from './TransitionGroup';

// Rendered with Remarkable's defaults (no inline HTML, no line breaks).
const plainMarkdown = {html: false, breaks: false};

class RoundIntro extends React.Component {
  static contextType = AppearContext;

  componentDidMount() {
    // Slower when the page first loads than when navigating here.
    const appearing = this.context;
    const circle = this.el.querySelector('.round__intro__circle');
    TweenLite.from(circle, appearing ? 0.6 : 0.3,
      {width: '7rem', height: '7rem', ease: Back.easeOut},
    );
  }

  // componentWillLeave(cb) {
  //   const circle = this.el.querySelector('.round__intro__circle');
  //   TweenLite.to(circle, 0.3,
  //     {width: '4rem', height: '4rem', onComplete: cb, ease: Back.easeIn},
  //   );
  // }

  render() {
    let {round, params} = this.props;
    let slides = round.text.intro;
    let text = slides[params.roundIntro] || slides[0];
    let next = (parseFloat(params.roundIntro) || 0) + 1;
    let prev = (parseFloat(params.roundIntro) || 0) - 1;
    let hasMoreText = next < slides.length;
    let hasLetters = round.jamo && round.jamo.length;
    let hasHeadword = !!round.headword;
    let path = (
      hasMoreText ? `/level/${params.level}/round/${params.round}/intro/${next}`
      : hasLetters ? `/level/${params.level}/round/${params.round}/letters`
      : hasHeadword ? `/level/${params.level}/round/${params.round}/headword`
      : `/level/${params.level}/round/${params.round}/ready`
    );

    return (
      <div className="round__intro" ref={el => this.el = el}>
        <Circle className="round__intro__circle" r="128" />

        <div className="bubble bubble--blue round__intro__round">
          {round.round}
        </div>
        <label className="round__intro__round-label">
          Round
        </label>

        <div className="round__intro__inner">
          <Markdown source={text} options={plainMarkdown} />
        </div>

        <div className="round__intro__buttons back-forward-buttons">
          {prev >= 0 &&
            <Link to={`/level/${params.level}/round/${params.round}${prev > 0 ? `/intro/${prev}` : ''}`} className="button button--link button--back">
              Back
            </Link>
          }

          <Link
            className="button button--forward"
            to={path}
            data-autofocus="true">
            Continue
          </Link>
        </div>
      </div>
    );
  }
}

export default RoundIntro;