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
check(camera.position.z === 5, "camera at z = 5");`,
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
check(camera.aspect === 2, "aspect = 800 / 400 = 2");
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
check(cube.position.x === 1.5, "position x = 1.5");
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
check(row.map((c) => c.position.x).join() === "0,2,4,6", "x = 0, 2, 4, 6");
check(row[0].geometry === row[3].geometry, "one shared geometry");`,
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
check(renderer.shadowMap.enabled === true, "renderer.shadowMap.enabled");
check(lamp.castShadow === true && ball.castShadow === true, "lamp and ball cast shadows");
check(floor.receiveShadow === true, "the floor receives shadows");
check(floor.castShadow === false, "the floor does not need to cast any");`,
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
check(car.position.x === 3, "the car is at x = 3");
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
} satisfies Practice;
