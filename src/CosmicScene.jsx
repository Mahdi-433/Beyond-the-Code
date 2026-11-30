
import React, { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";import {
  Stars,
  Sparkles,
  Float,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

const buildings = [
  { x: -12, z: -10, h: 9, w: 3, d: 3 },
  { x: -7, z: -16, h: 14, w: 3, d: 3 },
  { x: 8, z: -13, h: 11, w: 3, d: 4 },
  { x: 13, z: -7, h: 16, w: 4, d: 3 },
  { x: -15, z: 1, h: 12, w: 3, d: 3 },
  { x: 15, z: 5, h: 10, w: 3, d: 3 },
  { x: -11, z: 13, h: 15, w: 4, d: 4 },
  { x: 11, z: 15, h: 13, w: 3, d: 4 },
  { x: -20, z: -15, h: 18, w: 4, d: 4 },
  { x: 21, z: -18, h: 20, w: 4, d: 4 },
  { x: 22, z: 12, h: 16, w: 4, d: 4 },
  { x: -22, z: 17, h: 19, w: 4, d: 4 },
];

function Building({ x, z, h, w, d }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color="#10142c"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      <mesh position={[0, h / 2, d / 2 + 0.015]}>
        <boxGeometry args={[w * 0.72, h * 0.86, 0.035]} />
        <meshBasicMaterial
          color="#5637c9"
          transparent
          opacity={0.3}
        />
      </mesh>

      <mesh position={[0, h + 0.04, 0]}>
        <boxGeometry args={[w + 0.15, 0.12, d + 0.15]} />
        <meshBasicMaterial color="#35d9ff" />
      </mesh>

      <pointLight
        position={[0, h, 0]}
        color="#654bff"
        intensity={2}
        distance={h * 1.5}
      />
    </group>
  );
}

function FloatingIsland({ position, scale = 1 }) {
  const island = useRef();

  useFrame((state) => {
    if (island.current) {
      island.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.7 + position[0]) * 0.25;
      island.current.rotation.y += 0.0015;
    }
  });

  return (
    <group ref={island} position={position} scale={scale}>
      <mesh>
        <cylinderGeometry args={[2.8, 1.5, 1.2, 7]} />
        <meshStandardMaterial
          color="#171c3a"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[2.85, 2.85, 0.08, 7]} />
        <meshBasicMaterial color="#4d3dff" />
      </mesh>

      <mesh position={[0, 1.15, 0]}>
        <torusGeometry args={[1.2, 0.035, 12, 64]} />
        <meshBasicMaterial color="#42dcff" />
      </mesh>

      <pointLight position={[0, 1, 0]} color="#634bff" intensity={5} distance={9} />
    </group>
  );
}

