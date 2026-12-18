
import React from "react";
import { Composition, registerRoot } from "remotion";
import { MyVideo } from "./Video";

const RemotionRoot: React.FC = () => {
  return React.createElement(Composition, {
    id: "MyVideo",
    component: MyVideo,
    durationInFrames: 300,
    fps: 30,
    width: 1280,
    height: 720,
  });
};

registerRoot(RemotionRoot);

