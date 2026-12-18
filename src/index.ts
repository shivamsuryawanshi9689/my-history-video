import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {MyVideo} from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyVideo"
      component={MyVideo}
      durationInFrames={300}
      fps={30}
      width={1280}
      height={720}
    />
  );
};

registerRoot(RemotionRoot);
