import React, { useMemo } from 'react';
import { Remarkable } from 'remarkable';

const defaults = {
  html: true,
  breaks: true,
};

// Renders a markdown string. `options` are passed to Remarkable, on top of the
// defaults above.
const Markdown = ({source, options, container: Container = 'div'}) => {
  const optionsKey = JSON.stringify(options || {});
  const html = useMemo(
    () => new Remarkable({...defaults, ...options}).render(source || ''),
    [source, optionsKey]
  );

  return (
    <Container>
      <span dangerouslySetInnerHTML={{__html: html}} />
    </Container>
  );
};

export default Markdown;
