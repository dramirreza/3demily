import React, { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Center, Environment, Html, useGLTF } from "@react-three/drei";

function GltfModel({ url, wireframe, scale }: { url: string; wireframe: boolean; scale: number }) {
  const gltf = useGLTF(url) as any;

  useEffect(() => {
    gltf.scene.traverse((child: any) => {
      if (child.isMesh && child.material) {
        child.material.wireframe = wireframe;
      }
    });
  }, [gltf, wireframe]);

  return (
    <Center>
      <primitive object={gltf.scene} scale={scale} />
    </Center>
  );
}

export function ModelFromFile({ url, ext, wireframe, scale }: { url: string; ext: string; wireframe: boolean; scale: number }) {
  if (!url) return <Html center>Upload a .glb/.gltf/.obj/.stl file</Html>;
  const lower = (ext || "").toLowerCase();
  if (lower === "glb" || lower === "gltf") {
    return <GltfModel url={url} wireframe={wireframe} scale={scale} />;
  }
  if (lower === "obj") {
    return <Html center>OBJ support needs OBJLoader hook. Convert to .glb for now.</Html>;
  }
  if (lower === "stl") {
    return <Html center>STL support needs STLLoader hook. Convert to .glb for now.</Html>;
  }
  return <Html center>Unsupported format: {ext}</Html>;
}

export function ThreeViewer({ url, ext, wireframe, scale, studioBg }: { url: string; ext: string; wireframe: boolean; scale: number; studioBg: boolean }) {
  return (
    <div className="w-full h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-white">
      <Canvas camera={{ position: [2.5, 1.2, 2.5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight intensity={0.8} position={[4, 6, 4]} />
        {studioBg && <Environment preset="studio" />}
        <ModelFromFile url={url} ext={ext} wireframe={wireframe} scale={scale} />
        <OrbitControls makeDefault enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}
