import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Primo giro: dal profilo sinistro fino alla nuca.
// Negli ultimi 2 secondi c'è uno zoom lento che arriva alla stessa
// inquadratura con cui parte il secondo clip.
export const ClipOne: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Video
        name="Giro 1 - profilo sinistro verso nuca"
        src={staticFile("giro-1.mp4")}
        muted
        objectFit="cover"
        style={{
          width: 1080,
          height: 1920,
          scale: interpolate(frame, [90, 150], [1, 1.22], {
            easing: Easing.bezier(0.45, 0, 0.55, 1),
            output: "perceptual-scale",
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [90, 150], ["0px 0px", "-56px 0px"], {
            easing: Easing.bezier(0.45, 0, 0.55, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
