import React, { useEffect } from "react";

function ARScene({ weatherCondition }) {
  useEffect(() => {
    // mindAR auto-starts, nothing extra needed here
  }, []);

  const getModelByWeather = () => {
    if (weatherCondition.toLowerCase().includes("rain")) return "https://cdn.glitch.global/your-rain-jacket.glb";
    if (weatherCondition.toLowerCase().includes("clear")) return "https://cdn.glitch.global/your-sunglasses.glb";
    if (weatherCondition.toLowerCase().includes("cloud")) return "https://cdn.glitch.global/your-hat.glb";
    return "https://cdn.glitch.global/your-default-outfit.glb";
  };

  return (
    <a-scene
      mindar-face="autoStart: true;"
      embedded
      vr-mode-ui="enabled: false"
      renderer="colorManagement: true, physicallyCorrectLights"
    >
      <a-assets>
        <a-asset-item id="outfitModel" src={getModelByWeather()}></a-asset-item>
      </a-assets>

      <a-entity mindar-face-target="targetIndex: 0">
        <a-entity
          gltf-model="#outfitModel"
          scale="0.5 0.5 0.5"
          position="0 0 0"
          rotation="0 0 0"
        ></a-entity>
      </a-entity>

      <a-camera position="0 0 0"></a-camera>
    </a-scene>
  );
}

export default ARScene;
