import { Composition, Folder } from "remotion";
import { ClipOne } from "./ClipOne";
import { ClipTwo } from "./ClipTwo";
import { FadeStory } from "./FadeStory";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="FadeStory-Scenes">
        <Composition
          id="ClipOne"
          component={ClipOne}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={150}
        />
        <Composition
          id="ClipTwo"
          component={ClipTwo}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={148}
        />
      </Folder>
      <Composition
        id="FadeStory"
        component={FadeStory}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={280}
      />
    </>
  );
};
