import React from 'react';
import {Redirect} from '@docusaurus/router';

// @uxid website/src/pages/index::Home
export default function Home(): React.JSX.Element {
  return <Redirect to="/intro" />;
}
