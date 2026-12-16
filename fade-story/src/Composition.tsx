import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Le due riprese sono un unico giro a 360° attorno alla testa:
// il primo clip finisce di spalle, il secondo riparte da lì.
// Il primo clip si avvicina piano (zoom digitale) fino a coincidere con
// l'inquadratura più stretta con cui parte il secondo, poi c'è un taglio
// netto "a corrispondenza" senza dissolvenze (che farebbero effetto fantasma).

export const StoryComposition = () => {
  return (
    <Composition
      id="FadeStory"
      component={FadeStory}
      durationInFrames={271}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

export const FadeStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Video
        name="Giro 1 - profilo sinistro verso nuca"
        src={staticFile("giro-1.mp4")}
        from={0}
        durationInFrames={148}
        muted
        objectFit="cover"
        style={{
          width: 1080,
          height: 1920,
          scale: interpolate(frame, [3 * fps, 148], [1, 1.22], {
            easing: Easing.bezier(0.45, 0, 0.55, 1),
            output: "perceptual-scale",
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [3 * fps, 148],
            ["0px 0px", "-56px 0px"],
            {
              easing: Easing.bezier(0.45, 0, 0.55, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      />
      <Video
        name="Giro 2 - nuca verso profilo destro"
        src={staticFile("giro-2.mp4")}
        from={148}
        durationInFrames={123}
        muted
        objectFit="cover"
        style={{ width: 1080, height: 1920 }}
      />
    </AbsoluteFill>
  );
};
