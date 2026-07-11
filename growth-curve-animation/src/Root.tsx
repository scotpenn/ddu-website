import "./index.css";
import { Composition } from "remotion";
import { GrowthCurveAnimation } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GrowthCurve"
        component={GrowthCurveAnimation}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
