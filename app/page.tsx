
"use client";

import { Canvas } from "@react-three/fiber";
import { useControls } from "leva";
import Scene from "./components/Scene";
import RangeGraph from "./components/RangeGraph";
import { useState, useEffect } from "react";

export default function Home() {
  const { angle, velocity, gravity } = useControls({
    angle: { value: 45, min: 5, max: 85 },
    velocity: { value: 25, min: 5, max: 60 },
    gravity: {
      options: { Earth: 9.8, Moon: 1.62, Mars: 3.7 }
    }
  });

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [graphData, setGraphData] = useState<any[]>([]);

  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => {
      setTime(t => {
        const nt = t + 0.05;
        const rad = angle * Math.PI / 180;
        const x = velocity * Math.cos(rad) * nt;
        const y = velocity * Math.sin(rad) * nt - 0.5 * gravity * nt * nt;
        if (y >= 0) setGraphData(d => [...d, { t: nt, x }]);
        return nt;
      });
    }, 50);
    return () => clearInterval(i);
  }, [running]);

  const exportCSV = () => {
    const rows = ["time,range"];
    graphData.forEach(d => rows.push(`${d.t},${d.x}`));
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "trajectory.csv";
    a.click();
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [12, 8, 12] }}>
        <Scene angle={angle} velocity={velocity} gravity={gravity} time={time} />
      </Canvas>

      <div className="panel" style={{ position: "absolute", bottom: 20, left: 20 }}>
        <button onClick={() => setRunning(true)}>🚀 Launch</button>
        <button onClick={() => setRunning(false)} style={{ marginLeft: 10 }}>⏸ Pause</button>
        <button onClick={exportCSV} style={{ marginLeft: 10 }}>📊 Export CSV</button>
      </div>

      <div className="panel" style={{ position: "absolute", top: 20, right: 20 }}>
        <RangeGraph data={graphData} />
      </div>
    </div>
  );
}
