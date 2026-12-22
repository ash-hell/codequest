import type { Practice } from './index';

// Follows "Discover three.js" (free online book), plus the official manual.
const BOOK = 'https://discoverthreejs.com/book/first-steps/';
const NOTE = `

\`THREE\` is already imported. The app handles the renderer: if you create \`scene\` (and \`camera\`), a preview appears.`;

export default {
  'three-1-1': {
    source: { title: 'Discover three.js – Your First three.js Scene', url: BOOK + 'first-scene/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `Create the first two pieces of any scene:

- \`scene\`, a \`THREE.Scene\` whose background (\`scene.background\`) is \`new THREE.Color("skyblue")\`;
- \`camera\`, a \`THREE.PerspectiveCamera\` with a field of view of \`75\`, an aspect ratio of \`1\`, near \`0.1\` and far \`100\`, moved back to \`z = 5\`.${NOTE}`,
        starter: `// const scene = ...
// const camera = ...
`,
        tests: `check(scene instanceof THREE.Scene, "scene is a THREE.Scene");
check(scene.background && scene.background.equals(new THREE.Color("skyblue")), "sky blue background");
check(camera instanceof THREE.PerspectiveCamera && camera.fov === 75, "perspective camera, fov 75");
check(camera.near === 0.1 && camera.far === 100, "near 0.1 and far 100");
expect(camera.position.z, 5, "camera at z = 5");`,
        concept: { title: 'Creating a scene and a camera', text: '`new THREE.Scene()` creates an empty world; `scene.background` sets its color. `new THREE.PerspectiveCamera(fov, aspect, near, far)` creates the eye. Objects and cameras start at the origin `(0, 0, 0)`, so move the camera back along z.', code: 'const scene = new THREE.Scene();\nscene.background = new THREE.Color("black");\nconst camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 1000);\ncamera.position.z = 10;' },
        hint: 'new THREE.Scene(), then scene.background = new THREE.Color("skyblue"). Camera: new THREE.PerspectiveCamera(75, 1, 0.1, 100), then camera.position.z = 5.',
        solution: `const scene = new THREE.Scene();
scene.background = new THREE.Color("skyblue");

const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
camera.position.z = 5;`,
        explanation: 'The camera is created at the origin, like objects: without moving it back, it would sit inside what it should film.',
      },
      {
        type: 'code', lang: 'three',
        prompt: `When the window is resized, the image gets stretched. Write \`resize(camera, width, height)\` that sets the camera's \`aspect\` to \`width / height\` and applies the change.`,
        starter: `function resize(camera, width, height) {
  camera.aspect = width / height;
}
`,
        tests: `const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
let applied = false;
const original = camera.updateProjectionMatrix;
camera.updateProjectionMatrix = function () { applied = true; return original.call(this); };
resize(camera, 800, 400);
expect(camera.aspect, 2, "aspect = 800 / 400 = 2");
check(applied, "the change is applied with updateProjectionMatrix()");`,
        concept: { title: 'Updating the camera', text: 'A camera turns its settings (`fov`, `aspect`, `near`, `far`) into a **projection matrix**. After changing one of them, call `camera.updateProjectionMatrix()`, otherwise nothing changes on screen.', code: 'camera.fov = 60;\ncamera.updateProjectionMatrix();' },
        hint: 'Add camera.updateProjectionMatrix(); after setting the aspect.',
        solution: `function resize(camera, width, height) {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}`,
        explanation: 'In a real page you would also call renderer.setSize(width, height), inside a window "resize" listener.',
      },
    ],
  },
  'three-1-2': {
    source: { title: 'Discover three.js – Transformations', url: BOOK + 'transformations/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `Add a cube to the scene:

- \`cube\`: a \`THREE.Mesh\` with a \`BoxGeometry(1, 1, 1)\` and a \`MeshNormalMaterial\`;
- place it at \`x = 1.5\` and turn it by \`Math.PI / 4\` around the y axis;
- add it to \`scene\`.${NOTE}`,
        starter: `const scene = new THREE.Scene();

// const cube = ...
`,
        tests: `check(cube instanceof THREE.Mesh, "cube is a Mesh");
check(cube.geometry instanceof THREE.BoxGeometry, "geometry: BoxGeometry");
check(cube.material instanceof THREE.MeshNormalMaterial, "material: MeshNormalMaterial");
expect(cube.position.x, 1.5, "position x = 1.5");
check(Math.abs(cube.rotation.y - Math.PI / 4) < 1e-9, "rotation y = π/4");
check(scene.children.includes(cube), "the cube is in the scene");`,
        concept: { title: 'Mesh, position, rotation', text: '`new THREE.Mesh(geometry, material)` creates a visible object. `mesh.position.x` moves it, `mesh.rotation.y` turns it (in radians: `Math.PI` is half a turn). `scene.add(mesh)` makes it part of the scene.', code: 'const ball = new THREE.Mesh(new THREE.SphereGeometry(1), new THREE.MeshNormalMaterial());\nball.position.x = -2;\nball.rotation.y = Math.PI / 2;\nscene.add(ball);' },
        hint: 'new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshNormalMaterial()), then cube.position.x, cube.rotation.y and scene.add(cube).',
        solution: `const scene = new THREE.Scene();

const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshNormalMaterial());
cube.position.x = 1.5;
cube.rotation.y = Math.PI / 4;
scene.add(cube);`,
        explanation: 'A Mesh = a shape (geometry) + a look (material). position, rotation (in radians) and scale place it; scene.add makes it visible.',
      },
      {
        type: 'code', lang: 'three',
        prompt: `Write \`makeRow(scene, count)\` that creates \`count\` cubes **with a loop**, places them 2 units apart along x (\`x = 0, 2, 4…\`), adds each one to the scene, and returns the array of cubes.

Share a single geometry and material between all cubes.${NOTE}`,
        starter: `const scene = new THREE.Scene();

function makeRow(scene, count) {
  return [];
}

makeRow(scene, 3);
`,
        tests: `const s = new THREE.Scene();
const row = makeRow(s, 4);
check(Array.isArray(row) && row.length === 4, "4 cubes returned");
check(row.every((c) => c instanceof THREE.Mesh && s.children.includes(c)), "every cube is in the scene");
expect(row.map((c) => c.position.x).join(), "0,2,4,6", "x = 0, 2, 4, 6");
expect(row[0].geometry, row[3].geometry, "one shared geometry");`,
        concept: { title: 'Creating objects in a loop', text: 'A `for` loop can create many meshes. Reusing **one** geometry and **one** material for all of them saves memory: only the position changes.', code: 'const geo = new THREE.SphereGeometry(0.5);\nconst mat = new THREE.MeshNormalMaterial();\nfor (let i = 0; i < 5; i++) {\n  const ball = new THREE.Mesh(geo, mat);\n  ball.position.y = i;\n  scene.add(ball);\n}' },
        hint: 'Create geo and mat once before the loop; inside: const c = new THREE.Mesh(geo, mat); c.position.x = i * 2; scene.add(c); cubes.push(c);',
        solution: `const scene = new THREE.Scene();

function makeRow(scene, count) {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshNormalMaterial();
  const cubes = [];
  for (let i = 0; i < count; i++) {
    const cube = new THREE.Mesh(geometry, material);
    cube.position.x = i * 2;
    scene.add(cube);
    cubes.push(cube);
  }
  return cubes;
}

makeRow(scene, 3);`,
        explanation: 'For thousands of copies, three.js also has InstancedMesh, which draws them all in a single call.',
      },
    ],
  },
  'three-1-3': {
    source: { title: 'Discover three.js – The Animation Loop', url: BOOK + 'animation-loop/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `The animation loop calls \`animate(object, delta)\` on every frame, with \`delta\` = seconds since the previous frame.

Write \`animate\` so that the object turns around the y axis at **1 radian per second**, whatever the screen's frame rate (60 or 120 frames per second).`,
        starter: `function animate(object, delta) {
  object.rotation.y += 0.01;
}
`,
        tests: `const object = new THREE.Object3D();
animate(object, 0.5);
check(Math.abs(object.rotation.y - 0.5) < 1e-9, "after 0.5 s: 0.5 rad");
for (let i = 0; i < 60; i++) animate(object, 1 / 120);
check(Math.abs(object.rotation.y - 1) < 1e-9, "60 frames at 120 fps add 0.5 rad");`,
        concept: { title: 'Speed × delta', text: 'A frame lasts about 1/60 s on one screen and 1/120 s on another. Multiplying a **speed** (units per second) by **delta** (seconds since the last frame) gives the same motion everywhere.', code: 'const speed = 2; // units per second\nobject.position.x += speed * delta;' },
        hint: 'object.rotation.y += speed * delta, with speed = 1.',
        solution: `function animate(object, delta) {
  const speed = 1; // radians per second
  object.rotation.y += speed * delta;
}`,
        explanation: 'Multiplying by delta (given by THREE.Clock.getDelta()) makes the speed independent of the frame rate.',
      },
      {
        type: 'code', lang: 'three',
        prompt: `Write \`bounce(object, time)\` that sets the object's height from the total elapsed \`time\` (in seconds): \`y = |sin(time)| × 2\`.

So the object bounces between 0 and 2 units, forever.`,
        starter: `function bounce(object, time) {
  object.position.y += 0.1;
}
`,
        tests: `const o = new THREE.Object3D();
bounce(o, 0);
check(Math.abs(o.position.y) < 1e-9, "time 0 → y = 0");
bounce(o, Math.PI / 2);
check(Math.abs(o.position.y - 2) < 1e-9, "time π/2 → y = 2 (top)");
bounce(o, Math.PI);
check(Math.abs(o.position.y) < 1e-9, "time π → back on the ground");`,
        concept: { title: 'Animating with time', text: '`Math.sin(t)` goes smoothly between -1 and 1 as `t` grows; `Math.abs` keeps it positive. Setting a position from the **total time** (instead of adding to it) gives a repeating motion that never drifts.', code: 'const clock = new THREE.Clock();\n// in the loop:\nconst t = clock.getElapsedTime();\nlight.position.x = Math.cos(t) * 5;' },
        hint: 'object.position.y = Math.abs(Math.sin(time)) * 2;',
        solution: `function bounce(object, time) {
  object.position.y = Math.abs(Math.sin(time)) * 2;
}`,
        explanation: 'sin and cos are the basis of most procedural animations: orbits, waves, breathing…',
      },
    ],
  },
  'three-2-1': {
    source: { title: 'Discover three.js – Physically Based Rendering', url: BOOK + 'physically-based-rendering/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `A \`MeshStandardMaterial\` is black without light. Light the scene:

- an \`AmbientLight\`, white, intensity \`0.5\` (soft light everywhere);
- a \`DirectionalLight\`, white, intensity \`2\`, placed at \`(5, 5, 5)\`.

Add both to \`scene\`.${NOTE}`,
        starter: `const scene = new THREE.Scene();
const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshStandardMaterial({ color: "tomato" }));
scene.add(sphere);

// your lights here
`,
        tests: `const ambient = scene.children.find((o) => o.isAmbientLight);
const sun = scene.children.find((o) => o.isDirectionalLight);
check(ambient && ambient.intensity === 0.5, "ambient light, intensity 0.5");
check(sun && sun.intensity === 2, "directional light, intensity 2");
check(sun && sun.position.equals(new THREE.Vector3(5, 5, 5)), "directional light at (5, 5, 5)");`,
        concept: { title: 'Creating lights', text: 'A light takes a color and an intensity: `new THREE.AmbientLight(color, intensity)`. A directional light shines from its `position` towards the origin. `position.set(x, y, z)` sets all three coordinates at once, and `scene.add(a, b)` adds several objects.', code: 'const fill = new THREE.AmbientLight("white", 0.2);\nconst key = new THREE.DirectionalLight("white", 3);\nkey.position.set(-3, 8, 2);\nscene.add(fill, key);' },
        hint: 'new THREE.AmbientLight("white", 0.5), new THREE.DirectionalLight("white", 2), sun.position.set(5, 5, 5), then scene.add(ambient, sun).',
        solution: `const scene = new THREE.Scene();
const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshStandardMaterial({ color: "tomato" }));
scene.add(sphere);

const ambient = new THREE.AmbientLight("white", 0.5);
const sun = new THREE.DirectionalLight("white", 2);
sun.position.set(5, 5, 5);
scene.add(ambient, sun);`,
        explanation: 'The directional light shines from its position towards its target (the origin by default); the ambient light keeps faces from going completely black.',
      },
      {
        type: 'code', lang: 'three',
        prompt: `Turn on shadows. The scene has a \`lamp\` (a \`PointLight\`), a \`ball\` and a \`floor\`. Write \`enableShadows(renderer, lamp, ball, floor)\` so that:

- the renderer computes shadows (\`renderer.shadowMap.enabled\`);
- the lamp and the ball **cast** shadows;
- the floor **receives** them.`,
        starter: `function enableShadows(renderer, lamp, ball, floor) {
  lamp.castShadow = true;
}
`,
        tests: `const renderer = { shadowMap: { enabled: false } };
const lamp = new THREE.PointLight("white", 10);
const ball = new THREE.Mesh(new THREE.SphereGeometry(), new THREE.MeshStandardMaterial());
const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial());
enableShadows(renderer, lamp, ball, floor);
expect(renderer.shadowMap.enabled, true, "renderer.shadowMap.enabled");
check(lamp.castShadow === true && ball.castShadow === true, "lamp and ball cast shadows");
expect(floor.receiveShadow, true, "the floor receives shadows");
expect(floor.castShadow, false, "the floor does not need to cast any");`,
        concept: { title: 'Shadows: four switches', text: 'Shadows are expensive, so they are off by default. You enable them on the **renderer** (`renderer.shadowMap.enabled = true`), on the **light** (`castShadow`), on objects that **cast** them (`castShadow`) and on those that **receive** them (`receiveShadow`).', code: 'renderer.shadowMap.enabled = true;\nsun.castShadow = true;\ntree.castShadow = true;\nground.receiveShadow = true;' },
        hint: 'renderer.shadowMap.enabled = true; ball.castShadow = true; floor.receiveShadow = true; in addition to the lamp.',
        solution: `function enableShadows(renderer, lamp, ball, floor) {
  renderer.shadowMap.enabled = true;
  lamp.castShadow = true;
  ball.castShadow = true;
  floor.receiveShadow = true;
}`,
        explanation: 'Only turn on castShadow where it matters: each shadow-casting light renders the scene one more time.',
      },
    ],
  },
  'three-2-2': {
    source: { title: 'Discover three.js – Organizing Your Scenes (Group)', url: BOOK + 'organizing-with-group/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `A loaded model (glTF) is a **group** of objects. Build one:

- \`car\`: a \`THREE.Group\` added to \`scene\`;
- \`body\`: a mesh (a 2 × 0.5 × 1 box) added **to the group**;
- \`wheel\`: a mesh (a cylinder) added to the group, at local position \`(0.7, -0.3, 0.5)\`;
- then move **the whole car** to \`x = 3\`.

The wheel's world position must then be \`x = 3.7\`.${NOTE}`,
        starter: `const scene = new THREE.Scene();
const material = new THREE.MeshNormalMaterial();

// const car = ...
`,
        tests: `check(car instanceof THREE.Group && car.parent === scene, "car is a group in the scene");
check(body.parent === car && wheel.parent === car, "body and wheel are in the group");
expect(car.position.x, 3, "the car is at x = 3");
const p = wheel.getWorldPosition(new THREE.Vector3());
check(Math.abs(p.x - 3.7) < 1e-9, "the wheel is at x = 3.7 in the world");`,
        concept: { title: 'Groups and local positions', text: '`new THREE.Group()` is an invisible container. Children added with `group.add(child)` have positions **relative to the group**: moving the group moves them all. `getWorldPosition(vector)` gives a child\'s final position.', code: 'const robot = new THREE.Group();\nrobot.add(head, arm);\narm.position.set(1, 0, 0); // relative to robot\nrobot.position.y = 2;      // moves head and arm' },
        hint: 'const car = new THREE.Group(); scene.add(car); car.add(body, wheel); wheel.position.set(0.7, -0.3, 0.5); car.position.x = 3;',
        solution: `const scene = new THREE.Scene();
const material = new THREE.MeshNormalMaterial();

const car = new THREE.Group();
scene.add(car);

const body = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 1), material);
const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2), material);
wheel.position.set(0.7, -0.3, 0.5);
car.add(body, wheel);

car.position.x = 3;`,
        explanation: 'Children positions are relative to their parent: moving the group moves everything inside it.',
      },
      {
        type: 'code', lang: 'three',
        prompt: `OrbitControls keeps the camera pointed at a target. Do it by hand: write \`aim(camera)\` that places the camera at \`(10, 10, 10)\` and turns it to **look at the origin**.`,
        starter: `function aim(camera) {
  camera.position.set(10, 10, 10);
}
`,
        tests: `const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
aim(camera);
check(camera.position.equals(new THREE.Vector3(10, 10, 10)), "camera at (10, 10, 10)");
const dir = camera.getWorldDirection(new THREE.Vector3());
const expected = new THREE.Vector3(-1, -1, -1).normalize();
check(dir.distanceTo(expected) < 1e-6, "the camera looks at the origin");`,
        concept: { title: 'lookAt', text: '`object.lookAt(x, y, z)` (or `lookAt(vector)`) turns an object, or a camera, so that it faces a point. OrbitControls does this on every frame for its `target`.', code: 'camera.position.set(0, 5, 10);\ncamera.lookAt(0, 0, 0);' },
        hint: 'After setting the position: camera.lookAt(0, 0, 0);',
        solution: `function aim(camera) {
  camera.position.set(10, 10, 10);
  camera.lookAt(0, 0, 0);
}`,
        explanation: 'Moving a camera does not turn it: position and orientation are separate. lookAt computes the rotation for you.',
      },
    ],
  },
  'three-2-3': {
    source: { title: 'React Three Fiber – Your first scene', url: 'https://r3f.docs.pmnd.rs/getting-started/your-first-scene' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `With React Three Fiber, \`new THREE.Mesh(...)\` becomes \`<mesh>\` in JSX. Write the \`Box\` component, which returns a \`mesh\` containing:

- \`<boxGeometry args={[1, 1, 1]} />\`;
- \`<meshStandardMaterial color={color} />\`, using the \`color\` prop.

Here we only check the JSX structure (\`render\` turns it into text).`,
        starter: `function Box({ color }) {
  return <mesh></mesh>;
}
`,
        tests: `const html = render(<Box color="hotpink" />);
check(html.startsWith("<mesh>"), "a mesh");
check(html.includes('<boxGeometry args="1,1,1">'), "a 1 × 1 × 1 boxGeometry");
check(html.includes('<meshStandardMaterial color="hotpink">'), "a material with the given color");`,
        concept: { title: 'three.js classes as JSX', text: 'In React Three Fiber, each three.js class becomes a camelCase element: `Mesh` → `<mesh>`, `BoxGeometry` → `<boxGeometry>`. Constructor arguments go in `args={[...]}`, and properties become props.', code: '<mesh position={[0, 1, 0]}>\n  <sphereGeometry args={[0.5, 32, 16]} />\n  <meshStandardMaterial color="orange" />\n</mesh>' },
        hint: 'Put <boxGeometry args={[1, 1, 1]} /> and <meshStandardMaterial color={color} /> between <mesh> and </mesh>.',
        solution: `function Box({ color }) {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}`,
        explanation: 'args receives the constructor arguments; geometry and material attach to the parent mesh automatically.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`Planets({ planets })\`, which returns a \`group\` with one \`<mesh>\` per planet, using \`map\`:

- \`key={p.name}\`;
- \`position={[p.distance, 0, 0]}\`;
- inside, a \`<sphereGeometry args={[p.size]} />\`.`,
        starter: `function Planets({ planets }) {
  return <group></group>;
}
`,
        tests: `const html = render(<Planets planets={[{ name: "Mercury", distance: 2, size: 0.3 }, { name: "Earth", distance: 5, size: 0.6 }]} />);
check(html.startsWith("<group>"), "a group");
check(html.includes('<mesh position="2,0,0"><sphereGeometry args="0.3"></sphereGeometry></mesh>'), "Mercury at x = 2, size 0.3");
check(html.includes('<mesh position="5,0,0"><sphereGeometry args="0.6"></sphereGeometry></mesh>'), "Earth at x = 5, size 0.6");`,
        concept: { title: 'Scenes from data', text: 'Since the scene is JSX, a list of data becomes a list of 3D objects with `map`, exactly like `<li>` elements in React DOM. Vector props such as `position` take an array `[x, y, z]`.', code: '<group>\n  {trees.map((t) => (\n    <mesh key={t.id} position={[t.x, 0, t.z]}>\n      <coneGeometry args={[1, 3]} />\n    </mesh>\n  ))}\n</group>' },
        hint: '{planets.map((p) => <mesh key={p.name} position={[p.distance, 0, 0]}><sphereGeometry args={[p.size]} /></mesh>)}',
        solution: `function Planets({ planets }) {
  return (
    <group>
      {planets.map((p) => (
        <mesh key={p.name} position={[p.distance, 0, 0]}>
          <sphereGeometry args={[p.size]} />
        </mesh>
      ))}
    </group>
  );
}`,
        explanation: 'Adding a planet to the data adds it to the scene: React Three Fiber creates and removes the three.js objects for you.',
      },
    ],
  },
  'three-1-4': {
    source: { title: 'Discover three.js – Making Our Scenes Responsive', url: BOOK + 'responsive-design/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `Write \`setSize(camera, renderer, width, height, devicePixelRatio)\` for a resizer:

- update the camera's aspect **and** its projection matrix;
- \`renderer.setSize(width, height)\`;
- \`renderer.setPixelRatio(...)\` with the device ratio, **capped at 2**.${NOTE}`,
        starter: `function setSize(camera, renderer, width, height, devicePixelRatio) {
  camera.aspect = width / height;
}
`,
        tests: `const calls = [];
const renderer = { setSize: (w, h) => calls.push(["size", w, h]), setPixelRatio: (r) => calls.push(["ratio", r]) };
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
const before = camera.projectionMatrix.elements[0];
setSize(camera, renderer, 800, 400, 3);
expect(camera.aspect, 2, "aspect = 800 / 400");
check(camera.projectionMatrix.elements[0] !== before, "the projection matrix was updated");
expect(calls, [["size", 800, 400], ["ratio", 2]], "renderer resized, ratio capped at 2");`,
        concept: { title: 'Projection and pixel ratio', text: 'After changing `aspect` (or fov, near, far), call `camera.updateProjectionMatrix()`. `Math.min(ratio, 2)` keeps phones sharp without rendering 9 times more pixels at ratio 3.', code: 'camera.fov = 50;\ncamera.updateProjectionMatrix();\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));' },
        hint: 'camera.updateProjectionMatrix(); renderer.setSize(width, height); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));',
        solution: `function setSize(camera, renderer, width, height, devicePixelRatio) {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
}`,
        explanation: 'Taking the renderer as a parameter (instead of creating it inside) is also what makes this function testable with a fake renderer.',
      },
    ],
  },
  'three-1-5': {
    source: { title: 'Discover three.js – Introducing Textures', url: BOOK + 'textures-intro/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `Build a texture without any image file:

- \`checker\`: a 2 × 2 \`THREE.DataTexture\` (RGBA bytes in a \`Uint8Array\`): white, black on the first row, black, white on the second; set \`needsUpdate = true\`;
- make it **repeat** 8 times in both directions;
- \`floor\`: a 10 × 10 \`PlaneGeometry\` mesh with a \`MeshStandardMaterial\` using the texture as its \`map\`.${NOTE}`,
        starter: `const scene = new THREE.Scene();

const checker = null;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial());
scene.add(floor);
`,
        tests: `check(checker instanceof THREE.DataTexture, "checker is a DataTexture");
expect([checker.image.width, checker.image.height], [2, 2], "2 × 2 pixels");
expect(Array.from(checker.image.data.slice(0, 8)), [255, 255, 255, 255, 0, 0, 0, 255], "first row: white then black");
check(checker.wrapS === THREE.RepeatWrapping && checker.wrapT === THREE.RepeatWrapping, "repeat wrapping on both axes");
expect([checker.repeat.x, checker.repeat.y], [8, 8], "repeated 8 times");
check(floor.material.map === checker, "the floor material uses the texture");`,
        concept: { title: 'Texture data and repetition', text: 'A `DataTexture(data, width, height)` reads 4 bytes per pixel (red, green, blue, alpha, 0 to 255), row by row. `wrapS`/`wrapT = THREE.RepeatWrapping` with `repeat.set(x, y)` tiles it across the surface.', code: 'const data = new Uint8Array([255, 0, 0, 255]);   // one red pixel\nconst red = new THREE.DataTexture(data, 1, 1);\nred.needsUpdate = true;\nred.wrapS = red.wrapT = THREE.RepeatWrapping;' },
        hint: 'new Uint8Array([255,255,255,255, 0,0,0,255, 0,0,0,255, 255,255,255,255]); new THREE.DataTexture(data, 2, 2); checker.needsUpdate = true; checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(8, 8); new THREE.MeshStandardMaterial({ map: checker })',
        solution: `const scene = new THREE.Scene();

const W = 255, B = 0;
const data = new Uint8Array([
  W, W, W, 255,  B, B, B, 255,
  B, B, B, 255,  W, W, W, 255,
]);
const checker = new THREE.DataTexture(data, 2, 2);
checker.needsUpdate = true;
checker.wrapS = checker.wrapT = THREE.RepeatWrapping;
checker.repeat.set(8, 8);

const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: checker }));
scene.add(floor);`,
        explanation: 'With a tiny texture, set magFilter = THREE.NearestFilter to keep sharp squares instead of a blur.',
      },
    ],
  },
  'three-1-6': {
    source: { title: 'Discover three.js – Built-In Geometries', url: BOOK + 'built-in-geometries/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `Build a toy \`rocket\` (a \`Group\`, added to \`scene\`) from built-in geometries:

- \`body\`: a cylinder of radius 0.5 and height 2, centered at the origin;
- \`nose\`: a cone of radius 0.5 and height 1, sitting on top (its center at \`y = 1.5\`);
- three \`fins\`: thin boxes **sharing one geometry and one material**, at \`y = -0.8\`.${NOTE}`,
        starter: `const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight("white", "grey", 3));
const metal = new THREE.MeshStandardMaterial({ color: "silver", metalness: 1, roughness: 0.3 });

const rocket = new THREE.Group();
scene.add(rocket);
`,
        tests: `check(rocket.parent === scene, "the rocket is in the scene");
check(body.geometry instanceof THREE.CylinderGeometry && body.geometry.parameters.height === 2, "body: a cylinder 2 high");
check(nose.geometry instanceof THREE.ConeGeometry || (nose.geometry instanceof THREE.CylinderGeometry && nose.geometry.parameters.radiusTop === 0), "nose: a cone");
expect(nose.position.y, 1.5, "the nose sits on the body");
expect(fins.length, 3, "three fins");
check(fins.every((f) => f.geometry === fins[0].geometry && f.material === fins[0].material && f.parent === rocket), "fins share geometry and material");
check(fins.every((f) => f.position.y === -0.8), "fins at the bottom");
expect(rocket.children.length, 5, "body + nose + 3 fins in the group");`,
        concept: { title: 'Shared parts', text: 'Create **one** geometry and **one** material for identical parts, and as many meshes as needed, each with its own position and rotation. A cylinder is centered on its height: a part of height h on top of a body of height H goes at `H / 2 + h / 2`.', code: 'const legGeometry = new THREE.BoxGeometry(0.1, 1, 0.1);\nconst legs = [0, 1, 2, 3].map((i) => {\n  const leg = new THREE.Mesh(legGeometry, wood);\n  leg.position.x = i;\n  return leg;\n});' },
        hint: 'const body = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2), metal); const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1), metal); nose.position.y = 1.5; const finGeometry = new THREE.BoxGeometry(0.05, 0.6, 0.6); const fins = [0, 1, 2].map((i) => { … rotation.y = i * 2 * Math.PI / 3 … }); rocket.add(body, nose, ...fins);',
        solution: `const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight("white", "grey", 3));
const metal = new THREE.MeshStandardMaterial({ color: "silver", metalness: 1, roughness: 0.3 });

const rocket = new THREE.Group();
scene.add(rocket);

const body = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 24), metal);
const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 24), metal);
nose.position.y = 1.5;

const finGeometry = new THREE.BoxGeometry(0.05, 0.6, 0.6);
finGeometry.translate(0, 0, 0.6);   // push the fin out from the center
const fins = [0, 1, 2].map((i) => {
  const fin = new THREE.Mesh(finGeometry, metal);
  fin.position.y = -0.8;
  fin.rotation.y = (i * 2 * Math.PI) / 3;
  return fin;
});

rocket.add(body, nose, ...fins);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(4, 2, 6);
camera.lookAt(0, 0, 0);`,
        explanation: 'translate() moves the geometry once, so rotating each fin around y spreads them around the body.',
      },
      {
        type: 'code', lang: 'three',
        prompt: `More segments mean rounder shapes but more triangles. Write \`triangleCount(geometry)\`: if the geometry has an \`index\`, it is \`index.count / 3\`; otherwise \`attributes.position.count / 3\`.${NOTE}`,
        starter: `function triangleCount(geometry) {
  return geometry.attributes.position.count;
}
`,
        tests: `expect(triangleCount(new THREE.BoxGeometry()), 12, "a box: 6 faces × 2 triangles");
expect(triangleCount(new THREE.PlaneGeometry(1, 1, 2, 2)), 8, "a 2 × 2 plane");
expect(triangleCount(new THREE.BoxGeometry().toNonIndexed()), 12, "non-indexed box");
check(triangleCount(new THREE.SphereGeometry(1, 64, 32)) > triangleCount(new THREE.SphereGeometry(1, 8, 6)), "more segments, more triangles");`,
        concept: { title: 'BufferGeometry', text: 'A geometry stores vertex data in **attributes** (`position`, `normal`, `uv`). An **index** lists which vertices form each triangle, so shared corners are stored once; without an index, every 3 consecutive vertices form a triangle.', code: 'const g = new THREE.BoxGeometry();\ng.attributes.position.count;   // 24 vertices\ng.index.count;                 // 36 indices = 12 triangles' },
        hint: 'return geometry.index ? geometry.index.count / 3 : geometry.attributes.position.count / 3;',
        solution: `function triangleCount(geometry) {
  return geometry.index
    ? geometry.index.count / 3
    : geometry.attributes.position.count / 3;
}`,
        explanation: 'renderer.info.render.triangles reports the same thing for a whole frame: a handy budget to watch on phones.',
      },
    ],
  },
  'three-2-4': {
    source: { title: 'Discover three.js – Load 3D Models in glTF Format', url: BOOK + 'load-models/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `A loaded model is a tree of objects. Write:

- \`prepareModel(model)\`: turns on \`castShadow\` **and** \`receiveShadow\` on every mesh inside it (at any depth), and returns how many meshes it found;
- \`findPart(model, name)\`: the object with that name, or \`null\`.${NOTE}`,
        starter: `function prepareModel(model) {
  model.castShadow = true;
  return model.children.length;
}

function findPart(model, name) {
  return null;
}
`,
        tests: `const box = () => new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial());
const model = new THREE.Group();
const chassis = new THREE.Group();
chassis.name = "Chassis";
const wheel = box();
wheel.name = "Wheel_FL";
chassis.add(box(), wheel);
model.add(chassis, box());
expect(prepareModel(model), 3, "three meshes found at all depths");
check(wheel.castShadow && wheel.receiveShadow, "nested meshes cast and receive shadows");
check(findPart(model, "Wheel_FL") === wheel, "findPart finds the wheel");
expect(findPart(model, "Exhaust"), null, "missing part: null");`,
        concept: { title: 'traverse and getObjectByName', text: '`object.traverse(fn)` calls `fn` on the object and **all** its descendants. `child.isMesh` identifies meshes. `object.getObjectByName(name)` searches the whole tree and returns `undefined` if nothing matches.', code: 'let lights = 0;\nscene.traverse((obj) => {\n  if (obj.isLight) lights++;\n});\nconst door = house.getObjectByName("Door");' },
        hint: 'let count = 0; model.traverse((child) => { if (child.isMesh) { child.castShadow = child.receiveShadow = true; count++; } }); return count; — findPart: return model.getObjectByName(name) ?? null;',
        solution: `function prepareModel(model) {
  let count = 0;
  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      count++;
    }
  });
  return count;
}

function findPart(model, name) {
  return model.getObjectByName(name) ?? null;
}`,
        explanation: 'Names come from the 3D software: agree on them with whoever makes the models, they become your API.',
      },
    ],
  },
  'three-2-5': {
    source: { title: 'Discover three.js – The three.js Animation System', url: BOOK + 'animation-system/' },
    practice: [
      {
        type: 'code', lang: 'three',
        prompt: `Animate a ball without any 3D software:

- \`bounceClip\`: an \`AnimationClip\` named \`"bounce"\` with one \`VectorKeyframeTrack\` on \`.position\`: at 0 s \`(0, 0, 0)\`, at 0.5 s \`(0, 2, 0)\`, at 1 s back to \`(0, 0, 0)\`;
- \`mixer\`: an \`AnimationMixer\` for \`ball\`, playing the clip.${NOTE}`,
        starter: `const scene = new THREE.Scene();
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.3), new THREE.MeshNormalMaterial());
scene.add(ball);
`,
        tests: `check(bounceClip instanceof THREE.AnimationClip && bounceClip.name === "bounce", "a clip named bounce");
expect(bounceClip.duration, 1, "lasts 1 second");
check(bounceClip.tracks[0] instanceof THREE.VectorKeyframeTrack && bounceClip.tracks[0].name === ".position", "one position track");
mixer.update(0.5);
check(Math.abs(ball.position.y - 2) < 1e-6, "after 0.5 s the ball is at the top");
mixer.update(0.25);
check(Math.abs(ball.position.y - 1) < 1e-6, "after 0.75 s it is halfway down");`,
        concept: { title: 'Track → clip → mixer', text: '`new THREE.VectorKeyframeTrack(".position", times, values)` takes one time per keyframe and 3 values per time. `new THREE.AnimationClip(name, -1, [track])` computes the duration from the tracks. `mixer.clipAction(clip).play()` starts it; `mixer.update(delta)` advances time.', code: 'const track = new THREE.NumberKeyframeTrack(".material.opacity", [0, 1], [1, 0]);\nconst fade = new THREE.AnimationClip("fade", -1, [track]);\nconst mixer = new THREE.AnimationMixer(mesh);\nmixer.clipAction(fade).play();' },
        hint: 'const track = new THREE.VectorKeyframeTrack(".position", [0, 0.5, 1], [0, 0, 0, 0, 2, 0, 0, 0, 0]); const bounceClip = new THREE.AnimationClip("bounce", -1, [track]); const mixer = new THREE.AnimationMixer(ball); mixer.clipAction(bounceClip).play();',
        solution: `const scene = new THREE.Scene();
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.3), new THREE.MeshNormalMaterial());
scene.add(ball);

const track = new THREE.VectorKeyframeTrack(".position", [0, 0.5, 1], [0, 0, 0, 0, 2, 0, 0, 0, 0]);
const bounceClip = new THREE.AnimationClip("bounce", -1, [track]);

const mixer = new THREE.AnimationMixer(ball);
mixer.clipAction(bounceClip).play();
ball.tick = (delta) => mixer.update(delta);`,
        explanation: 'Values between keyframes are interpolated linearly by default: a real bounce would add keyframes, or ease with InterpolateSmooth.',
      },
    ],
  },
} satisfies Practice;
