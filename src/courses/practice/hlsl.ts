import type { Practice } from './index';

// Exercises after The Book of Shaders chapters, in HLSL. The shader is drawn on a 100×100 image;
// tests read colors with rgb(u, v) and compare with expectNear(actual, expected, message, tolerance).
const BOOK = 'https://thebookofshaders.com/';
const NOTE = `

Your shader is drawn under the editor. The tests read the color of a few pixels.`;
const MAIN = (body: string) => `float4 main(float2 uv : TEXCOORD) : SV_Target
{
${body}
}`;

export default {
  'hlsl-1-1': {
    source: { title: 'The Book of Shaders – Hello World', url: BOOK + '02/' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `Make every pixel **orange**: full red, half green, no blue, fully opaque.${NOTE}`,
        starter: MAIN('    return float4(0, 0, 0, 1);'),
        tests: `expect(rgb(0.5, 0.5), [1, 0.5, 0], "the center is orange")
expect(rgb(0.1, 0.9), [1, 0.5, 0], "the bottom left too")`,
        concept: { title: 'Returning a color', text: 'The pixel shader returns a `float4(red, green, blue, alpha)`, each between 0 and 1. Half green is `0.5`.', code: MAIN('    return float4(0.2, 0.8, 0.2, 1);   // green') },
        hint: 'return float4(1, 0.5, 0, 1);',
        solution: MAIN('    return float4(1, 0.5, 0, 1);'),
        explanation: 'The same code runs for every pixel and nothing depends on the position, so the whole image is orange.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `\`color\` is \`(1, 0.6, 0.2)\`. Return it with **red and blue swapped**, using a swizzle, and alpha 1.${NOTE}`,
        starter: MAIN(`    float3 color = float3(1, 0.6, 0.2);
    return float4(color, 1);`),
        tests: `expect(rgb(0.5, 0.5), [0.2, 0.6, 1], "red and blue are swapped")`,
        concept: { title: 'Swizzles', text: 'After a dot, list the components you want in the order you want: `color.bgr` reads blue, green, red. The result is a new `float3`.', code: 'float3 c = float3(1, 0, 0.5);\nfloat3 d = c.bgr;   // (0.5, 0, 1)\nfloat2 e = c.rr;    // (1, 1)' },
        hint: 'return float4(color.bgr, 1);',
        solution: MAIN(`    float3 color = float3(1, 0.6, 0.2);
    return float4(color.bgr, 1);`),
        explanation: 'Swizzles are free on the GPU and can repeat components (.rrr) or build a smaller vector (.xy).',
      },
    ],
  },
  'hlsl-1-2': {
    source: { title: 'The Book of Shaders – Uniforms', url: BOOK + '03/' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `Draw a horizontal gradient: **black on the left, red on the right**, using \`uv.x\` as the red component.${NOTE}`,
        starter: MAIN('    return float4(0, 0, 0, 1);'),
        tests: `expectNear(rgb(0.25, 0.5), [0.25, 0, 0], "a quarter of the way: dark red")
expectNear(rgb(0.75, 0.5), [0.75, 0, 0], "three quarters: bright red")
expectNear(rgb(0.75, 0.1), [0.75, 0, 0], "the same on every row")`,
        concept: { title: 'A coordinate as a color', text: '`uv.x` is 0 on the left and 1 on the right. Put it in the red slot and the red grows across the image.', code: 'return float4(0, uv.x, 0, 1);   // black → green' },
        hint: 'return float4(uv.x, 0, 0, 1);',
        solution: MAIN('    return float4(uv.x, 0, 0, 1);'),
        explanation: 'Each pixel gets a different uv, so the same line gives a different color everywhere.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `Show both coordinates: \`uv.x\` in **red**, and in **green** a value that is **1 at the top** and 0 at the bottom. Blue stays 0.${NOTE}`,
        starter: MAIN('    return float4(uv, 0, 1);'),
        tests: `expectNear(rgb(0.1, 0.1), [0.1, 0.9, 0], "top left: little red, lots of green")
expectNear(rgb(0.9, 0.9), [0.9, 0.1, 0], "bottom right: lots of red, little green")`,
        concept: { title: 'Flipping an axis', text: '`uv.y` grows downward. `1 - uv.y` grows upward: it is 1 at the top and 0 at the bottom.', code: 'float up = 1 - uv.y;' },
        hint: 'return float4(uv.x, 1 - uv.y, 0, 1);',
        solution: MAIN('    return float4(uv.x, 1 - uv.y, 0, 1);'),
        explanation: 'This red/green map is the classic way to debug UVs. 1 - uv.y also converts between the DirectX and OpenGL conventions.',
      },
    ],
  },
  'hlsl-2-1': {
    source: { title: 'The Book of Shaders – Colors', url: BOOK + '06/' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `Blend \`blue\` (left) into \`yellow\` (right) with \`lerp\` and \`uv.x\`.${NOTE}`,
        starter: MAIN(`    float3 blue = float3(0, 0, 1);
    float3 yellow = float3(1, 1, 0);
    return float4(blue, 1);`),
        tests: `expectNear(rgb(0.02, 0.5), [0, 0, 1], "blue on the left")
expectNear(rgb(0.98, 0.5), [1, 1, 0], "yellow on the right")
expectNear(rgb(0.5, 0.5), [0.5, 0.5, 0.5], "gray in the middle")`,
        concept: { title: 'lerp on colors', text: '`lerp(a, b, t)` blends each component: with `t = uv.x`, the left edge is `a`, the right edge is `b`.', code: 'float3 c = lerp(float3(0, 0, 0), float3(1, 1, 1), uv.y);   // black → white' },
        hint: 'return float4(lerp(blue, yellow, uv.x), 1);',
        solution: MAIN(`    float3 blue = float3(0, 0, 1);
    float3 yellow = float3(1, 1, 0);
    return float4(lerp(blue, yellow, uv.x), 1);`),
        explanation: 'Halfway between two opposite colors is gray: blending in RGB goes through the middle of the color cube.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `This shader should light only the **top-left corner**, but the bottom right lights up too. Fix it with \`saturate\`.${NOTE}`,
        starter: MAIN(`    float b = (1 - uv.x * 2) * (1 - uv.y * 2);
    return float4(b, b, b, 1);`),
        tests: `expectNear(rgb(0.1, 0.1), [0.62, 0.62, 0.62], "the top-left corner is lit", 0.05)
expect(rgb(0.9, 0.9), [0, 0, 0], "the bottom-right corner is black")
expect(rgb(0.9, 0.1), [0, 0, 0], "the top-right corner is black")`,
        concept: { title: 'Why saturate', text: 'On the right, `1 - uv.x * 2` is negative; at the bottom, `1 - uv.y * 2` too. Negative × negative = **positive**: light appears. Clamp each factor to [0, 1] with `saturate` before multiplying.', code: 'float a = saturate(1 - uv.x * 2);   // never below 0' },
        hint: 'float b = saturate(1 - uv.x * 2) * saturate(1 - uv.y * 2);',
        solution: MAIN(`    float b = saturate(1 - uv.x * 2) * saturate(1 - uv.y * 2);
    return float4(b, b, b, 1);`),
        explanation: 'The screen only clamps the final color. Intermediate values must be clamped by you when their sign matters.',
      },
    ],
  },
  'hlsl-2-2': {
    source: { title: 'The Book of Shaders – Shaping functions', url: BOOK + '05/' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `With \`step\`, make the **left half black** and the **right half white**. No \`if\`.${NOTE}`,
        starter: MAIN(`    float b = uv.x;
    return float4(b, b, b, 1);`),
        tests: `expect(rgb(0.3, 0.5), [0, 0, 0], "left half black")
expect(rgb(0.7, 0.5), [1, 1, 1], "right half white")`,
        concept: { title: 'step', text: '`step(edge, x)` is 0 when `x` is below `edge`, 1 otherwise. The edge comes **first**.', code: 'float lower = step(0.5, uv.y);   // 0 on top, 1 at the bottom' },
        hint: 'float b = step(0.5, uv.x);',
        solution: MAIN(`    float b = step(0.5, uv.x);
    return float4(b, b, b, 1);`),
        explanation: 'step(0.5, uv.x) is the branch-free version of uv.x < 0.5 ? 0 : 1.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `Draw a **soft vertical band**: white in the middle, black at the sides, with smooth edges going from 0.2 to 0.4 and from 0.6 to 0.8.${NOTE}`,
        starter: MAIN(`    float b = smoothstep(0.2, 0.4, uv.x);
    return float4(b, b, b, 1);`),
        tests: `expect(rgb(0.1, 0.5), [0, 0, 0], "black on the left")
expect(rgb(0.5, 0.5), [1, 1, 1], "white in the middle")
expect(rgb(0.9, 0.5), [0, 0, 0], "black on the right")
expectNear(rgb(0.3, 0.5), [0.5, 0.5, 0.5], "a soft edge", 0.06)`,
        concept: { title: 'Subtracting edges', text: 'The rising edge `smoothstep(0.2, 0.4, x)` reaches 1 after 0.4. Subtract a second one, `smoothstep(0.6, 0.8, x)`, to bring it back to 0 after 0.8.', code: 'float hard = step(0.3, x) - step(0.7, x);\nfloat soft = smoothstep(0.1, 0.3, x) - smoothstep(0.7, 0.9, x);' },
        hint: 'float b = smoothstep(0.2, 0.4, uv.x) - smoothstep(0.6, 0.8, uv.x);',
        solution: MAIN(`    float b = smoothstep(0.2, 0.4, uv.x) - smoothstep(0.6, 0.8, uv.x);
    return float4(b, b, b, 1);`),
        explanation: 'Building shapes by adding and subtracting smooth edges is the base of procedural drawing.',
      },
    ],
  },
  'hlsl-3-1': {
    source: { title: 'The Book of Shaders – Shapes', url: BOOK + '07/' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `Draw a **white disc** of radius **0.3** in the center, on black.${NOTE}`,
        starter: MAIN(`    float d = 0;
    float disc = 0;
    return float4(disc, disc, disc, 1);`),
        tests: `expect(rgb(0.5, 0.5), [1, 1, 1], "the center is white")
expect(rgb(0.5, 0.25), [1, 1, 1], "inside, near the top")
expect(rgb(0.5, 0.85), [0, 0, 0], "outside, below")
expect(rgb(0.1, 0.1), [0, 0, 0], "the corner is black")`,
        concept: { title: 'Distance to the center', text: '`distance(uv, float2(0.5, 0.5))` is how far the pixel is from the center. `1 - step(0.3, d)` is 1 when `d` is below 0.3.', code: 'float d = distance(uv, float2(0.2, 0.2));\nfloat spot = 1 - step(0.1, d);   // small disc at the top left' },
        hint: 'float d = distance(uv, float2(0.5, 0.5)); float disc = 1 - step(0.3, d);',
        solution: MAIN(`    float d = distance(uv, float2(0.5, 0.5));
    float disc = 1 - step(0.3, d);
    return float4(disc, disc, disc, 1);`),
        explanation: 'Replace step with smoothstep(0.3, 0.29, d) for an anti-aliased edge.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `Draw a **red ring** (between radius 0.25 and 0.35) on a **dark blue** background \`(0, 0, 0.2)\`. Build the ring mask, then color it with \`lerp\`.${NOTE}`,
        starter: MAIN(`    float3 background = float3(0, 0, 0.2);
    float3 red = float3(1, 0, 0);
    float d = distance(uv, float2(0.5, 0.5));
    return float4(background, 1);`),
        tests: `expect(rgb(0.5, 0.5), [0, 0, 0.2], "the center is background")
expect(rgb(0.5, 0.2), [1, 0, 0], "the ring is red")
expect(rgb(0.05, 0.05), [0, 0, 0.2], "the corner is background")`,
        concept: { title: 'Masks and lerp', text: 'A ring is "outside 0.25" minus "outside 0.35": `step(0.25, d) - step(0.35, d)`. Then `lerp(background, red, ring)` paints red where the mask is 1.', code: 'float3 c = lerp(float3(1, 1, 1), float3(0, 0, 0), mask);' },
        hint: 'float ring = step(0.25, d) - step(0.35, d); return float4(lerp(background, red, ring), 1);',
        solution: MAIN(`    float3 background = float3(0, 0, 0.2);
    float3 red = float3(1, 0, 0);
    float d = distance(uv, float2(0.5, 0.5));
    float ring = step(0.25, d) - step(0.35, d);
    return float4(lerp(background, red, ring), 1);`),
        explanation: 'Masks separate the shape (where) from the color (what): you can change one without touching the other.',
      },
    ],
  },
  'hlsl-3-2': {
    source: { title: 'The Book of Shaders – Patterns', url: BOOK + '09/' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `Repeat the UV gradient in a **4 × 4 grid**: in each tile, red follows the local x and green the local y.${NOTE}`,
        starter: MAIN('    return float4(uv, 0, 1);'),
        tests: `expectNear(rgb(0.1, 0.1), [0.42, 0.42, 0], "first tile")
expectNear(rgb(0.3, 0.05), [0.22, 0.22, 0], "second tile: starts again")
expectNear(rgb(0.8, 0.8), [0.22, 0.22, 0], "last tile")`,
        concept: { title: 'frac(uv * n)', text: 'Multiply by 4 so `uv` goes from 0 to 4, then `frac` keeps the part after the decimal point: each tile gets its own 0 → 1.', code: 'float2 cell = frac(uv * 3);   // 3 × 3 tiles' },
        hint: 'float2 cell = frac(uv * 4); return float4(cell, 0, 1);',
        solution: MAIN(`    float2 cell = frac(uv * 4);
    return float4(cell, 0, 1);`),
        explanation: 'Anything you draw with cell instead of uv (a disc, a band) is repeated in every tile.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `Draw an **8 × 8 checkerboard**: the top-left square is black, its neighbours white.${NOTE}`,
        starter: MAIN(`    float2 id = uv * 8;
    float b = 0;
    return float4(b, b, b, 1);`),
        tests: `expect(rgb(0.05, 0.05), [0, 0, 0], "top-left square black")
expect(rgb(0.18, 0.05), [1, 1, 1], "its right neighbour white")
expect(rgb(0.05, 0.18), [1, 1, 1], "the square below white")
expect(rgb(0.18, 0.18), [0, 0, 0], "diagonal black")`,
        concept: { title: 'Cell numbers', text: '`floor(uv * 8)` gives whole cell numbers. Their sum is even or odd in a checker pattern, and `fmod(sum, 2)` turns that into 0 or 1.', code: 'float2 id = floor(uv * 4);\nfloat odd = fmod(id.x, 2);   // vertical stripes' },
        hint: 'float2 id = floor(uv * 8); float b = fmod(id.x + id.y, 2);',
        solution: MAIN(`    float2 id = floor(uv * 8);
    float b = fmod(id.x + id.y, 2);
    return float4(b, b, b, 1);`),
        explanation: 'frac gives the position inside a tile, floor gives which tile: together they build any tiled pattern.',
      },
    ],
  },
  'hlsl-4-1': {
    source: { title: 'LearnOpenGL – Basic lighting', url: 'https://learnopengl.com/Lighting/Basic-Lighting' },
    practice: [
      {
        type: 'code', lang: 'hlsl',
        prompt: `Write a function \`circle(uv, center, radius)\` that returns 1 inside the circle and 0 outside. Use it to draw **two white discs** of radius 0.15, centered at \`(0.3, 0.5)\` and \`(0.7, 0.5)\`.${NOTE}`,
        starter: MAIN(`    float b = 0;
    return float4(b, b, b, 1);`),
        tests: `expect(rgb(0.3, 0.5), [1, 1, 1], "left disc")
expect(rgb(0.7, 0.5), [1, 1, 1], "right disc")
expect(rgb(0.5, 0.5), [0, 0, 0], "black between them")
expect(rgb(0.3, 0.2), [0, 0, 0], "black above")`,
        concept: { title: 'Declaring a function', text: 'Write the return type, the name, then each parameter with its type. Put it **above** `main`. Combine two shapes with `max` (union).', code: 'float band(float x, float from, float to)\n{\n    return step(from, x) - step(to, x);\n}' },
        hint: 'float circle(float2 uv, float2 center, float radius) { return 1 - step(radius, distance(uv, center)); } then b = max(circle(uv, float2(0.3, 0.5), 0.15), circle(uv, float2(0.7, 0.5), 0.15));',
        solution: `float circle(float2 uv, float2 center, float radius)
{
    return 1 - step(radius, distance(uv, center));
}

${MAIN(`    float b = max(circle(uv, float2(0.3, 0.5), 0.15), circle(uv, float2(0.7, 0.5), 0.15));
    return float4(b, b, b, 1);`)}`,
        explanation: 'max keeps the brighter of the two masks: a union. Adding them would also work here, but max stays at 1 if shapes overlap.',
      },
      {
        type: 'code', lang: 'hlsl',
        prompt: `The starter computes the **normal** \`n\` of a sphere for each pixel. Light it with Lambert: the light comes from the **top left, in front**, direction \`normalize(float3(-1, 1, 1))\`. The brightness is \`saturate(dot(n, L))\`, multiplied by \`albedo\`.${NOTE}`,
        starter: MAIN(`    float2 p = (uv - 0.5) * 2;
    float inside = 1 - step(1, length(p));
    float3 n = float3(p.x, -p.y, sqrt(saturate(1 - dot(p, p))));
    float3 albedo = float3(1, 0.5, 0.2);

    return float4(albedo * inside, 1);`),
        tests: `check(rgb(0.35, 0.35)[0] > 0.7, "the top left of the sphere faces the light")
check(rgb(0.65, 0.65)[0] < 0.3, "the bottom right is in shadow")
expect(rgb(0.03, 0.03), [0, 0, 0], "outside the sphere stays black")`,
        concept: { title: 'Lambert in two lines', text: '`L` is the direction **toward** the light, normalized. `saturate(dot(n, L))` is 1 where the surface faces the light, 0 where it turns away. Multiply the surface color by it.', code: 'float3 L = normalize(float3(0, 1, 0));   // light from above\nfloat diffuse = saturate(dot(n, L));\nfloat3 color = albedo * diffuse;' },
        hint: 'float3 L = normalize(float3(-1, 1, 1)); float diffuse = saturate(dot(n, L)); return float4(albedo * diffuse * inside, 1);',
        solution: MAIN(`    float2 p = (uv - 0.5) * 2;
    float inside = 1 - step(1, length(p));
    float3 n = float3(p.x, -p.y, sqrt(saturate(1 - dot(p, p))));
    float3 albedo = float3(1, 0.5, 0.2);

    float3 L = normalize(float3(-1, 1, 1));
    float diffuse = saturate(dot(n, L));
    return float4(albedo * diffuse * inside, 1);`),
        explanation: 'p.y is flipped because uv.y grows downward while the light vector uses y up. Add a little ambient light (diffuse + 0.1) to avoid pure black shadows.',
      },
    ],
  },
} satisfies Practice;
