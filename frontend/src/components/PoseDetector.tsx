"use client";
import { useEffect, useRef, useState } from "react";
import {
  FilesetResolver,
  PoseLandmarker,
  type PoseLandmarkerResult,
} from "@mediapipe/tasks-vision";

interface Props {
  running: boolean;
  flaggedJoints?: Set<number>;
  onResults?: (r: PoseLandmarkerResult) => void;
}

// Mediapipe BlazePose connections (subset)
const CONNECTIONS: [number, number][] = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24],
  [23, 25], [25, 27], [27, 29], [27, 31],
  [24, 26], [26, 28], [28, 30], [28, 32],
];

export function PoseDetector({ running, flaggedJoints, onResults }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("Initializing camera…");

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        setStatus("Loading pose model…");
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm",
        );
        if (cancelled) return;
        const landmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numPoses: 1,
        });
        if (cancelled) return;
        landmarkerRef.current = landmarker;

        setStatus("Requesting camera…");
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720, facingMode: "user" },
          audio: false,
        });
        if (cancelled) return;
        const video = videoRef.current!;
        video.srcObject = stream;
        await video.play();
        setStatus("");
      } catch (e: any) {
        console.error(e);
        setError(e?.message ?? "Failed to initialize camera/model.");
      }
    }
    init();
    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const v = videoRef.current;
      const s = v?.srcObject as MediaStream | null;
      s?.getTracks().forEach((t) => t.stop());
      landmarkerRef.current?.close();
    };
  }, []);

  useEffect(() => {
    function loop() {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const landmarker = landmarkerRef.current;
      if (!video || !canvas || !landmarker || video.readyState < 2) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      // Match canvas to video natural size
      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      const ts = performance.now();
      if (ts - lastRef.current > 33 && running) {
        lastRef.current = ts;
        const result = landmarker.detectForVideo(video, ts);
        draw(canvas, result, flaggedJoints);
        onResults?.(result);
      } else if (!running) {
        const ctx = canvas.getContext("2d");
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [running, flaggedJoints, onResults]);

  return (
    <div className="relative w-full h-full bg-black rounded-2xl overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover [transform:scaleX(-1)]"
        playsInline
        muted
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full [transform:scaleX(-1)] pointer-events-none"
      />
      {(status || error) && (
        <div className="absolute inset-0 grid place-items-center text-center p-6 bg-black/60">
          <div>
            <div className={error ? "text-destructive" : "text-primary"}>
              {error ?? status}
            </div>
            {error && (
              <p className="mt-2 text-xs text-muted-foreground max-w-xs">
                Grant camera permission and reload. Pose model loads from CDN on
                first run.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function draw(
  canvas: HTMLCanvasElement,
  result: PoseLandmarkerResult,
  flagged?: Set<number>,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const landmarks = result.landmarks?.[0];
  if (!landmarks) return;

  const good = "#22e6a4";
  const bad = "#ff5b6e";

  // Bones
  ctx.lineWidth = 4;
  for (const [a, b] of CONNECTIONS) {
    const pa = landmarks[a];
    const pb = landmarks[b];
    if (!pa || !pb) continue;
    const flaggedBone = flagged?.has(a) || flagged?.has(b);
    ctx.strokeStyle = flaggedBone ? bad : good;
    ctx.beginPath();
    ctx.moveTo(pa.x * canvas.width, pa.y * canvas.height);
    ctx.lineTo(pb.x * canvas.width, pb.y * canvas.height);
    ctx.stroke();
  }
  // Joints
  landmarks.forEach((p, i) => {
    const isFlagged = flagged?.has(i);
    ctx.fillStyle = isFlagged ? bad : good;
    ctx.beginPath();
    ctx.arc(p.x * canvas.width, p.y * canvas.height, 5, 0, Math.PI * 2);
    ctx.fill();
  });
}
