import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAnimationFrame, useMotionValue } from "framer-motion";
import Stickman, { type StickmanPose } from "./Stickman";
import {
  ABOUT_SOFA_PATHS,
  ABOUT_TV_WINDOW_PATHS,
  BLOG_CHAIR_PATHS,
  BLOG_PATHS,
  CAR_OFFSET,
  GARAGE_CAR_PATHS,
  GARAGE_EXTRA_PATHS,
  HOUSE_OFFSET,
  HOUSE_VIEWBOX,
  PROJECTS_PATHS,
  ROOMS,
  STAIR_SEGMENTS,
  WALL_PATHS,
  WAYPOINTS,
  findWaypointPath,
  getRoomForPath,
  type RoomId,
  type WaypointId,
} from "./houseData";

const STROKE = "#262626";
const PAPER = "#FAF8F5";
const HOUSE_OPACITY = 0.6;
/** Sofa path indices (path113, path114, path116, path117, path119) filled opaque to hide stickman behind sofa. */
const SOFA_OPAQUE_INDICES = new Set([0, 1, 3, 4, 6]);
/** Blog chair shell indices (path178, path179) filled opaque to hide stickman thighs/torso inside chair. */
const BLOG_CHAIR_OPAQUE_INDICES = new Set([0, 1]);
/** Constant walking speed in SVG viewBox units per second. */
const WALK_SPEED = 480;
/** Radians of stride cycle per SVG unit traveled. */
const STRIDE_FREQ = 0.022;

const PROJECTS_ROOM_PATHS = PROJECTS_PATHS.slice(0, -1);
const PROJECTS_SIGNPOST_PATH = PROJECTS_PATHS[PROJECTS_PATHS.length - 1];
const BLOG_ROOM_PATHS = BLOG_PATHS.slice(0, -1);
const BLOG_SIGNPOST_PATH = BLOG_PATHS[BLOG_PATHS.length - 1];

function segmentLength(a: WaypointId, b: WaypointId): number {
  const pa = WAYPOINTS[a];
  const pb = WAYPOINTS[b];
  return Math.hypot(pb.x - pa.x, pb.y - pa.y);
}

function pathLength(nodes: WaypointId[]): number {
  let total = 0;
  for (let i = 0; i < nodes.length - 1; i++) {
    total += segmentLength(nodes[i], nodes[i + 1]);
  }
  return total;
}

function targetPoseForRoom(room: RoomId): StickmanPose {
  return room === "about" ? "sitting-about" : "sitting-desk";
}

