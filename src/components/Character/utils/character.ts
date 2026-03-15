import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc?v=2",
          "MyCharacter12"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            // Log all mesh names to help identify them
            character.traverse((child: any) => {
              if (child.isMesh) {
                console.log("Mesh name:", child.name);
              }
            });

            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;

                if (mesh.material) {
                  const mat = mesh.material as THREE.MeshStandardMaterial;
                  const name = mesh.name.toLowerCase();

                  // Dark charcoal grey henley shirt (reference: #3d3d3d)
                  if (name.includes("shirt") || name.includes("top") || name.includes("cloth") || name.includes("torso")) {
                    const newMat = mat.clone();
                    newMat.color = new THREE.Color("#3a3a3a");
                    newMat.roughness = 0.85;
                    newMat.metalness = 0.0;
                    mesh.material = newMat;
                  }
                  // Dark navy/charcoal pants
                  else if (name.includes("pant") || name.includes("leg") || name.includes("trouser")) {
                    const newMat = mat.clone();
                    newMat.color = new THREE.Color("#1a1a2e");
                    newMat.roughness = 0.9;
                    mesh.material = newMat;
                  }
                  // Medium-dark warm brown skin tone
                  else if (name.includes("skin") || name.includes("body") || name.includes("head") || name.includes("face") || name.includes("hand") || name.includes("arm")) {
                    const newMat = mat.clone();
                    newMat.color = new THREE.Color("#8B5E3C");
                    newMat.roughness = 0.75;
                    newMat.metalness = 0.0;
                    mesh.material = newMat;
                  }
                  // Dark black hair
                  else if (name.includes("hair")) {
                    const newMat = mat.clone();
                    newMat.color = new THREE.Color("#111111");
                    newMat.roughness = 0.7;
                    newMat.metalness = 0.05;
                    mesh.material = newMat;
                  }
                  // Eyes - dark brown
                  else if (name.includes("eye")) {
                    const newMat = mat.clone();
                    newMat.color = new THREE.Color("#2c1a0e");
                    mesh.material = newMat;
                  }
                  // Shoes/feet - dark
                  else if (name.includes("shoe") || name.includes("foot") || name.includes("sneaker")) {
                    const newMat = mat.clone();
                    newMat.color = new THREE.Color("#1a1a1a");
                    mesh.material = newMat;
                  }
                }

                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;

            // Monitor scale is handled by GsapScroll.ts animations

            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
