'use client';

/* ============================================
   CSS 3D ALTIN EV — BÜYÜK BOYUT
   ============================================ */

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}
function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function Piece({
  progress, scatterX, scatterY, scatterZ,
  scatterRotX, scatterRotY, scatterRotZ,
  style, children,
}: {
  progress: number;
  scatterX: number; scatterY: number; scatterZ: number;
  scatterRotX: number; scatterRotY: number; scatterRotZ: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const p = easeInOutQuad(progress);
  return (
    <div
      style={{
        position: 'absolute',
        transform: `
          translate3d(${lerp(scatterX, 0, p)}px, ${lerp(scatterY, 0, p)}px, ${lerp(scatterZ, 0, p)}px)
          rotateX(${lerp(scatterRotX, 0, p)}deg)
          rotateY(${lerp(scatterRotY, 0, p)}deg)
          rotateZ(${lerp(scatterRotZ, 0, p)}deg)
        `,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ====== EV PARÇALARI (BÜYÜK BOYUT) ====== */

const G = '#C9A96E';
const GL = '#D4B87A';
const GD = '#B8944F';
const GC = '#E8D5B0';

function Foundation() {
  return (
    <div style={{
      width: 620, height: 38,
      background: `linear-gradient(180deg, ${GD} 0%, #8B7355 100%)`,
      borderRadius: 4,
      borderBottom: `5px solid ${GC}`,
      boxShadow: `0 6px 24px rgba(201,169,110,0.3)`,
    }} />
  );
}

function Wall({ w = 540, h = 480 }: { w?: number; h?: number }) {
  return (
    <div style={{
      width: w, height: h,
      background: `linear-gradient(180deg, ${GL} 0%, ${G} 40%, ${GD} 100%)`,
      borderRadius: 4,
      boxShadow: `inset 0 0 60px rgba(0,0,0,0.12), 0 0 30px rgba(201,169,110,0.15)`,
    }} />
  );
}

function SideWall() {
  return (
    <div style={{
      width: 18, height: 480,
      background: `linear-gradient(90deg, ${GD} 0%, ${G} 50%, ${GL} 100%)`,
      borderRadius: 3,
      boxShadow: `0 0 20px rgba(201,169,110,0.12)`,
    }} />
  );
}

function Window() {
  return (
    <div style={{
      width: 130, height: 145,
      background: 'linear-gradient(135deg, #8899BB 0%, #AABBCC 100%)',
      borderRadius: 8,
      border: `5px solid ${G}`,
      boxShadow: `inset 0 0 40px rgba(100,150,200,0.25), 0 0 25px rgba(201,169,110,0.12)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'absolute', width: 3, height: '100%', background: G, opacity: 0.45 }} />
      <div style={{ position: 'absolute', height: 3, width: '100%', background: G, opacity: 0.45 }} />
    </div>
  );
}

function Door() {
  return (
    <div style={{
      width: 150, height: 340,
      background: 'linear-gradient(180deg, #1A1008 0%, #2A1A0A 100%)',
      borderRadius: '10px 10px 0 0',
      border: `3px solid ${GC}`,
      boxShadow: `0 0 25px rgba(201,169,110,0.18)`,
      display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexDirection: 'column',
      paddingBottom: 40,
    }}>
      <div style={{
        width: 14, height: 14, borderRadius: '50%',
        background: GC,
        boxShadow: `0 0 16px rgba(201,169,110,0.5)`,
        marginLeft: 60,
      }} />
    </div>
  );
}

function RoofPanel({ w = 380, left = true }: { w?: number; left?: boolean }) {
  return (
    <div style={{
      width: w, height: 15,
      background: `linear-gradient(180deg, #8B7355 0%, #A68A56 50%, #7A6240 100%)`,
      borderRadius: 3,
      transform: `rotate(${left ? '-21deg' : '21deg'})`,
      transformOrigin: left ? 'right bottom' : 'left bottom',
      boxShadow: `0 3px 18px rgba(201,169,110,0.2)`,
    }} />
  );
}

function Chimney() {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        width: 48, height: 180,
        background: `linear-gradient(180deg, ${GD} 0%, #8B7355 100%)`,
        borderRadius: 4,
        boxShadow: `0 0 16px rgba(201,169,110,0.12)`,
      }} />
      <div style={{
        width: 64, height: 10, background: G, borderRadius: 3,
        position: 'absolute', top: -5, left: -8,
        boxShadow: `0 0 14px rgba(201,169,110,0.35)`,
      }} />
    </div>
  );
}

function Steps() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{
          width: 260 - i * 42, height: 12,
          background: `linear-gradient(180deg, ${G} 0%, ${GD} 100%)`,
          borderRadius: 3,
          boxShadow: `0 3px 10px rgba(201,169,110,0.18)`,
        }} />
      ))}
    </div>
  );
}

function GoldRidge() {
  return (
    <div style={{
      width: 6, height: 460,
      background: `linear-gradient(180deg, ${G}, ${GC}, ${G})`,
      borderRadius: 3,
      boxShadow: `0 0 25px rgba(201,169,110,0.35)`,
    }} />
  );
}

