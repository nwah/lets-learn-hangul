import { isEmpty } from 'lodash';
import React, { useEffect } from 'react';
import { Navigate, useLocation, useOutletContext, useParams } from 'react-router';

import {
  loadCourse,
  loadShapes,
  loadJamos,
  loadWords,
  loadGeometric,
} from '../actions/data';

// Top level
import App from '../components/App';
import Landing from '../components/Landing';
import ReturnVisit from '../components/ReturnVisit';

// Level
import Level from '../components/Level';
import LevelIntro from '../components/LevelIntro';
import LevelComplete from '../components/LevelComplete';

// Round
import Round from '../components/Round';
import RoundIntro from '../components/RoundIntro';
import RoundLetter from '../components/RoundLetter';
import RoundLetters from '../components/RoundLetters';
import RoundHeadword from '../components/RoundHeadword';
import RoundReady from '../components/RoundReady';
import RoundLearn from '../components/RoundLearn';
import RoundPreLearn from '../components/RoundPreLearn';
import RoundComplete from '../components/RoundComplete';

// Special
import LearnedEmAll from '../components/LearnedEmAll';
import LearnedEverything from '../components/LearnedEverything';
import NowWhat from '../components/NowWhat';
import Credits from '../components/Credits';

export function createRoutes(tree) {

  function loadApp() {
    if (isEmpty(tree.get('levels'))) {
      loadCourse(tree);
      loadGeometric(tree);
    }
  }

  function loadEverything() {
    if (isEmpty(tree.get('shapes'))) {
      loadCourse(tree);
      loadWords(tree);
      loadShapes(tree);
      loadJamos(tree);
      loadGeometric(tree);
    }
  }

  function hasActiveSession() {
    let session = tree.get('session');
    return !!(session && session.active);
  }

  // Route components get `params` and `location` as props, plus whatever
  // props their parent layout passes down through its <Outlet>.
  // `onEnter` runs when the route is entered; `guard` may return a path to
  // redirect to instead of rendering.
  function route(Component, { onEnter, guard } = {}) {
    function RouteElement() {
      const params = useParams();
      const location = useLocation();
      const inherited = useOutletContext();

      useEffect(() => {
        if (onEnter) onEnter(params);
      }, []);

      const redirect = guard && guard(params);
      if (redirect) return <Navigate to={redirect} replace />;

      return <Component {...inherited} params={params} location={location} />;
    }
    RouteElement.displayName = `Route(${Component.displayName || Component.name})`;
    return <RouteElement />;
  }

  const requireSession = ({ level, round }) =>
    !hasActiveSession() && `/level/${level}/round/${round}`;

  return [
    {
      path: '/',
      element: route(App, { onEnter: loadApp }),
      children: [
        { index: true, element: route(Landing) },
        { path: 'return', element: route(ReturnVisit) },

        {
          path: 'level/:level',
          element: route(Level, { onEnter: loadEverything }),
          children: [
            { index: true, element: route(LevelIntro) },
            { path: 'intro/:levelIntro', element: route(LevelIntro) },

            {
              path: 'round/:round',
              element: route(Round),
              children: [
                { index: true, element: route(RoundIntro) },
                { path: 'intro/:roundIntro?', element: route(RoundIntro) },
                { path: 'letters/:letters?', element: route(RoundLetters) },
                { path: 'letter/:letter?', element: route(RoundLetter) },
                { path: 'headword/:headword?', element: route(RoundHeadword) },
                { path: 'pre', element: route(RoundPreLearn) },
                { path: 'ready', element: route(RoundReady) },
                { path: 'learn', element: route(RoundLearn, { guard: requireSession }) },
                { path: 'complete/:roundComplete?', element: route(RoundComplete) },
              ],
            },

            { path: 'complete/:levelComplete?', element: route(LevelComplete) },
          ],
        },

        { path: 'learnedemall', element: route(LearnedEmAll, { onEnter: loadEverything }) },
        { path: 'learnedeverything', element: route(LearnedEverything, { onEnter: loadEverything }) },
        { path: 'nowwhat', element: route(NowWhat) },
        { path: 'credits', element: route(Credits) },
      ],
    },
  ];
}