function Portal({ position, color, onSelect }) {
  const ring = useRef();

  useFrame((state, delta) => {
    if (ring.current) {
      ring.current.rotation.z += delta * 0.45;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={ring}
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.();
        }}
      >
        <torusGeometry args={[1.25, 0.075, 16, 80]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.();
        }}
      >
        <circleGeometry args={[1.15, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      <pointLight color={color} intensity={4} distance={7} />
    </group>
  );
}


function Player({ onMove, controlsEnabled = true }) {
  const player = useRef();
  const keys = useRef({});
  const velocityY = useRef(0);
  const grounded = useRef(true);

  const cameraYaw = useRef(0);
  const cameraPitch = useRef(0.22);

  const { camera, gl } = useThree();

  // Keyboard controls
  useEffect(() => {
    const down = (event) => {
        if (!controlsEnabled) return;
        const key = event.key.toLowerCase();

      if (
        ["w", "a", "s", "d", "arrowup", "arrowdown",
         "arrowleft", "arrowright", " "].includes(key)
      ) {
        event.preventDefault();
      }

      keys.current[key] = true;
    };

    const up = (event) => {
      keys.current[event.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [controlsEnabled]);

  // Mouse look + Pointer Lock
  useEffect(() => {
    const canvas = gl.domElement;

    const activateMouse = () => {
      if (!controlsEnabled) return;

      if (document.pointerLockElement !== canvas) {
        canvas.requestPointerLock?.();
      }
    };

    const handleMouseMove = (event) => {
      if (document.pointerLockElement !== canvas || !controlsEnabled) return;

      const sensitivity = 0.0025;

      cameraYaw.current -= event.movementX * sensitivity;
      cameraPitch.current -= event.movementY * sensitivity;

      cameraPitch.current = THREE.MathUtils.clamp(
        cameraPitch.current,
        -0.25,
        1.05
      );
    };

    canvas.addEventListener("click", activateMouse);
    document.addEventListener("mousemove", handleMouseMove);

    if (!controlsEnabled && document.pointerLockElement === canvas) {
      document.exitPointerLock?.();
    }

    return () => {
      canvas.removeEventListener("click", activateMouse);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [gl, controlsEnabled]);

  useFrame((state, delta) => {
    if (!player.current) return;

    const dt = Math.min(delta, 0.04);

    const direction = new THREE.Vector3();
    if (!controlsEnabled) {
        keys.current = {};
    }

    if (controlsEnabled) {
      if (keys.current.w || keys.current.arrowup) direction.z -= 1;
      if (keys.current.s || keys.current.arrowdown) direction.z += 1;
      if (keys.current.a || keys.current.arrowleft) direction.x -= 1;
      if (keys.current.d || keys.current.arrowright) direction.x += 1;
    }

    if (direction.lengthSq() > 0) {
        direction.normalize();

    const speed = keys.current.shift ? 11 : 6;

      // Movement relative to camera direction
      const forward = new THREE.Vector3(
        -Math.sin(cameraYaw.current),
        0,
        -Math.cos(cameraYaw.current)
      );

      const right = new THREE.Vector3(
        Math.cos(cameraYaw.current),
        0,
        -Math.sin(cameraYaw.current)
      );

      const movement = new THREE.Vector3()
        .addScaledVector(forward, -direction.z)
        .addScaledVector(right, direction.x)
        .normalize();

      player.current.position.x += movement.x * speed * dt;
      player.current.position.z += movement.z * speed * dt;

      const targetRotation = Math.atan2(movement.x, movement.z);

      const rotationDifference = Math.atan2(
        Math.sin(targetRotation - player.current.rotation.y),
        Math.cos(targetRotation - player.current.rotation.y)
      );

      player.current.rotation.y +=
        rotationDifference * (1 - Math.exp(-10 * dt));

      onMove?.(true);
    } else {
      onMove?.(false);
    }

    // Jump
    if (
      controlsEnabled &&
      (keys.current[" "] || keys.current.space) &&
      grounded.current
    ) {
      velocityY.current = 7;
      grounded.current = false;
    }

    velocityY.current -= 18 * dt;
    player.current.position.y += velocityY.current * dt;

    if (player.current.position.y <= 0) {
      player.current.position.y = 0;
      velocityY.current = 0;
      grounded.current = true;
    }

    // World boundaries
    player.current.position.x = THREE.MathUtils.clamp(
      player.current.position.x,
      -38,
      38
    );

    player.current.position.z = THREE.MathUtils.clamp(
      player.current.position.z,
      -38,
      38
    );

    // Cinematic third-person camera
    const distance = 8;
    const pitch = cameraPitch.current;
    const yaw = cameraYaw.current;

    const horizontalDistance = Math.cos(pitch) * distance;

    const targetCamera = new THREE.Vector3(
      player.current.position.x + Math.sin(yaw) * horizontalDistance,
      player.current.position.y + 1.2 + Math.sin(pitch) * distance,
      player.current.position.z + Math.cos(yaw) * horizontalDistance
    );

    camera.position.lerp(
      targetCamera,
      1 - Math.exp(-6 * dt)
    );

    const lookTarget = new THREE.Vector3(
      player.current.position.x,
      player.current.position.y + 1.4,
      player.current.position.z
    );

    camera.lookAt(lookTarget);
  });

  return (
    <group ref={player} position={[0, 0, 0]}>
      <mesh position={[0, 1.25, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.85, 5, 12]} />
        <meshStandardMaterial
          color="#20294b"
          metalness={0.75}
          roughness={0.25}
          emissive="#21105c"
          emissiveIntensity={0.8}
        />
      </mesh>

      <mesh position={[0, 2.05, 0]} castShadow>
        <sphereGeometry args={[0.27, 32, 32]} />
        <meshStandardMaterial
          color="#b4eaff"
          metalness={0.5}
          roughness={0.2}
          emissive="#277dff"
          emissiveIntensity={1.2}
        />
      </mesh>

      <mesh position={[0, 1.28, 0.31]}>
        <boxGeometry args={[0.38, 0.12, 0.04]} />
        <meshBasicMaterial color="#45e8ff" />
      </mesh>

      <pointLight
        position={[0, 1.5, 0]}
        color="#5a4bff"
        intensity={1.5}
        distance={3}
      />
    </group>
  );
}

function World({ onSelectZone, onMove, controlsEnabled }) {
  return (
    <>
      <color attach="background" args={["#050511"]} />
      <fog attach="fog" args={["#050511", 35, 100]} />

      <ambientLight intensity={0.65} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={2}
        castShadow
      />

      <Stars
        radius={100}
        depth={70}
        count={4500}
        factor={4}
        saturation={0.8}
        fade
        speed={1}
      />

      <Sparkles
        count={350}
        scale={[60, 22, 60]}
        size={2}
        speed={0.35}
        color="#8e83ff"
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#080d20"
          metalness={0.55}
          roughness={0.65}
        />
      </mesh>

      <gridHelper args={[100, 100, "#332c79", "#161a38"]} position={[0, 0, 0]} />

      {buildings.map((building, index) => (
        <Building key={index} {...building} />
      ))}

      <FloatingIsland position={[-15, 8, -24]} scale={1.3} />
      <FloatingIsland position={[17, 12, -27]} scale={1.1} />
      <FloatingIsland position={[25, 7, 19]} scale={0.9} />

      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
        <mesh position={[0, 18, -32]}>
          <sphereGeometry args={[5, 48, 48]} />
          <MeshDistortMaterial
            color="#39217e"
            emissive="#28135e"
            emissiveIntensity={0.8}
            roughness={0.3}
            metalness={0.6}
            distort={0.25}
            speed={1.5}
          />
        </mesh>
        <mesh position={[0, 18, -32]} rotation={[1.1, 0.2, 0]}>
          <torusGeometry args={[7, 0.06, 16, 100]} />
          <meshBasicMaterial color="#55dfff" />
        </mesh>
      </Float>

      <Portal
        position={[-5, 1.8, -13]}
        color="#8d5cff"
        onSelect={() => onSelectZone?.("about")}
      />

      <Portal
        position={[5, 1.8, -19]}
        color="#36dfff"
        onSelect={() => onSelectZone?.("skills")}
      />

      <Portal
        position={[15, 1.8, 2]}
        color="#ff5bd6"
        onSelect={() => onSelectZone?.("projects")}
      />

      <Portal
        position={[-15, 1.8, 5]}
        color="#5dffbd"
        onSelect={() => onSelectZone?.("contact")}
      />

      <Player
        onMove={onMove}
        controlsEnabled={controlsEnabled}
       />
    </>
  );
}

export default function CosmicScene({
    onSelectZone,
    onMove,
    controlsEnabled = true,
}) {
  return (
    <div className="cosmic-scene">
      <Canvas
        shadows
        camera={{ position: [0, 4.2, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <World
            onSelectZone={onSelectZone}
            onMove={onMove}
            controlsEnabled={controlsEnabled}
        />
      </Canvas>
    </div>
  );
}
