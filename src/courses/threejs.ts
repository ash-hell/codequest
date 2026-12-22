import type { Course } from '../lib/types';

// Follows the chapter order of "Discover three.js" (first steps: scene, structure, lighting, transformations,
// responsiveness, animation loop, textures, controls, groups, geometries, glTF, animation system), plus
// React Three Fiber. Explanations and exercises are written for this app.
export default {
  id: 'threejs',
  title: 'Three.js',
  tagline: '3D in the browser: scenes, lights, transformations, textures, models and animation.',
  icon: 'cube-outline',
  color: '#5B5BD6',
  order: 3,
  units: [
    {
      id: 'three-u1',
      title: 'First steps',
      lessons: [
        {
          id: 'three-1-1',
          title: 'Your first scene',
          steps: [
            {
              type: 'learn',
              title: 'What three.js does',
              text: `Browsers draw 3D through **WebGL**, a low-level API where you send triangles and shader programs to the graphics card yourself. **three.js** hides that: you describe a world (objects, materials, lights, a camera) and it turns it into WebGL calls.

Every three.js app has the same skeleton, like a film set:

- a **Scene**: the stage, holding everything visible;
- a **Camera**: the point of view;
- a **Renderer**: the photographer, drawing what the camera sees onto a \`<canvas>\`.

\`renderer.render(scene, camera)\` takes one picture; the result appears in the canvas element (\`renderer.domElement\`) added to the page.`,
              code: `import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color("skyblue");

const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
camera.position.set(0, 0, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
container.append(renderer.domElement);
renderer.render(scene, camera);`,
            },
            {
              type: 'learn',
              title: 'The perspective camera',
              text: `\`PerspectiveCamera(fov, aspect, near, far)\` imitates our eyes: far objects look smaller. Its view is a **frustum**, a pyramid with its tip cut off:

- **fov** (field of view): the vertical angle in degrees, often 35 to 75;
- **aspect**: width divided by height of the canvas, or the image is stretched;
- **near** and **far**: the clipping planes. Anything closer than near or farther than far is not drawn. Keep the range reasonable: a huge range costs depth precision.

The camera starts at the origin \`(0, 0, 0)\`, looking down the **negative z** axis, like everything else in the scene. Move it back (\`z = 10\`) to see objects at the center.

three.js has no units: decide that 1 means one meter, and keep to it.`,
            },
            {
              type: 'learn',
              title: 'A visible object: Mesh',
              text: `Visible objects are usually **meshes**: \`new THREE.Mesh(geometry, material)\`.

- the **geometry** is the shape: a list of vertices forming triangles (\`BoxGeometry(2, 2, 2)\` makes a cube 2 units wide);
- the **material** is the surface: color, shininess. \`MeshBasicMaterial\` ignores lights and always looks flat; others need light to be seen.

Add it with \`scene.add(mesh)\`. New objects appear at the origin.`,
              code: `const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshBasicMaterial({ color: "purple" });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);`,
            },
            {
              type: 'choice',
              prompt: 'Where does a new camera look by default?',
              options: ['Down the negative z axis, from the origin', 'Down the positive y axis', 'At the last object added'],
              answer: 0,
              explanation: 'That is why the camera is usually moved back along +z to see the center of the scene.',
            },
            {
              type: 'choice',
              prompt: 'An object at distance 150 does not appear with PerspectiveCamera(35, aspect, 0.1, 100). Why?',
              options: ['It is beyond the far clipping plane', 'The fov is too small', 'Meshes cannot be that far'],
              answer: 0,
              explanation: 'Only objects between near and far are drawn.',
            },
          ],
        },
        {
          id: 'three-1-4',
          title: 'App structure and responsive scenes',
          steps: [
            {
              type: 'learn',
              title: 'Structuring a three.js app',
              text: `Writing everything in one file quickly becomes unmanageable. The book splits an app into small **modules**, each with one job:

- **components**: things in the scene (\`createCube()\`, \`createLights()\`), each a function returning objects;
- **systems**: the machinery (\`createRenderer()\`, \`Resizer\`, \`Loop\`);
- a **World** class that assembles them and exposes a tiny public API: \`world.render()\`, \`world.start()\`, \`world.stop()\`.

The page's code then only creates a \`World\` with a container element. Everything three.js stays inside, and each piece can be changed or tested on its own.`,
              code: `class World {
  constructor(container) {
    this.camera = createCamera();
    this.scene = createScene();
    this.renderer = createRenderer();
    container.append(this.renderer.domElement);
    this.scene.add(createCube());
    new Resizer(container, this.camera, this.renderer);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}`,
            },
            {
              type: 'learn',
              title: 'Responding to the window size',
              text: `A scene should fill its container and adapt when it changes size. On each \`resize\` event:

1. \`camera.aspect = width / height\`;
2. \`camera.updateProjectionMatrix()\`: the camera caches its projection, so after changing \`fov\`, \`aspect\`, \`near\` or \`far\`, you must call it;
3. \`renderer.setSize(width, height)\`;
4. render again (unless an animation loop already does).

**Device pixel ratio**: phone screens have 2 or 3 physical pixels per CSS pixel. \`renderer.setPixelRatio(window.devicePixelRatio)\` keeps the image sharp, but a ratio of 3 means 9× more pixels to compute: many apps cap it at 2. **Anti-aliasing** (\`antialias: true\`) smooths jagged edges.`,
              code: `function setSize(container, camera, renderer) {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}
window.addEventListener("resize", () => setSize(container, camera, renderer));`,
            },
            {
              type: 'choice',
              prompt: 'You change camera.aspect but the image stays stretched. What is missing?',
              options: ['camera.updateProjectionMatrix()', 'scene.update()', 'A new camera'],
              answer: 0,
              explanation: 'The projection is cached until you ask the camera to recompute it.',
            },
          ],
        },
        {
          id: 'three-2-1',
          title: 'Physically based rendering and lights',
          steps: [
            {
              type: 'learn',
              title: 'Physically based rendering',
              text: `Modern 3D (games, films, three.js) uses **physically based rendering** (PBR): materials and lights follow the physics of real light, so a scene looks right under any lighting, and values from other tools (Blender, glTF files) mean the same thing.

\`MeshStandardMaterial\` is the PBR material to use by default:

- \`color\`: the base color;
- \`roughness\`: 0 = mirror-smooth, 1 = matte;
- \`metalness\`: 0 for non-metals (wood, plastic, skin), 1 for metals. Real objects are almost always one or the other.

Without any light, a PBR material is **black**, like a real object in a dark room.`,
              code: `const material = new THREE.MeshStandardMaterial({
  color: "peachpuff",
  roughness: 0.5,
  metalness: 0,
});`,
            },
            {
              type: 'learn',
              title: 'Direct lights',
              text: `**Direct lights** shine from a source, and give shading and shadows:

- \`DirectionalLight\`: parallel rays from very far away, like the sun. It shines **from its position toward its target** (the origin by default);
- \`PointLight\`: from a point in all directions, like a bulb;
- \`SpotLight\`: a cone, like a flashlight.

Each has a \`color\` and an \`intensity\`. Direct lights are expensive: a few of them are enough. With physically correct lighting, intensities depend on distance, so a point light far away needs a high intensity.

**Shadows** are off by default: \`renderer.shadowMap.enabled = true\`, then \`castShadow\` on the light and the objects that cast, \`receiveShadow\` on those that receive.`,
              code: `const light = new THREE.DirectionalLight("white", 3);
light.position.set(10, 10, 10);   // shines from here toward (0, 0, 0)
scene.add(light);`,
            },
            {
              type: 'learn',
              title: 'Ambient lighting',
              text: `In reality, light bounces everywhere: even the shaded side of an object is not pitch black. Simulating every bounce is far too slow, so scenes add cheap **ambient lights** that light everything a bit, without direction or shadows:

- \`AmbientLight\`: the same light from every direction, which flattens shapes if too strong;
- \`HemisphereLight(skyColor, groundColor, intensity)\`: a color from above and another from below, which looks much more natural outdoors.

A common setup: one direct light for shape and shadows, plus a hemisphere light for the fill.`,
              code: `const ambient = new THREE.HemisphereLight("white", "darkslategrey", 3);
const main = new THREE.DirectionalLight("white", 5);
main.position.set(10, 10, 10);
scene.add(ambient, main);`,
            },
            {
              type: 'choice',
              prompt: 'A mesh with MeshStandardMaterial appears completely black. Most likely cause?',
              options: ['There is no light in the scene', 'The geometry is too small', 'The camera is too far'],
              answer: 0,
              explanation: 'PBR materials need light, unlike MeshBasicMaterial.',
            },
            {
              type: 'choice',
              prompt: 'Which material settings suit a wooden table?',
              options: ['metalness 0, roughness around 0.7', 'metalness 1, roughness 0', 'metalness 0.5, roughness 0.5'],
              answer: 0,
              explanation: 'Wood is a non-metal with a rather matte surface.',
            },
          ],
        },
        {
          id: 'three-1-2',
          title: 'Transformations and coordinate systems',
          steps: [
            {
              type: 'learn',
              title: 'The scene graph',
              text: `Objects form a tree, the **scene graph**: the scene is the root, and \`parent.add(child)\` attaches an object under another. Every object in it derives from \`Object3D\` and has three **transformations**:

- \`position\`: a \`Vector3\` (x to the right, y up, z toward you);
- \`rotation\`: an \`Euler\` with angles in **radians** (\`Math.PI\` is a half turn; \`THREE.MathUtils.degToRad(90)\` converts);
- \`scale\`: a \`Vector3\` of factors, 1 by default. Scaling all axes equally keeps proportions.

Each object's transformations are **relative to its parent**: its **local** space. Its final place in the world combines all its ancestors' transformations.`,
              code: `cube.position.set(1, 2, 0);
cube.rotation.y = Math.PI / 4;        // 45°
cube.scale.set(2, 2, 2);              // twice as big
sphere.position.x = 5;
cube.add(sphere);                     // sphere moves with the cube`,
            },
            {
              type: 'learn',
              title: 'World space and matrices',
              text: `Internally, each object combines position, rotation and scale into a **local matrix**, and multiplies it by its parent's to get its **world matrix**. three.js updates these before each render.

To know where an object really is: \`object.getWorldPosition(new THREE.Vector3())\`. To read it right after changing transformations, outside of a render, call \`object.updateMatrixWorld()\` first if needed.

Rotations apply in the order X, Y, Z by default; for smooth interpolation between orientations, three.js also offers **quaternions** (\`object.quaternion\`).`,
            },
            {
              type: 'choice',
              prompt: 'A child at local position x = 1 is inside a parent at x = 3. Where is the child in the world (no rotation or scale)?',
              options: ['x = 4', 'x = 1', 'x = 3'],
              answer: 0,
              explanation: 'Local positions add up along the scene graph.',
            },
            {
              type: 'input',
              prompt: 'In which unit are three.js rotations expressed? (one word)',
              answers: ['radians', 'radian'],
              explanation: 'A full turn is 2π radians, about 6.283.',
            },
          ],
        },
        {
          id: 'three-1-3',
          title: 'The animation loop',
          steps: [
            {
              type: 'learn',
              title: 'Frames',
              text: `Animation is a series of still pictures, **frames**, drawn fast enough to look continuous, usually 60 per second. The **loop** redraws the scene on every frame:

\`renderer.setAnimationLoop(callback)\` calls the callback before each screen refresh (it uses \`requestAnimationFrame\`). \`setAnimationLoop(null)\` stops it: stop rendering when nothing moves, to save battery.

With a loop running, you no longer call \`render\` after a resize: the next frame takes care of it.`,
              code: `renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
});`,
            },
            {
              type: 'learn',
              title: 'Time-based animation',
              text: `Adding a fixed amount per frame makes the speed depend on the screen: twice as fast on a 120 Hz phone, slow when the computer struggles.

Measure **time** instead: \`const clock = new THREE.Clock();\` then \`clock.getDelta()\` returns the seconds since the previous call. Multiply speeds by it: \`rotation += radiansPerSecond * delta\`.

The book gives each animated object a \`tick(delta)\` method, and the \`Loop\` system keeps a list of **updatables** and calls \`tick\` on each of them every frame. For positions over time, \`clock.getElapsedTime()\` (total seconds) with \`Math.sin\` gives smooth oscillations.`,
              code: `const clock = new THREE.Clock();
const updatables = [cube];
cube.tick = (delta) => {
  cube.rotation.y += THREE.MathUtils.degToRad(30) * delta;   // 30° per second
};

renderer.setAnimationLoop(() => {
  const delta = clock.getDelta();
  for (const object of updatables) object.tick(delta);
  renderer.render(scene, camera);
});`,
            },
            {
              type: 'choice',
              prompt: 'Why multiply movements by delta?',
              options: [
                'So the speed is the same whatever the frame rate',
                'To make the animation smoother on all devices',
                'delta is required by setAnimationLoop',
              ],
              answer: 0,
              explanation: 'Per-frame increments run twice as fast at 120 frames per second.',
            },
          ],
        },
      ],
    },
    {
      id: 'three-u2',
      title: 'Building a world',
      lessons: [
        {
          id: 'three-1-5',
          title: 'Textures',
          steps: [
            {
              type: 'learn',
              title: 'Images on surfaces',
              text: `A **texture** is an image wrapped onto a geometry. It replaces a single color with detail: wood grain, a brick wall, a label.

- load it: \`new THREE.TextureLoader().load("bricks.jpg")\`. Loading is asynchronous: the texture is empty until the image arrives;
- use it: \`new THREE.MeshStandardMaterial({ map: texture })\`;
- color images must be marked \`texture.colorSpace = THREE.SRGBColorSpace\` so their colors are interpreted correctly.

Textures can also come from data (\`DataTexture\`), a canvas (\`CanvasTexture\`) or a video.`,
              code: `const loader = new THREE.TextureLoader();
const texture = loader.load("/assets/textures/uv-test-bw.png");
texture.colorSpace = THREE.SRGBColorSpace;
const material = new THREE.MeshStandardMaterial({ map: texture });`,
            },
            {
              type: 'learn',
              title: 'UV mapping',
              text: `How does a flat image wrap around a 3D shape? Each vertex of the geometry stores **UV coordinates**: a position in the image, \`u\` horizontally and \`v\` vertically, from 0 to 1. The image is stretched between vertices like a gift wrap.

Built-in geometries come with UVs; models made in Blender carry their own, painted by an artist.

Textures can **repeat**: \`texture.wrapS = texture.wrapT = THREE.RepeatWrapping\` then \`texture.repeat.set(4, 4)\`. Besides \`map\`, PBR materials accept \`roughnessMap\`, \`metalnessMap\`, \`normalMap\` (fake small bumps), and more.`,
            },
            {
              type: 'choice',
              prompt: 'What do UV coordinates describe?',
              options: ['Where each vertex lands in the texture image', 'The lighting of each face', 'The position of the camera'],
              answer: 0,
              explanation: 'u and v go from 0 to 1 across the image.',
            },
          ],
        },
        {
          id: 'three-2-2',
          title: 'Camera controls and groups',
          steps: [
            {
              type: 'learn',
              title: 'Extending three.js with plugins',
              text: `The core of three.js stays small; extra features live in the **addons** (\`three/addons/…\`): loaders, controls, post-processing effects.

\`OrbitControls\` lets the user turn around a target by dragging, zoom with the wheel or pinch, and pan:

- \`new OrbitControls(camera, renderer.domElement)\`;
- \`controls.target\`: the point it orbits (the origin by default);
- \`controls.enableDamping = true\` adds inertia, which requires \`controls.update()\` on every frame (add the controls to the loop's updatables);
- limits: \`minDistance\`, \`maxDistance\`, \`maxPolarAngle\`…

Internally, it moves the camera and makes it **look at** the target, which you can also do yourself with \`camera.lookAt(x, y, z)\`.`,
              code: `import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);
controls.tick = () => controls.update();
updatables.push(controls);`,
            },
            {
              type: 'learn',
              title: 'Organizing with Group',
              text: `A \`THREE.Group\` is an empty, invisible object used to **organize** the scene graph. Add several objects to it, then move, rotate or scale the group as one.

It is how you build compound objects (a car from a body and wheels), and how loaded models arrive. Groups can be nested; \`clone()\` duplicates a group with all its children, sharing geometries and materials (cheap). Animating a group animates everything inside, each child keeping its local position.`,
              code: `const fence = new THREE.Group();
const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, 0.1), wood);
for (let x = -2; x <= 2; x += 0.5) {
  const copy = post.clone();      // shares geometry and material
  copy.position.x = x;
  fence.add(copy);
}
fence.rotation.y = Math.PI / 6;   // turns every post at once
scene.add(group);`,
            },
            {
              type: 'choice',
              prompt: 'With enableDamping, the camera stops moving after the first drag. What was forgotten?',
              options: ['Calling controls.update() on every frame', 'Adding the controls to the scene', 'Setting controls.target'],
              answer: 0,
              explanation: 'Damping is computed in update(), which must run in the animation loop.',
            },
          ],
        },
        {
          id: 'three-1-6',
          title: 'Built-in geometries',
          steps: [
            {
              type: 'learn',
              title: 'The geometry catalog',
              text: `three.js comes with many ready-made shapes, each with size parameters and **segment** counts:

- \`BoxGeometry(width, height, depth)\`;
- \`SphereGeometry(radius, widthSegments, heightSegments)\`: more segments, rounder sphere, more triangles;
- \`CylinderGeometry(radiusTop, radiusBottom, height, radialSegments)\`: with a top radius of 0 it becomes a cone (\`ConeGeometry\` also exists);
- \`TorusGeometry\`, \`PlaneGeometry\`, \`CircleGeometry\`, \`CapsuleGeometry\`, \`TubeGeometry\`…

All are **BufferGeometry** under the hood: arrays of vertex positions, normals and UVs, sent to the GPU as they are.`,
              code: `const wheel = new THREE.CylinderGeometry(0.4, 0.4, 1.75, 16);
wheel.rotateX(Math.PI / 2);           // turn the geometry itself
const chimney = new THREE.CylinderGeometry(0.3, 0.1, 0.5);   // tapered`,
            },
            {
              type: 'learn',
              title: 'Building a model from shapes',
              text: `Simple models can be assembled from primitives inside a \`Group\`: the book builds a toy train from boxes and cylinders.

Tips:

- **share** one geometry and one material between identical parts (all the wheels), and position the meshes differently;
- a geometry can be rotated or moved once with \`geometry.rotateX()\` / \`translate()\` so its meshes start in the right orientation;
- keep segment counts low for small or distant objects: triangles cost performance.`,
            },
            {
              type: 'choice',
              prompt: 'Six identical wheels: what should they share?',
              options: ['One geometry and one material, with six meshes', 'Nothing: six geometries are needed', 'One mesh added six times'],
              answer: 0,
              explanation: 'A mesh can only have one parent and one position; geometries and materials can be shared.',
            },
          ],
        },
        {
          id: 'three-2-4',
          title: 'Loading glTF models',
          steps: [
            {
              type: 'learn',
              title: 'The glTF format',
              text: `Complex models are made in 3D software (Blender, Maya) and exported to a file. The recommended format is **glTF** (\`.gltf\`, or \`.glb\` in binary), the "JPEG of 3D": compact, fast to load, and able to hold meshes, PBR materials, textures, cameras, lights and animations.

\`GLTFLoader\` (an addon) loads it. Use the promise version with **async/await**: \`const data = await loader.loadAsync("parrot.glb")\`. The result contains \`data.scene\` (a Group to add to your scene) and \`data.animations\` (the clips). Load several models in parallel with \`Promise.all\`.`,
              code: `import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

async function loadModels() {
  const loader = new GLTFLoader();
  const [robotData, treeData] = await Promise.all([
    loader.loadAsync("/models/robot.glb"),
    loader.loadAsync("/models/tree.glb"),
  ]);
  return { robot: robotData.scene, tree: treeData.scene };
}`,
            },
            {
              type: 'learn',
              title: 'Exploring a loaded model',
              text: `A loaded model is a scene graph you can explore:

- \`object.getObjectByName("Wheel_FL")\`: finds a child by the name given in Blender;
- \`object.traverse((child) => { … })\`: visits every descendant, to change all materials, enable shadows on every mesh, or count objects;
- \`child.isMesh\` tells meshes apart from groups and bones.

Loading is asynchronous: the World's \`init()\` method should be \`async\`, and the page should await it before starting the loop.`,
              code: `model.traverse((child) => {
  if (child.isMesh) child.castShadow = true;
});`,
            },
            {
              type: 'choice',
              prompt: 'How do you turn on shadows for every mesh of a loaded model?',
              options: ['model.traverse and set castShadow on each mesh', 'model.castShadow = true is enough', 'Reload it with shadows: true'],
              answer: 0,
              explanation: 'castShadow is per object: it is not inherited by children.',
            },
          ],
        },
        {
          id: 'three-2-5',
          title: 'The animation system',
          steps: [
            {
              type: 'learn',
              title: 'Keyframes, clips and mixers',
              text: `Animations made in 3D software arrive with the model; three.js plays them with its **animation system**, in three layers:

1. a **KeyframeTrack** animates one property over time: \`times\` (in seconds) and \`values\` (for a position, 3 numbers per time). Between keyframes, values are interpolated;
2. an **AnimationClip** groups tracks into one named animation ("walk", "fly") with a duration;
3. an **AnimationMixer** plays clips on one object: \`mixer.clipAction(clip)\` returns an **AnimationAction** with \`play()\`, \`stop()\`, \`loop\`, \`timeScale\`, \`crossFadeTo()\`…

The mixer must advance every frame: \`mixer.update(delta)\`, typically in the object's \`tick\`.`,
              code: `const times = [0, 1, 2];
const values = [0, 0, 0, 2, 2, 2, 0, 0, 0];   // x, y, z at each time
const track = new THREE.VectorKeyframeTrack(".position", times, values);
const clip = new THREE.AnimationClip("move", -1, [track]);   // -1: computed duration

const mixer = new THREE.AnimationMixer(cube);
mixer.clipAction(clip).play();
cube.tick = (delta) => mixer.update(delta);`,
            },
            {
              type: 'choice',
              prompt: 'An animation is set to play() but nothing moves. What is missing?',
              options: ['Calling mixer.update(delta) every frame', 'A second clip', 'Adding the mixer to the scene'],
              answer: 0,
              explanation: 'The mixer only advances time when you update it.',
            },
          ],
        },
      ],
    },
    {
      id: 'three-u3',
      title: 'Three.js with React',
      lessons: [
        {
          id: 'three-2-3',
          title: 'React Three Fiber',
          steps: [
            {
              type: 'learn',
              title: 'three.js as React components',
              text: `**React Three Fiber** (R3F) writes three.js scenes as React components. Every three.js class becomes a lowercase JSX element with the same name: \`new THREE.Mesh()\` → \`<mesh>\`, \`new THREE.BoxGeometry(1, 2, 3)\` → \`<boxGeometry args={[1, 2, 3]} />\`.

- \`<Canvas>\` creates the scene, camera, renderer and loop for you;
- properties become props: \`position={[1, 0, 0]}\`, \`rotation-y={Math.PI}\`;
- a geometry or material placed inside a mesh is attached to it automatically;
- the \`useFrame((state, delta) => …)\` hook runs on every frame (the animation loop);
- events work on 3D objects: \`onClick\`, \`onPointerOver\`.

The \`@react-three/drei\` library adds ready-made helpers like \`<OrbitControls />\`.`,
              code: `import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Box() {
  const ref = useRef();
  useFrame((state, delta) => (ref.current.rotation.x += delta));
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export default function App() {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Box />
    </Canvas>
  );
}`,
            },
            {
              type: 'choice',
              prompt: 'How do you write new THREE.SphereGeometry(1, 32, 16) in R3F?',
              options: ['<sphereGeometry args={[1, 32, 16]} />', '<SphereGeometry radius={1} />', '<geometry type="sphere" />'],
              answer: 0,
              explanation: 'Constructor arguments go in args, in the same order.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'Official three.js manual', url: 'https://threejs.org/manual/' },
    { title: 'Discover three.js (free book)', url: 'https://discoverthreejs.com/' },
    { title: 'three.js examples', url: 'https://threejs.org/examples/' },
    { title: 'React Three Fiber documentation', url: 'https://r3f.docs.pmnd.rs/' },
  ],
} satisfies Course;
