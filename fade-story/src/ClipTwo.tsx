import { Video } from "@remotion/media";
import { AbsoluteFill, staticFile } from "remotion";

// Secondo giro: parte dalla nuca e torna verso il profilo.
export const ClipTwo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Video
        name="Giro 2 - nuca verso profilo"
        src={staticFile("giro-2.mp4")}
        muted
        objectFit="cover"
        style={{ width: 1080, height: 1920 }}
      />
    </AbsoluteFill>
  );
};
