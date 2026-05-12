"use client";

import dynamic from "next/dynamic";

const ModelScene3D = dynamic(() => import("@/components/ModelScene3D"), { ssr: false });

export default function SceneWrapper() {
  return <ModelScene3D />;
}
