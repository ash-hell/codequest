import type { Course } from '../lib/types';

// Follows The Book of Shaders (Patricio Gonzalez Vivo & Jen Lowe), written in HLSL instead of GLSL.
export default {
  id: 'hlsl',
  title: 'HLSL shaders',
  tagline: 'Draw with math: pixel shaders, gradients, shapes, patterns and light.',
  icon: 'color-palette',
  color: '#00A6A6',
  order: 3.5,
  units: [
    {
      id: 'hlsl-u1',
      title: 'First pixels',
      lessons: [
        {
          id: 'hlsl-1-1',
          title: 'Hello, pixel',
          steps: [
            {
              type: 'learn',
              title: 'What is a pixel shader?',
              text: `A **shader** is a small program that runs on the graphics card (GPU). **HLSL** (High-Level Shading Language) is the shader language of DirectX, used by Unreal, Unity and most PC and Xbox games.

A **pixel shader** runs **once per pixel**, all pixels in parallel. It has one job: return the **color** of its pixel. It cannot see what its neighbours return.`,
              code: `float4 main(float2 uv : TEXCOORD) : SV_Target
{
    return float4(1, 0, 0, 1);   // every pixel is red
}`,
            },
            {
              type: 'learn',
              title: 'Vector types',
              text: `HLSL computes with **vectors**:

- \`float\`: one number;
- \`float2\`: 2 numbers (a position, a UV);
- \`float3\`: 3 numbers (a color \`r, g, b\` or a direction \`x, y, z\`);
- \`float4\`: 4 numbers (a color with **alpha**, the opacity).

Colors go from **0 to 1**, not 0 to 255: \`float4(1, 0.5, 0, 1)\` is orange.

The words after \`:\` are **semantics**: \`TEXCOORD\` says \`uv\` is a texture coordinate, \`SV_Target\` that the result is written to the screen.`,
              code: `float3 orange = float3(1, 0.5, 0);
float4 pixel = float4(orange, 1);   // a float3 + alpha = a float4`,
            },
            {
              type: 'choice',
              prompt: 'Which color is float4(0, 0, 1, 1)?',
              options: ['Blue', 'Red', 'Black'],
              answer: 0,
              explanation: 'The components are red, green, blue, alpha: only blue is on.',
            },
            {
              type: 'learn',
              title: 'Swizzling',
              text: `You can read the components of a vector by name, in **any order**: \`.x .y .z .w\` or \`.r .g .b .a\`. This is called **swizzling**.

- \`color.r\`: the red component;
- \`color.rgb\`: a \`float3\` with the first three;
- \`color.bgr\`: the same, in reverse order;
- \`uv.yx\`: x and y swapped.`,
              code: `float4 c = float4(1, 0.5, 0.2, 1);
float3 rgb = c.rgb;      // (1, 0.5, 0.2)
float3 flipped = c.bgr;  // (0.2, 0.5, 1)
float red = c.x;         // 1: .x is .r`,
            },
            {
              type: 'input',
              prompt: 'With c = float3(0.1, 0.2, 0.3), what is c.z?',
              answers: ['0.3'],
              explanation: '.z is the third component, like .b.',
            },
          ],
        },
        {
          id: 'hlsl-1-2',
          title: 'UV coordinates',
          steps: [
            {
              type: 'learn',
              title: 'Where am I?',
              text: `Every pixel runs the same code. What makes them different is their **position**, \`uv\`:

- \`uv.x\` goes from **0** (left) to **1** (right);
- \`uv.y\` goes from **0** (top) to **1** (bottom), the HLSL / DirectX convention.

Using a coordinate as a color is the shader programmer's \`print\`: you **see** the value.`,
              code: `float4 main(float2 uv : TEXCOORD) : SV_Target
{
    return float4(uv.x, 0, 0, 1);  // black on the left, red on the right
}`,
            },
            {
              type: 'choice',
              prompt: 'What does return float4(uv.y, uv.y, uv.y, 1) draw?',
              options: [
                'A gray gradient: black at the top, white at the bottom',
                'A gradient from left to right',
                'A white screen',
              ],
              answer: 0,
              explanation: 'The three components are equal, so it is gray; uv.y grows from 0 at the top to 1 at the bottom.',
            },
            {
              type: 'choice',
              prompt: 'In GLSL (OpenGL, The Book of Shaders), where is y = 0?',
              options: ['At the bottom', 'At the top', 'In the middle'],
              answer: 0,
              explanation: 'OpenGL puts y = 0 at the bottom, DirectX at the top. When porting a shader, 1 - uv.y flips it.',
            },
          ],
        },
      ],
    },
    {
      id: 'hlsl-u2',
      title: 'Shaping functions',
      lessons: [
        {
          id: 'hlsl-2-1',
          title: 'lerp and saturate',
          steps: [
            {
              type: 'learn',
              title: 'Mixing with lerp',
              text: `\`lerp(a, b, t)\` (linear interpolation) blends two values:

- \`t = 0\` gives \`a\`;
- \`t = 1\` gives \`b\`;
- \`t = 0.5\` gives the middle.

It works on numbers and on whole colors. With \`t = uv.x\`, you get a gradient from \`a\` on the left to \`b\` on the right. (GLSL calls it \`mix\`.)`,
              code: `float3 sky = lerp(float3(1, 0.6, 0.3), float3(0.1, 0.2, 0.6), uv.y);`,
            },
            {
              type: 'learn',
              title: 'Keeping values in range',
              text: `Math easily goes below 0 or above 1. \`saturate(x)\` **clamps** to [0, 1]: negative values become 0, values over 1 become 1. It is the same as \`clamp(x, 0, 1)\`, and on GPUs it is free.

The screen clamps the **final** color anyway, but not the values you compute along the way. Multiply two negative numbers and you get a positive one: light where there should be none.`,
              code: `saturate(-0.3)  // 0
saturate(0.4)   // 0.4
saturate(1.7)   // 1`,
            },
            {
              type: 'choice',
              prompt: 'What does lerp(10, 20, 0.25) give?',
              options: ['12.5', '15', '2.5'],
              answer: 0,
              explanation: '10 + (20 - 10) × 0.25 = 12.5.',
            },
            {
              type: 'input',
              prompt: 'What does saturate(-2) give?',
              answers: ['0'],
              explanation: 'Every value below 0 becomes 0.',
            },
          ],
        },
        {
          id: 'hlsl-2-2',
          title: 'step and smoothstep',
          steps: [
            {
              type: 'learn',
              title: 'Hard edges: step',
              text: `\`step(edge, x)\` returns **0** if \`x < edge\`, otherwise **1**. It replaces an \`if\`: GPUs prefer math to branches.

\`step(0.5, uv.x)\` is black on the left half and white on the right half. Subtracting two steps gives a band: \`step(0.3, x) - step(0.7, x)\` is 1 only between 0.3 and 0.7.`,
              code: `float right = step(0.5, uv.x);   // 0 then 1`,
            },
            {
              type: 'learn',
              title: 'Soft edges: smoothstep',
              text: `\`smoothstep(a, b, x)\` goes **smoothly** from 0 to 1 while \`x\` goes from \`a\` to \`b\`: 0 before \`a\`, 1 after \`b\`, an S-curve in between.

Use it for anti-aliased edges, glows and fades. The closer \`a\` and \`b\`, the sharper the edge.`,
              code: `float fade = smoothstep(0.2, 0.8, uv.x);
float band = smoothstep(0.2, 0.4, uv.x) - smoothstep(0.6, 0.8, uv.x);`,
            },
            {
              type: 'choice',
              prompt: 'What does step(0.5, 0.2) return?',
              options: ['0', '1', '0.2'],
              answer: 0,
              explanation: 'x (0.2) is below the edge (0.5): step returns 0. Mind the order of the arguments: edge first.',
            },
            {
              type: 'choice',
              prompt: 'Why prefer step to an if in a shader?',
              options: [
                'GPUs run pixels in lockstep: branches can make every pixel pay for both sides',
                'if does not exist in HLSL',
                'step is more precise',
              ],
              answer: 0,
              explanation: 'if exists, but pixels run in groups: when they take different branches, the group runs both. Branch-free math is often faster.',
            },
          ],
        },
      ],
    },
    {
      id: 'hlsl-u3',
      title: 'Shapes and patterns',
      lessons: [
        {
          id: 'hlsl-3-1',
          title: 'Circles with distance',
          steps: [
            {
              type: 'learn',
              title: 'Distance fields',
              text: `\`distance(a, b)\` gives the distance between two points; \`length(v)\` the length of a vector, so \`distance(a, b)\` is \`length(a - b)\`.

The distance of each pixel to the center is a **distance field**: compare it with a radius to draw a disc.

- \`d < r\`: inside;
- \`step(r, d)\`: 0 inside, 1 outside, so \`1 - step(r, d)\` is the disc.`,
              code: `float d = distance(uv, float2(0.5, 0.5));
float disc = 1 - step(0.3, d);`,
            },
            {
              type: 'learn',
              title: 'Coloring a shape',
              text: `A **mask** is a value between 0 and 1 that says where a shape is. Use it as the \`t\` of \`lerp\` to paint the shape over a background:

\`lerp(background, shapeColor, mask)\`

Combine masks with math: \`max(a, b)\` is a union, \`a * b\` an intersection, \`a - b\` cuts \`b\` out of \`a\`.`,
              code: `float3 color = lerp(float3(0, 0, 0.2), float3(1, 0.8, 0), disc);`,
            },
            {
              type: 'choice',
              prompt: 'How do you turn a disc into a ring?',
              options: [
                'step(0.25, d) - step(0.35, d)',
                'step(0.3, d) * 2',
                'length(uv) - 0.3',
              ],
              answer: 0,
              explanation: 'Outside 0.25 minus outside 0.35 leaves only the band between the two radii.',
            },
          ],
        },
        {
          id: 'hlsl-3-2',
          title: 'Patterns with frac',
          steps: [
            {
              type: 'learn',
              title: 'Repeating space',
              text: `\`frac(x)\` keeps the decimal part: \`frac(2.7)\` is \`0.7\`. Multiply the UV, then take \`frac\`: the space repeats.

\`frac(uv * 4)\` goes from 0 to 1 **four times** across the screen: anything drawn with it appears in a 4 × 4 grid. \`floor(uv * 4)\` gives the **cell number** (0 to 3). (GLSL calls frac \`fract\`.)`,
              code: `float2 cell = frac(uv * 4);    // local uv in each tile
float2 id = floor(uv * 4);     // which tile: (0,0) to (3,3)`,
            },
            {
              type: 'learn',
              title: 'Even and odd',
              text: `\`fmod(x, 2)\` is the remainder of a division by 2: 0 for even numbers, 1 for odd ones. On cell numbers, \`fmod(id.x + id.y, 2)\` alternates like a **checkerboard**.`,
              code: `float checker = fmod(id.x + id.y, 2);`,
            },
            {
              type: 'input',
              prompt: 'What does frac(3.25) give?',
              answers: ['0.25', '.25'],
              explanation: 'The whole part (3) is dropped, 0.25 remains.',
            },
          ],
        },
      ],
    },
    {
      id: 'hlsl-u4',
      title: 'Functions and light',
      lessons: [
        {
          id: 'hlsl-4-1',
          title: 'Functions and lighting',
          steps: [
            {
              type: 'learn',
              title: 'Your own functions',
              text: `Like in C, a function declares its return type and the type of each parameter. It must be written **before** it is used.

Small functions (\`circle\`, \`box\`, \`stripes\`…) make shaders readable, and the compiler inlines them: they cost nothing.`,
              code: `float circle(float2 uv, float2 center, float radius)
{
    return 1 - step(radius, distance(uv, center));
}`,
            },
            {
              type: 'learn',
              title: 'Diffuse light with dot',
              text: `\`dot(a, b)\` multiplies two vectors component by component and adds the results. For two **normalized** vectors (length 1, see \`normalize\`), it is the **cosine** of their angle: 1 when they point the same way, 0 at 90°, negative when opposed.

**Lambert lighting**: a surface is as bright as \`dot(normal, lightDirection)\`, clamped with \`saturate\` so the back stays black.`,
              code: `float3 L = normalize(float3(-1, 1, 1));    // toward the light
float diffuse = saturate(dot(normal, L));`,
            },
            {
              type: 'learn',
              title: 'Matrices with mul',
              text: `\`float2x2\`, \`float3x3\`, \`float4x4\` are matrices: they rotate, scale and move. \`mul(M, v)\` applies the matrix \`M\` to the vector \`v\`.

In the vertex shader of a game, \`mul(worldViewProj, position)\` places each vertex on screen.`,
              code: `float a = 0.5;   // angle in radians
float2x2 rot = float2x2(cos(a), -sin(a), sin(a), cos(a));
float2 turned = mul(rot, uv - 0.5) + 0.5;`,
            },
            {
              type: 'choice',
              prompt: 'What is dot(float3(0, 0, 1), float3(0, 0, 1))?',
              options: ['1', '0', '3'],
              answer: 0,
              explanation: '0×0 + 0×0 + 1×1 = 1: same direction, full light.',
            },
            {
              type: 'choice',
              prompt: 'Why saturate the dot product for lighting?',
              options: [
                'Faces turned away give a negative value: light cannot be negative',
                'dot can return values above 100',
                'To normalize the vectors',
              ],
              answer: 0,
              explanation: 'Without saturate, a negative dot would darken other light added later.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'The Book of Shaders', url: 'https://thebookofshaders.com/' },
    { title: 'Microsoft Learn – HLSL reference', url: 'https://learn.microsoft.com/en-us/windows/win32/direct3dhlsl/dx-graphics-hlsl-reference' },
    { title: 'Catlike Coding – Unity shader tutorials', url: 'https://catlikecoding.com/unity/tutorials/rendering/' },
    { title: 'Inigo Quilez – 2D distance functions', url: 'https://iquilezles.org/articles/distfunctions2d/' },
  ],
} satisfies Course;
