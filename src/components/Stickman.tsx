import { motion, useTransform, type MotionValue } from "framer-motion";
import { STICKMAN_HEAD_PATH } from "./houseData";

export type StickmanPose = "sitting-about" | "walking" | "sitting-desk";

interface StickmanProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  walkPhase: MotionValue<number>;
  facing: MotionValue<number>;
  climbFactor: MotionValue<number>;
  pose: StickmanPose;
}

const STROKE = "#262626";
const BG_FILL = "#FAF8F5";
const THIGH_LEN = 58;
const SHIN_LEN = 54;
const UPPER_ARM_LEN = 42;
const FOREARM_LEN = 36;

function computeLegPath(phase: number, climb: number, isRight: boolean): string {
  const p = isRight ? phase + Math.PI : phase;
  const hipY = -112 - Math.abs(Math.sin(phase)) * (4 + climb * 3);
  const swingAmp = 0.48 + climb * 0.14;
  // Angle 0 = straight down (+Y). Positive = forward (+X), negative = back (-X).
  const thighAngle = Math.sin(p) * swingAmp + climb * 0.12;
  const liftPhase = Math.max(0, Math.sin(p + 0.5));
  const kneeBend = 0.15 + liftPhase * (0.45 + climb * 0.55);
  const shinAngle = thighAngle - kneeBend;

  const kneeX = Math.sin(thighAngle) * THIGH_LEN;
  const kneeY = hipY + Math.cos(thighAngle) * THIGH_LEN;
  const footX = kneeX + Math.sin(shinAngle) * SHIN_LEN;
  const footY = kneeY + Math.cos(shinAngle) * SHIN_LEN;

  return `M 0 ${hipY.toFixed(1)} L ${kneeX.toFixed(1)} ${kneeY.toFixed(1)} L ${footX.toFixed(1)} ${footY.toFixed(1)}`;
}

function computeArmPath(phase: number, climb: number, isRight: boolean): string {
  // Arms swing opposite to legs
  const p = isRight ? phase : phase + Math.PI;
  const bob = -Math.abs(Math.sin(phase)) * (4 + climb * 3);
  const shoulderX = 2;
  const shoulderY = -176 + bob;
  const swingAmp = 0.45 + climb * 0.1;
  const upperAngle = Math.sin(p) * swingAmp;
  const elbowBend = 0.35 + Math.max(0, Math.sin(p)) * 0.35;
  const foreAngle = upperAngle + elbowBend;

  const elbowX = shoulderX + Math.sin(upperAngle) * UPPER_ARM_LEN;
  const elbowY = shoulderY + Math.cos(upperAngle) * UPPER_ARM_LEN;
  const handX = elbowX + Math.sin(foreAngle) * FOREARM_LEN;
  const handY = elbowY + Math.cos(foreAngle) * FOREARM_LEN;

  return `M ${shoulderX} ${shoulderY.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} L ${handX.toFixed(1)} ${handY.toFixed(1)}`;
}

function computeTorsoPath(phase: number, climb: number): string {
  const bob = -Math.abs(Math.sin(phase)) * (4 + climb * 3);
  const lean = 2 + climb * 5;
  return `M 0 ${(-112 + bob).toFixed(1)} Q ${(lean * 0.6).toFixed(1)} ${(-148 + bob).toFixed(1)} ${lean.toFixed(1)} ${(-186 + bob).toFixed(1)}`;
}

function computeHeadX(climb: number): number {
  return 2 + climb * 5;
}

function computeHeadY(phase: number, climb: number): number {
  return -Math.abs(Math.sin(phase)) * (4 + climb * 3);
}

/** Articulated hand-drawn stickman driven by Framer Motion MotionValues. */
export default function Stickman({
  x,
  y,
  walkPhase,
  facing,
  climbFactor,
  pose,
}: StickmanProps) {
  const leftLegD = useTransform([walkPhase, climbFactor], ([p, c]) =>
    computeLegPath(p as number, c as number, false)
  );
  const rightLegD = useTransform([walkPhase, climbFactor], ([p, c]) =>
    computeLegPath(p as number, c as number, true)
  );
  const leftArmD = useTransform([walkPhase, climbFactor], ([p, c]) =>
    computeArmPath(p as number, c as number, false)
  );
  const rightArmD = useTransform([walkPhase, climbFactor], ([p, c]) =>
    computeArmPath(p as number, c as number, true)
  );
  const torsoD = useTransform([walkPhase, climbFactor], ([p, c]) =>
    computeTorsoPath(p as number, c as number)
  );
  const headX = useTransform(climbFactor, (c) => computeHeadX(c));
  const headY = useTransform([walkPhase, climbFactor], ([p, c]) =>
    computeHeadY(p as number, c as number)
  );

  return (
    <motion.g
      style={{ x, y }}
      fill="none"
      stroke={STROKE}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      pointerEvents="none"
    >
      {pose === "sitting-about" && (
        <motion.g
          initial={{ y: -12, opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          {/* Back of head peeking above the sofa backrest (no eyes visible) */}
          <g transform="translate(0, 62)">
            <path
              d={STICKMAN_HEAD_PATH}
              transform="translate(-590, -567)"
              fill={BG_FILL}
              stroke={STROKE}
              strokeWidth={4.5}
            />
          </g>
          {/* Upper back/shoulders visible above the sofa backrest (top edge ~ y=-103) */}
          <path d="M -18 -102 Q -14 -126 0 -132 Q 14 -126 18 -102" />
          {/* Relaxed right arm & hand resting along the top edge of the sofa */}
          <path d="M 16 -122 Q 34 -116 40 -105" />
        </motion.g>
      )}

      {pose === "walking" && (
        <motion.g style={{ scaleX: facing }}>
          <motion.path d={leftLegD} />
          <motion.path d={leftArmD} />
          <motion.path d={torsoD} />
          <motion.path d={rightLegD} />
          <motion.path d={rightArmD} />
          <motion.g style={{ x: headX, y: headY }}>
            <path
              d={STICKMAN_HEAD_PATH}
              transform="translate(-590, -567)"
              fill={BG_FILL}
              stroke={STROKE}
              strokeWidth={4.5}
            />
            {/* Side-profile eyes facing direction of travel (+X) */}
            <path d="M 4 -221 L 4 -213" />
            <path d="M 12 -221 L 12 -213" />
          </motion.g>
        </motion.g>
      )}

      {pose === "sitting-desk" && (
        <motion.g
          style={{ scaleX: facing }}
          initial={{ y: -8 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
        >
          {/* Seated thighs + shins down to the floor */}
          <path d="M -6 -58 L 32 -58 L 34 -2" />
          <path d="M 0 -56 L 38 -56 L 40 -2" />
          {/* Back arm + forearm resting on desk */}
          <path d="M 6 -122 L 24 -94 L 54 -94" />
          {/* Torso slightly leaned forward toward monitor */}
          <path d="M -4 -58 Q 2 -94 6 -132" />
          {/* Front arm + hand resting on desk/keyboard */}
          <path d="M 6 -120 L 28 -91 L 62 -93" />
          {/* Head looking forward at the monitor */}
          <g transform="translate(6, 54)">
            <path
              d={STICKMAN_HEAD_PATH}
              transform="translate(-590, -567)"
              fill={BG_FILL}
              stroke={STROKE}
              strokeWidth={4.5}
            />
            {/* Eyes looking forward at the monitor */}
            <path d="M 4 -221 L 4 -213" />
            <path d="M 12 -221 L 12 -213" />
          </g>
        </motion.g>
      )}
    </motion.g>
  );
}
