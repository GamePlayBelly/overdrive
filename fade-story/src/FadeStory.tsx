import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ClipOne } from "./ClipOne";
import { ClipTwo } from "./ClipTwo";

// "Whip pan": il primo clip esce a sinistra, il secondo entra da destra
// in 12 frame (0.4 s). Lo scorrimento è sfocato solo in orizzontale, come lo
// sfocato di movimento di una vera panoramica veloce, e la sfocatura è al
// massimo a metà transizione (frame 138 → 150).
export const FadeStory: React.FC = () => {
  const frame = useCurrentFrame();

  const blur = interpolate(frame, [138, 144, 150], [0, 46, 0], {
    easing: [Easing.out(Easing.quad), Easing.in(Easing.quad)],
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      name="Whip pan blur"
      style={{
        backgroundColor: "black",
        filter: blur > 0.01 ? "url(#whip-blur)" : "none",
      }}
    >
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter
          id="whip-blur"
          filterUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={1080}
          height={1920}
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation={`${blur} 0`} edgeMode="duplicate" />
        </filter>
      </svg>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Giro 1" durationInFrames={150}>
          <ClipOne />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({
            durationInFrames: 12,
            easing: Easing.bezier(0.7, 0, 0.25, 1),
          })}
        />
        <TransitionSeries.Sequence name="Giro 2" durationInFrames={123}>
          <ClipTwo />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
