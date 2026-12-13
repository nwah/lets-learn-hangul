import React from 'react';
import classNames from 'classnames';
import { map, each } from 'lodash';
import { branch } from '../utils/branch';
import { getRomanizations } from '../utils';
import { isMedial } from '../utils/hangul';
import { getJamoHint } from '../utils/display';
import { startSession, continueSession, submitResponse } from '../actions/presession';
import { play, isPlaying } from '../sound';
import Circle from './Circle';
import BigJamo from './BigJamo';
import SoundButton from './SoundButton';

const TYPE_TIMEOUT = 900;

class RoundPreLearn extends React.Component {
  hasAnimatedOptions = false;
  state = {typed: ''};
  typeTimer = null;

  componentDidMount() {
    const {actions, level, round} = this.props;
    actions.startSession(level, round);
    window.addEventListener('keydown', this.handleKeyDown);
    // setTimeout(() => this.animateLetter(), 20);
    // setTimeout(() => this.animateOptions(), 170);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.handleKeyDown);
    clearTimeout(this.typeTimer);
  }

  resetTyped() {
    clearTimeout(this.typeTimer);
    this.typeTimer = null;
    if (this.state.typed) this.setState({typed: ''});
  }

  choose(jamo) {
    this.resetTyped();
    const {presession, actions} = this.props;
    if (!presession.showCorrect) actions.submitResponse(jamo);
  }

  handleKeyDown = e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const {options, showCorrect} = this.props.presession || {};
    if (!options || showCorrect) return;

    // Numbers 1-4 pick the corresponding option
    if (/^[1-9]$/.test(e.key)) {
      const jamo = options[parseInt(e.key, 10) - 1];
      if (jamo) {
        e.preventDefault();
        this.choose(jamo);
      }
      return;
    }

    if (!/^[a-z]$/i.test(e.key)) return;
    e.preventDefault();

    const hints = options.map(jamo => (getJamoHint(jamo) || '').toLowerCase());
    const matchesFor = prefix =>
      options.filter((jamo, i) => hints[i].startsWith(prefix));

    let typed = this.state.typed + e.key.toLowerCase();
    let matches = matchesFor(typed);
    if (matches.length === 0) {
      // Didn't continue a match: start over with this key
      typed = e.key.toLowerCase();
      matches = matchesFor(typed);
    }
    if (matches.length === 0) return this.resetTyped();

    const exact = options.find((jamo, i) => hints[i] === typed);
    if (matches.length === 1) return this.choose(matches[0]);

    // Ambiguous: wait for another key. If what's typed so far is itself an
    // option (e.g. "g" vs "gg"), pick it when no further key arrives.
    clearTimeout(this.typeTimer);
    this.typeTimer = setTimeout(() => {
      if (exact) this.choose(exact);
      else this.resetTyped();
    }, TYPE_TIMEOUT);
    this.setState({typed});
  };

  componentDidUpdate(prevProps) {
    if (prevProps.presession.current !== this.props.presession.current) {
      this.resetTyped();
      this.animateLetter();
      this.animateOptions();
    }
  }

  animateLetter() {
    const circle = this.letter.querySelector('.circle');
    TweenLite.fromTo(circle, 0.45,
      {scale: 0.7},
      {scale: 1, ease: Back.easeOut},
    );
  }

  animateOptions() {
    if (this.hasAnimatedOptions) return;
    this.hasAnimatedOptions = true;
    
    const options = this.options.querySelectorAll('.round__prelearn__option');
    const tl = new TimelineLite();
    each(options, (option, i) =>
      tl.from(option, 0.3, {scale: 0.5}, i * 0.15)
    );
    tl.play();
  }

  render() {
    let {params, presession, round, shapes, words, actions} = this.props;
    let {jamos, showCorrect, current, options} = presession;
    let {typed} = this.state;

    return (
      <div className={classNames('round__prelearn', {
        'show-correct': showCorrect,
      })}>
        <div className='round__prelearn__jamo' ref={el => this.letter = el}>
          <Circle r={245} />
          <label>New Letter</label>
          <BigJamo jamo={current} shapes={shapes} />
        </div>

        <div className='round__prelearn__options' ref={el => this.options = el}>
          <p>What sound does this letter make?</p>
          {map(options, jamo =>
            <button
              key={jamo}
              className={classNames('round__prelearn__option', {
                'bubble': true,
                'bubble--blue': isMedial(jamo),
                'correct': showCorrect && jamo === current,
                'typing': !!typed && (getJamoHint(jamo) || '').toLowerCase().startsWith(typed),
              })}
              onClick={e => this.choose(jamo)}
            >
              {getJamoHint(jamo)}
            </button>
          )}
        </div>
      </div>
    );
  }
}

export default branch(RoundPreLearn, {
  actions: {startSession, continueSession, play, submitResponse},
  cursors: {presession: ['presession']}
});