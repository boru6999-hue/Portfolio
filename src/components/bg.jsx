import React from "react";
import FloatingLines from "./ui/FloatingLines";

export default function Bg() {
  return (
<div style={{ width: '100%', height: '1500px', position: 'relative' }}>
  <FloatingLines 
    enabledWaves={["bottom","top"]}
    // Array - specify line count per wave; Number - same count for all waves
    lineCount={3}
    // Array - specify line distance per wave; Number - same distance for all waves
    lineDistance={100}
    bendRadius={30}
    bendStrength={-15}
    interactive={true}
    parallax={true}
  />
</div>
  );
}
