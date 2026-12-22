import type { Course } from '../lib/types';

export default {
  id: 'threejs',
  title: 'Three.js',
  tagline: '3D in the browser: scene, camera, lights, animation.',
  icon: 'cube-outline',
  color: '#5B5BD6',
  order: 3,
  units: [
    {
      id: 'three-u1',
      title: 'The basic scene',
      lessons: [
        {
          id: 'three-1-1',
          title: 'Scene, camera, renderer',
          steps: [
            {
              type: 'learn',
              title: 'The three pillars',
              text: `To display 3D with three.js, you always need:

- a **scene** (\`Scene\`) that holds the objects;
- a **camera** (often \`PerspectiveCamera\`): the point of view;
- a **renderer** (\`WebGLRenderer\`) that draws the scene into a \`<canvas>\`.`,
              code: `import * as THREE from 'three';
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer();
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
renderer.render(scene, camera);`,
            },
            {
              type: 'choice',
              prompt: 'What are the 3 things you always need to display something?',
              options: ['A scene, a camera, a renderer', 'A mesh, a light, a texture', 'A canvas, a shader, a loader'],
              answer: 0,
              explanation: 'The scene holds the objects, the camera sets the point of view, the renderer draws it all.',
            },
            {
              type: 'choice',
              prompt: 'What does 75 mean here?',
              code: 'new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);',
              options: ['The vertical field of view, in degrees', 'The camera distance', 'The zoom in percent', 'The frames per second'],
              answer: 0,
              explanation: 'The parameters are: fov, width/height ratio, near plane and far plane.',
            },
            {
              type: 'choice',
              prompt: 'What does renderer.setSize(innerWidth, innerHeight) do?',
              options: ['Sets the canvas size in pixels', 'Makes the scene bigger', 'Changes the field of view', 'Resizes the objects'],
              answer: 0,
              explanation: 'The canvas (renderer.domElement) takes the given size.',
            },
            {
              type: 'choice',
              prompt: 'What does renderer.render(scene, camera) do?',
              options: ['Draws one image of the scene as seen by the camera', 'Starts an animation', 'Loads the scene', 'Adds the camera to the scene'],
              answer: 0,
              explanation: 'One call draws a single image; to animate, call it on every frame.',
            },
          ],
        },
        {
          id: 'three-1-2',
          title: '3D objects',
          steps: [
            {
              type: 'learn',
              title: 'Mesh = geometry + material',
              text: `A visible object is a \`Mesh\`: a **geometry** (the shape) and a **material** (the look). Place it with \`position\`, turn it with \`rotation\` (in **radians**) and add it to the scene.

\`MeshBasicMaterial\` ignores light; \`MeshStandardMaterial\` is realistic but needs lights.`,
              code: `const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 'orange' })
);
cube.position.set(0, 1, 0); // Y = up
cube.rotation.y = Math.PI / 4;
scene.add(cube);`,
            },
            {
              type: 'choice',
              prompt: 'A Mesh combines…',
              options: ['A geometry and a material', 'A camera and a light', 'A texture and a shader', 'Two geometries'],
              answer: 0,
              explanation: 'The geometry describes the shape, the material describes the look.',
            },
            {
              type: 'choice',
              prompt: 'Your cube with MeshStandardMaterial is completely black. Why?',
              options: ['There is no light in the scene', 'The color is misspelled', 'The camera is too far', 'Cubes need MeshBasicMaterial'],
              answer: 0,
              explanation: 'MeshStandardMaterial reacts to light. MeshBasicMaterial ignores lighting.',
            },
            {
              type: 'choice',
              prompt: 'Where is the cube?',
              code: 'cube.position.set(0, 2, 0);',
              options: ['2 units above the origin', '2 units towards the camera', '2 units to the right'],
              answer: 0,
              explanation: 'In three.js, the Y axis points up by default.',
            },
            {
              type: 'choice',
              prompt: 'Which unit do rotations use?',
              options: ['Radians', 'Degrees', 'Turns'],
              answer: 0,
              explanation: 'Math.PI is half a turn. THREE.MathUtils.degToRad converts from degrees.',
            },
            {
              type: 'order',
              prompt: 'Create a green cube and add it to the scene.',
              options: [
                'const cube = new THREE.Mesh(',
                '  new THREE.BoxGeometry(1, 1, 1),',
                '  new THREE.MeshBasicMaterial({ color: 0x00ff00 })',
                ');',
                'scene.add(cube);',
              ],
              explanation: 'The Mesh constructor takes the geometry, then the material.',
            },
          ],
        },
        {
          id: 'three-1-3',
          title: 'Animation',
          steps: [
            {
              type: 'learn',
              title: 'The animation loop',
              text: 'To animate, redraw the scene on every frame. `renderer.setAnimationLoop(fn)` calls `fn` about 60 times per second. Multiply movements by the elapsed time (**delta**) to keep the same speed on every screen.',
              code: `let before = performance.now();
renderer.setAnimationLoop((now) => {
  const delta = (now - before) / 1000;
  before = now;
  cube.rotation.y += delta; // 1 radian per second
  renderer.render(scene, camera);
});`,
            },
            {
              type: 'choice',
              prompt: 'Which method starts an animation loop?',
              options: ['renderer.setAnimationLoop(animate)', 'scene.animate(animate)', 'camera.loop(animate)', 'renderer.start(animate)'],
              answer: 0,
              explanation: 'setAnimationLoop calls your function on every frame (and also works in WebXR).',
            },
            {
              type: 'choice',
              prompt: 'Why multiply movements by the time elapsed since the previous frame (delta)?',
              options: ['To get the same speed whatever the frame rate', 'To save battery', 'To enable shadows'],
              answer: 0,
              explanation: 'Otherwise the animation runs twice as fast on a 120 Hz screen as on a 60 Hz one.',
            },
            {
              type: 'choice',
              prompt: 'After camera.aspect = innerWidth / innerHeight, what must you call?',
              options: ['camera.updateProjectionMatrix()', 'scene.update()', 'renderer.reset()', 'Nothing'],
              answer: 0,
              explanation: 'Changes to fov, aspect, near or far only apply after updateProjectionMatrix().',
            },
            {
              type: 'order',
              prompt: 'Spin the cube: update it, then draw.',
              options: [
                'function animate() {',
                '  cube.rotation.y += 0.01;',
                '  renderer.render(scene, camera);',
                '}',
                'renderer.setAnimationLoop(animate);',
              ],
              explanation: 'On every frame: change the scene, then draw it.',
            },
          ],
        },
      ],
    },
    {
      id: 'three-u2',
      title: 'Lights and tools',
      lessons: [
        {
          id: 'three-2-1',
          title: 'Lights',
          steps: [
            {
              type: 'learn',
              title: 'Lighting the scene',
              text: `The main lights:

- \`AmbientLight\`: the same everywhere, no relief;
- \`DirectionalLight\`: like the sun, parallel rays;
- \`PointLight\`: a light bulb;
- \`SpotLight\`: a cone, like a spotlight.

A weak ambient light plus a directional light is a common combination.`,
              code: `scene.add(new THREE.AmbientLight(0xffffff, 0.3));
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(5, 10, 5);
scene.add(sun);`,
            },
            {
              type: 'choice',
              prompt: 'Which light lights everything evenly, with no direction?',
              options: ['AmbientLight', 'DirectionalLight', 'SpotLight', 'PointLight'],
              answer: 0,
              explanation: 'AmbientLight lights everything the same: useful to soften shadows, but it gives no relief.',
            },
            {
              type: 'choice',
              prompt: 'What does a DirectionalLight simulate?',
              options: ['The sun: parallel rays', 'A light bulb', 'A flashlight', 'A neon tube'],
              answer: 0,
              explanation: 'All its rays share the same direction, wherever the object is.',
            },
            {
              type: 'choice',
              prompt: 'What does a PointLight simulate?',
              options: ['A bulb shining in every direction', 'The sun', 'A cone-shaped spotlight', 'The sky'],
              answer: 0,
              explanation: 'For a cone of light, use SpotLight.',
            },
            {
              type: 'choice',
              prompt: 'What do you need for shadows?',
              options: [
                'renderer.shadowMap.enabled, then castShadow and receiveShadow',
                'scene.shadows = true',
                'material.shadow = true',
                'Nothing, it is automatic',
              ],
              answer: 0,
              explanation: 'Enable shadows on the renderer, on the light (castShadow) and on the objects that cast or receive them.',
            },
          ],
        },
        {
          id: 'three-2-2',
          title: 'Controls and models',
          steps: [
            {
              type: 'learn',
              title: 'Controls and 3D models',
              text: '`OrbitControls` lets you orbit around the scene with the mouse or a finger. To load models, the recommended format is **glTF/GLB**, with `GLTFLoader`.',
              code: `import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const controls = new OrbitControls(camera, renderer.domElement);
new GLTFLoader().load('robot.glb', (gltf) => scene.add(gltf.scene));`,
            },
            {
              type: 'choice',
              prompt: 'What is OrbitControls for?',
              options: ['Rotating and zooming the camera around a target', 'Making objects orbit', 'Handling physics', 'Loading models'],
              answer: 0,
              explanation: "It is imported from 'three/addons/controls/OrbitControls.js'.",
            },
            {
              type: 'choice',
              prompt: 'With controls.enableDamping = true, what must you add?',
              options: ['controls.update() on every frame', 'Nothing', 'controls.start()', 'A light'],
              answer: 0,
              explanation: 'Damping (inertia) is computed in update().',
            },
            {
              type: 'choice',
              prompt: 'Which format is recommended for 3D models on the web?',
              options: ['glTF / GLB', 'OBJ', 'FBX', 'STL'],
              answer: 0,
              explanation: 'glTF is compact, fast to load and includes materials and animations.',
            },
            {
              type: 'choice',
              prompt: 'With GLTFLoader, which property holds the objects to add to the scene?',
              options: ['gltf.scene', 'gltf.mesh', 'gltf.objects', 'gltf.root'],
              answer: 0,
              explanation: 'You call scene.add(gltf.scene). Animations are in gltf.animations.',
            },
          ],
        },
        {
          id: 'three-2-3',
          title: 'React Three Fiber',
          steps: [
            {
              type: 'learn',
              title: 'React Three Fiber',
              text: 'React Three Fiber describes a three.js scene with **React components**. `<Canvas>` creates the scene, camera and renderer; every three.js class becomes a camelCase element. `useFrame` runs code on every frame.',
              code: `function Cube() {
  const ref = useRef();
  useFrame((_, delta) => (ref.current.rotation.y += delta));
  return (
    <mesh ref={ref}>
      <boxGeometry />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
}
// <Canvas><ambientLight /><Cube /></Canvas>`,
            },
            {
              type: 'choice',
              prompt: 'What is React Three Fiber for?',
              options: ['Describing a three.js scene with React components', 'Replacing three.js', 'CSS 3D', 'Exporting models'],
              answer: 0,
              explanation: 'It is a React renderer for three.js: each JSX element becomes a three.js object.',
            },
            {
              type: 'choice',
              prompt: 'Which component creates the scene, camera and renderer?',
              options: ['<Canvas>', '<Scene>', '<Renderer>', '<World>'],
              answer: 0,
              explanation: '<Canvas> sets everything up; you place the objects inside it.',
            },
            {
              type: 'choice',
              prompt: 'What does this JSX correspond to?',
              code: `<mesh>
  <boxGeometry />
  <meshStandardMaterial color="hotpink" />
</mesh>`,
              options: [
                "new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: 'hotpink' }))",
                'A pink div',
                'A cube without a material',
              ],
              answer: 0,
              explanation: 'three.js class names become camelCase elements.',
            },
            {
              type: 'choice',
              prompt: 'Which hook runs code on every frame?',
              options: ['useFrame', 'useEffect', 'useAnimationLoop', 'useTick'],
              answer: 0,
              explanation: 'useFrame((state, delta) => …): change objects through a ref there, without going through React state.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'Official three.js manual', url: 'https://threejs.org/manual/' },
    { title: 'Discover three.js (free book)', url: 'https://discoverthreejs.com/' },
    { title: 'React Three Fiber documentation', url: 'https://r3f.docs.pmnd.rs/' },
  ],
} satisfies Course;
