// npm test — HLSL → GLSL translation (the shaders themselves are checked in a browser).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hlslToGlsl } from './runner.ts';

test('HLSL is translated to GLSL ES, line for line', () => {
  const src = `static const float3 RED = float3(1, 0, 0);
float4 main(float2 uv : TEXCOORD) : SV_Target
{
    int n = 2;
    float2x2 m = float2x2(1, 0, 0, 1);
    float3 c = lerp(RED, float3(0, 0, 1), frac(mul(m, uv).x * n));
    return float4(c, 1.5);
}`;
  const out = hlslToGlsl(src);
  assert.equal(out.split('\n').length, src.split('\n').length);
  assert.match(out, /^const vec3 RED = vec3\(1\.0, 0\.0, 0\.0\);/);
  assert.match(out, /vec4 ps_main\(vec2 uv\)\n/);
  assert.match(out, /float n = 2\.0;/);
  assert.match(out, /mat2 m = mat2\(/);
  assert.match(out, /mix\(RED, vec3\(0\.0, 0\.0, 1\.0\), fract\(\(\(uv\) \* \(m\)\)\.x \* n\)\)/);
  assert.match(out, /vec4\(c, 1\.5\)/); // decimals untouched
});