/* ====== ANA SAHNE ====== */

interface Building3DProps {
  scrollProgress?: number;
  className?: string;
}

export default function Building3D({ scrollProgress = 0, className = '' }: Building3DProps) {
  const p = scrollProgress;
  const R = 500; // scatter radius (larger = pieces fly farther)

  return (
    <div className={className} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      perspective: 1200,
      perspectiveOrigin: '50% 42%',
      background: 'radial-gradient(ellipse at 50% 42%, rgba(201,169,110,0.05) 0%, transparent 70%)',
    }}>
      {/* 3D Scene */}
      <div style={{
        position: 'relative',
        width: 640, height: 760,
        transform: `rotateX(${14 + p * 10}deg) rotateY(${-22 + p * 36}deg) scale(1.05)`,
        transformStyle: 'preserve-3d',
      }}>
        {/* Foundation */}
        <Piece progress={p} scatterX={0} scatterY={R * 0.7} scatterZ={30}
               scatterRotX={35} scatterRotY={8} scatterRotZ={0}
               style={{ top: 720, left: 10 }}>
          <Foundation />
        </Piece>

        {/* Back wall */}
        <Piece progress={p} scatterX={0} scatterY={-R * 0.2} scatterZ={R * 0.8}
               scatterRotX={25} scatterRotY={0} scatterRotZ={0}
               style={{ top: 240, left: 40 }}>
          <Wall w={530} h={470} />
        </Piece>

        {/* Front wall + door */}
        <Piece progress={p} scatterX={0} scatterY={-R * 0.2} scatterZ={-R * 0.8}
               scatterRotX={-25} scatterRotY={0} scatterRotZ={0}
               style={{ top: 240, left: 40 }}>
          <div style={{ position: 'relative' }}>
            <Wall w={530} h={470} />
            <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', marginBottom: -3 }}>
              <Door />
            </div>
          </div>
        </Piece>

        {/* Left wall */}
        <Piece progress={p} scatterX={R * 0.8} scatterY={-R * 0.15} scatterZ={0}
               scatterRotX={0} scatterRotY={0} scatterRotZ={22}
               style={{ top: 240, left: 22 }}>
          <SideWall />
        </Piece>

        {/* Right wall */}
        <Piece progress={p} scatterX={-R * 0.8} scatterY={-R * 0.15} scatterZ={0}
               scatterRotX={0} scatterRotY={0} scatterRotZ={-22}
               style={{ top: 240, left: 578 }}>
          <SideWall />
        </Piece>

        {/* Left window */}
        <Piece progress={p} scatterX={R * 0.55} scatterY={-R * 0.3} scatterZ={R * 0.3}
               scatterRotX={45} scatterRotY={0} scatterRotZ={0}
               style={{ top: 370, left: 12 }}>
          <Window />
        </Piece>

        {/* Right window */}
        <Piece progress={p} scatterX={-R * 0.55} scatterY={-R * 0.3} scatterZ={R * 0.3}
               scatterRotX={-45} scatterRotY={0} scatterRotZ={0}
               style={{ top: 370, left: 565 }}>
          <Window />
        </Piece>

        {/* Roof left */}
        <Piece progress={p} scatterX={R * 0.6} scatterY={-R * 0.7} scatterZ={40}
               scatterRotX={0} scatterRotY={0} scatterRotZ={32}
               style={{ top: 222, left: -8 }}>
          <RoofPanel w={380} left={true} />
        </Piece>

        {/* Roof right */}
        <Piece progress={p} scatterX={-R * 0.6} scatterY={-R * 0.7} scatterZ={40}
               scatterRotX={0} scatterRotY={0} scatterRotZ={-32}
               style={{ top: 222, left: 248 }}>
          <RoofPanel w={380} left={false} />
        </Piece>

        {/* Gold ridge */}
        <Piece progress={p} scatterX={0} scatterY={-R * 0.9} scatterZ={0}
               scatterRotX={0} scatterRotY={55} scatterRotZ={0}
               style={{ top: 20, left: 317 }}>
          <GoldRidge />
        </Piece>

        {/* Chimney */}
        <Piece progress={p} scatterX={-R * 0.35} scatterY={-R * 1.0} scatterZ={R * 0.2}
               scatterRotX={25} scatterRotY={18} scatterRotZ={18}
               style={{ top: 25, left: 430 }}>
          <Chimney />
        </Piece>

        {/* Steps */}
        <Piece progress={p} scatterX={0} scatterY={R * 0.4} scatterZ={-R * 0.55}
               scatterRotX={65} scatterRotY={0} scatterRotZ={0}
               style={{ top: 710, left: 190 }}>
          <Steps />
        </Piece>
      </div>

      {/* Gold particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            borderRadius: '50%',
            background: G,
            opacity: 0.1 + Math.random() * 0.35,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `pulse ${2 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }} />
        ))}
      </div>
    </div>
  );
}
