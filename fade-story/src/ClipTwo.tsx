import { Video } from "@remotion/media";
import { AbsoluteFill, staticFile } from "remotion";

// Secondo giro: parte dalla nuca e torna verso il profilo.
// Usa giro-2-lento.mp4: giro-2.mp4 rallentato a 0.82x con frame interpolati
// (123 → 148 frame) per durare come il primo clip senza frame ripetuti.
// I frame interpolati sono più morbidi, quindi c'è un leggero unsharp per
// tornare alla nitidezza dell'originale:
// ffmpeg -i giro-2.mp4 -an -vf "setpts=PTS/0.82,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,unsharp=5:5:0.25:5:5:0.0" -crf 12 giro-2-lento.mp4
export const ClipTwo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Video
        name="Giro 2 - nuca verso profilo"
        src={staticFile("giro-2-lento.mp4")}
        muted
        objectFit="cover"
        style={{ width: 1080, height: 1920 }}
      />
    </AbsoluteFill>
  );
};