/** Persistent cutaway house navigation stage rendered below the header. */
export default function HouseNavStage() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeRoom = getRoomForPath(location.pathname);
  const [hoveredRoom, setHoveredRoom] = useState<RoomId | null>(null);
  const targetRoom = hoveredRoom ?? activeRoom;
  const targetSeat = ROOMS[targetRoom].seat;

  const initialSeat = ROOMS[activeRoom].seat;
  const initialPoint = WAYPOINTS[initialSeat];

  const [pose, setPose] = useState<StickmanPose>(() => targetPoseForRoom(activeRoom));
  const poseRef = useRef<StickmanPose>(pose);
  poseRef.current = pose;

  const x = useMotionValue(initialPoint.x);
  const y = useMotionValue(initialPoint.y);
  const walkPhase = useMotionValue(0);
  const facing = useMotionValue(activeRoom === "about" ? 1 : -1);
  const climbFactor = useMotionValue(0);

  const edgeRef = useRef<{ from: WaypointId; to: WaypointId; t: number }>({
    from: initialSeat,
    to: initialSeat,
    t: 1,
  });
  const queueRef = useRef<WaypointId[]>([]);
  const targetSeatRef = useRef<WaypointId>(initialSeat);
  const targetRoomRef = useRef<RoomId>(activeRoom);
  targetRoomRef.current = targetRoom;

  // Recompute shortest path from current mid-segment position whenever target changes.
  useEffect(() => {
    targetSeatRef.current = targetSeat;
    const { from, to, t } = edgeRef.current;

    if (from === to && from === targetSeat) {
      queueRef.current = [];
      return;
    }

    if (from === to) {
      const path = findWaypointPath(from, targetSeat);
      if (path.length >= 2) {
        edgeRef.current = { from: path[0], to: path[1], t: 0 };
        queueRef.current = path.slice(2);
      }
      return;
    }

    const curX = x.get();
    const curY = y.get();
    const pFrom = WAYPOINTS[from];
    const pTo = WAYPOINTS[to];

    const pathFrom = findWaypointPath(from, targetSeat);
    const pathTo = findWaypointPath(to, targetSeat);

    const distViaFrom = Math.hypot(pFrom.x - curX, pFrom.y - curY) + pathLength(pathFrom);
    const distViaTo = Math.hypot(pTo.x - curX, pTo.y - curY) + pathLength(pathTo);

    if (distViaTo <= distViaFrom) {
      queueRef.current = pathTo.slice(1);
    } else {
      edgeRef.current = { from: to, to: from, t: 1 - t };
      queueRef.current = pathFrom.slice(1);
    }
  }, [targetSeat, x, y]);

  useAnimationFrame((_, deltaMs) => {
    const dt = Math.min(deltaMs, 50) / 1000;
    const { from, to } = edgeRef.current;

    // Already seated at destination
    if (from === to && from === targetSeatRef.current && queueRef.current.length === 0) {
      const desiredPose = targetPoseForRoom(targetRoomRef.current);
      if (poseRef.current !== desiredPose) {
        setPose(desiredPose);
      }
      if (targetRoomRef.current !== "about") {
        facing.set(-1);
      }
      climbFactor.set(0);
      return;
    }

    if (poseRef.current !== "walking") {
      setPose("walking");
    }

    let remainingDist = WALK_SPEED * dt;

    while (remainingDist > 0) {
      const curEdge = edgeRef.current;
      const segLen = segmentLength(curEdge.from, curEdge.to);

      if (segLen < 0.001) {
        if (queueRef.current.length > 0) {
          const nextNode = queueRef.current.shift()!;
          edgeRef.current = { from: curEdge.to, to: nextNode, t: 0 };
          continue;
        }
        edgeRef.current = { from: curEdge.to, to: curEdge.to, t: 1 };
        const endPt = WAYPOINTS[curEdge.to];
        x.set(endPt.x);
        y.set(endPt.y);
        break;
      }

      const distLeftOnSeg = segLen * (1 - curEdge.t);
      const isStair = STAIR_SEGMENTS.has(`${curEdge.from}->${curEdge.to}`);
      climbFactor.set(isStair ? 1 : 0);

      const pA = WAYPOINTS[curEdge.from];
      const pB = WAYPOINTS[curEdge.to];
      const dx = pB.x - pA.x;
      if (Math.abs(dx) > 1) {
        facing.set(dx > 0 ? 1 : -1);
      }

      if (remainingDist < distLeftOnSeg) {
        const nextT = curEdge.t + remainingDist / segLen;
        edgeRef.current = { ...curEdge, t: nextT };
        x.set(pA.x + dx * nextT);
        y.set(pA.y + (pB.y - pA.y) * nextT);
        walkPhase.set(walkPhase.get() + remainingDist * STRIDE_FREQ);
        remainingDist = 0;
      } else {
        remainingDist -= distLeftOnSeg;
        walkPhase.set(walkPhase.get() + distLeftOnSeg * STRIDE_FREQ);
        x.set(pB.x);
        y.set(pB.y);

        if (queueRef.current.length > 0) {
          const nextNode = queueRef.current.shift()!;
          edgeRef.current = { from: curEdge.to, to: nextNode, t: 0 };
        } else {
          edgeRef.current = { from: curEdge.to, to: curEdge.to, t: 1 };
          remainingDist = 0;
        }
      }
    }
  });

  const handleRoomClick = (room: RoomId) => {
    navigate(ROOMS[room].route);
  };

  const renderInteractiveRoom = (roomId: RoomId) => {
    const room = ROOMS[roomId];
    const isActive = activeRoom === roomId;
    const isHovered = hoveredRoom === roomId;
    return (
      <rect
        key={roomId}
        x={room.hitbox.x}
        y={room.hitbox.y}
        width={room.hitbox.width}
        height={room.hitbox.height}
        fill={STROKE}
        fillOpacity={isHovered ? 0.045 : isActive ? 0.015 : 0}
        className="cursor-pointer transition-opacity duration-200 outline-none"
        role="link"
        tabIndex={0}
        aria-label={`Navigate to ${room.label}`}
        aria-current={isActive ? "page" : undefined}
        onMouseEnter={() => setHoveredRoom(roomId)}
        onMouseLeave={() => setHoveredRoom((prev) => (prev === roomId ? null : prev))}
        onFocus={() => setHoveredRoom(roomId)}
        onBlur={() => setHoveredRoom((prev) => (prev === roomId ? null : prev))}
        onClick={() => handleRoomClick(roomId)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleRoomClick(roomId);
          }
        }}
      />
    );
  };

  return (
    <section aria-label="House navigation" className="w-full px-6 pt-8 pb-2">
      <div className="mx-auto w-full max-w-xl">
        <svg
          viewBox={HOUSE_VIEWBOX}
          className="w-full h-auto block select-none overflow-visible"
          role="navigation"
          aria-label="Rooms navigation"
        >
          {/* Subtle room hover/active highlights behind line art */}
          {renderInteractiveRoom("projects")}
          {renderInteractiveRoom("blog")}
          {renderInteractiveRoom("about")}

          {/* Decorative Garage (layer5: car, stairs, door, opener) */}
          <g
            transform={HOUSE_OFFSET}
            fill="none"
            stroke={STROKE}
            strokeOpacity={HOUSE_OPACITY}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            pointerEvents="none"
          >
            <g transform={CAR_OFFSET}>
              {GARAGE_CAR_PATHS.map((d, idx) => (
                <path key={idx} d={d} />
              ))}
            </g>
            {GARAGE_EXTRA_PATHS.map((d, idx) => (
              <path key={idx} d={d} />
            ))}
          </g>

          {/* About room TV & window (layer1 without sofa) */}
          <g
            transform={HOUSE_OFFSET}
            fill="none"
            stroke={STROKE}
            strokeOpacity={HOUSE_OPACITY}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            pointerEvents="none"
          >
            {ABOUT_TV_WINDOW_PATHS.map((d, idx) => (
              <path key={idx} d={d} />
            ))}
          </g>

          {/* Projects room (layer6 without signpost) & Blog room (layer7 without signpost) */}
          <g
            transform={HOUSE_OFFSET}
            fill="none"
            stroke={STROKE}
            strokeOpacity={HOUSE_OPACITY}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            pointerEvents="none"
          >
            {PROJECTS_ROOM_PATHS.map((d, idx) => (
              <path key={`p-${idx}`} d={d} />
            ))}
            {BLOG_ROOM_PATHS.map((d, idx) => (
              <path key={`b-${idx}`} d={d} />
            ))}
          </g>

          {/* Animated Stickman */}
          <Stickman
            x={x}
            y={y}
            walkPhase={walkPhase}
            facing={facing}
            climbFactor={climbFactor}
            pose={pose}
          />

          {/* Opaque structural walls & center hallway wall rendered above stickman */}
          <g fill={PAPER} pointerEvents="none">
            {/* Top flat roof slab */}
            <rect x={114} y={207} width={1661} height={26} />
            {/* Left & right exterior walls */}
            <rect x={112} y={207} width={28} height={819} />
            <rect x={1747} y={207} width={30} height={819} />
            {/* Bottom foundation slab */}
            <rect x={112} y={990} width={1665} height={36} />
            {/* 2nd-floor slab (leaving x=768..980 open for stairs) */}
            <rect x={138} y={600} width={630} height={28} />
            <rect x={980} y={600} width={770} height={28} />
            {/* Center signpost hallway opaque wall */}
            <rect x={765} y={233} width={407} height={367} />
            {/* Ground-floor wall between Garage and About */}
            <rect x={1159} y={628} width={14} height={364} />
          </g>

          {/* House walls (layer4) + signpost outlines above opaque walls */}
          <g
            transform={HOUSE_OFFSET}
            fill="none"
            stroke={STROKE}
            strokeOpacity={HOUSE_OPACITY}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={4}
            pointerEvents="none"
          >
            {WALL_PATHS.map((d, idx) => (
              <path key={idx} d={d} />
            ))}
          </g>
          <g
            transform={HOUSE_OFFSET}
            fill="none"
            stroke={STROKE}
            strokeOpacity={HOUSE_OPACITY}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            pointerEvents="none"
          >
            <path d={PROJECTS_SIGNPOST_PATH} />
            <path d={BLOG_SIGNPOST_PATH} />
          </g>

          {/* Signpost labels in Caprasimo + clickable overlays for signposts */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredRoom("projects")}
            onMouseLeave={() => setHoveredRoom((prev) => (prev === "projects" ? null : prev))}
            onClick={() => handleRoomClick("projects")}
          >
            <rect x={785} y={250} width={365} height={102} fill="transparent" />
            <text
              x={978}
              y={301}
              textAnchor="middle"
              dominantBaseline="central"
              fill={STROKE}
              fillOpacity={HOUSE_OPACITY}
              fontSize={44}
              className="font-display font-normal pointer-events-none"
            >
              Projects
            </text>
          </g>

          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredRoom("blog")}
            onMouseLeave={() => setHoveredRoom((prev) => (prev === "blog" ? null : prev))}
            onClick={() => handleRoomClick("blog")}
          >
            <rect x={780} y={375} width={345} height={102} fill="transparent" />
            <text
              x={952}
              y={426}
              textAnchor="middle"
              dominantBaseline="central"
              fill={STROKE}
              fillOpacity={HOUSE_OPACITY}
              fontSize={44}
              className="font-display font-normal pointer-events-none"
            >
              Blog
            </text>
          </g>

          {/* Opaque Blog chair & About sofa rendered above stickman for natural occlusion */}
          <g
            transform={HOUSE_OFFSET}
            stroke={STROKE}
            strokeOpacity={HOUSE_OPACITY}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            pointerEvents="none"
          >
            {BLOG_CHAIR_PATHS.map((d, idx) => (
              <path
                key={`bc-${idx}`}
                d={d}
                fill={BLOG_CHAIR_OPAQUE_INDICES.has(idx) ? PAPER : "none"}
              />
            ))}
            {ABOUT_SOFA_PATHS.map((d, idx) => (
              <path
                key={`sofa-${idx}`}
                d={d}
                fill={SOFA_OPAQUE_INDICES.has(idx) ? PAPER : "none"}
              />
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}
