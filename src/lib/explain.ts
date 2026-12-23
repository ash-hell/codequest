// Turns what a failed run printed (errors, failed checks) into a plain explanation of what to look at.
import type { CodeStep } from './types';

export type OutputLine = { kind: 'pass' | 'fail' | 'error' | 'log'; text: string };
type Rule = [RegExp, (m: RegExpMatchArray) => string];

const JS_RULES: Rule[] = [
  [/(\w+) is not defined/, (m) => `\`${m[1]}\` does not exist at this point. Check its spelling (upper and lower case matter) and that it is declared with const, let or function before it is used.`],
  [/Assignment to constant variable/, () => 'A const was given a new value. Declare it with let if its value must change.'],
  [/Identifier '(\w+)' has already been declared/, (m) => `\`${m[1]}\` is declared twice. Keep a single const / let / function with that name.`],
  [/([\w.$]+) is not a function/, (m) => `\`${m[1]}\` is called with ( ) but it is not a function: check its name, or whether it was set to another value (like null).`],
  [/Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '(\w+)'\))?/, (m) => `You read ${m[2] ? `.${m[2]}` : 'a property'} on something that is ${m[1]}. Often a function forgot to return its result, or a variable was never given a value.`],
  [/await is only valid/, () => 'await can only be used inside an async function: add async before function.'],
  [/Maximum call stack/, () => 'A function calls itself without ever stopping (infinite recursion). Check its stopping condition.'],
  [/Unexpected end of input|missing \) |Unexpected token|Unterminated|Invalid or unexpected token|SyntaxError/, () => 'The code cannot be read: a bracket, a parenthesis or a quote is probably missing or extra. Check that every ( { [ " ` is closed, in the right order.'],
];

const PY_RULES: Rule[] = [
  [/NameError: name '(\w+)' is not defined/, (m) => `\`${m[1]}\` does not exist at this point. Check its spelling (upper and lower case matter) and that it is assigned before this line.`],
  [/IndentationError: expected an indented block/, () => 'After a line ending with a colon (if, for, def…), the next lines must be indented by 4 spaces (⇥ key).'],
  [/IndentationError|TabError|unindent does not match/, () => 'The indentation is inconsistent: lines of the same block must start at exactly the same position (use 4 spaces).'],
  [/SyntaxError: expected ':'/, () => 'A line starting with if, for, def, while… must end with a colon (:).'],
  [/SyntaxError/, () => 'The code cannot be read: a parenthesis, a bracket, a quote or a colon is probably missing.'],
  [/KeyError: (.+)/, (m) => `The key or column ${m[1]} does not exist. Check its exact spelling (case matters) in the data.`],
  [/AttributeError: '(\w+)' object has no attribute '(\w+)'/, (m) => `A ${m[1]} has no .${m[2]}: check the method name, or the type of the value you call it on.`],
  [/TypeError: (?:can only concatenate|unsupported operand)/, () => 'Two values of different types are combined (for example text + number). Convert one of them first (str(), int(), float()).'],
  [/TypeError: '(\w+)' object is not callable/, (m) => `A ${m[1]} is called with ( ) but it is not a function: a variable may hide a function with the same name.`],
  [/ModuleNotFoundError: No module named '(\w+)'/, (m) => `The module ${m[1]} is not available here. Only the standard library, pandas and numpy can be imported.`],
];

const RUST_RULES: Rule[] = [
  [/E0382|use of moved value|borrow of moved value/, () => 'A value is used after being moved (given to another variable or to a function). Pass a reference with &, or use .clone() if you really need a copy.'],
  [/E0384|cannot assign twice to immutable/, () => 'A variable is changed but was not declared mutable: write let mut.'],
  [/E0499|E0502|E0506|cannot borrow .* as mutable/, () => 'Two borrows conflict: a value cannot be changed (&mut) while it is also borrowed elsewhere. Finish using one reference before creating the other.'],
  [/E0308|mismatched types/, () => 'A value does not have the type expected here (for example i32 instead of f64, or String instead of &str). Read “expected … found …” in the message.'],
  [/E0425|cannot find value `(\w+)`/, (m) => `\`${m[1] ?? 'a name'}\` does not exist here: check its spelling, or declare it with let before using it.`],
  [/E0599|no method named `(\w+)`/, (m) => `There is no method ${m[1] ? `.${m[1]}()` : ''} on this type: check its name, or add the missing impl block.`],
  [/E0277/, () => 'An operation is not possible between these types (for example adding an integer and a float). Convert one value, e.g. x as f64.'],
  [/E0106|missing lifetime/, () => 'A returned reference needs to come from a parameter: take the input as &str and return a slice of it.'],
  [/panicked at/, () => 'The program crashed at run time (panic), often because of unwrap() on an error or an index out of bounds. Handle the Err / None case instead.'],
  [/error(\[E\d+\])?:/, () => 'The compiler refused the code. Read the first “error” line and the line number after “-->”.'],
];

const HLSL_RULES: Rule[] = [
  [/No main function/, () => 'The shader needs an entry point: float4 main(float2 uv : TEXCOORD) : SV_Target { … return float4(r, g, b, 1); }'],
  [/'(\w+)' : undeclared identifier/, (m) => `\`${m[1]}\` does not exist here: check its spelling, or declare it (float3 ${m[1]} = …;) before this line.`],
  [/'(\w+)' : no matching overloaded function/, (m) => `${m[1]}() does not accept these arguments: check how many there are and their types (float, float2, float3…).`],
  [/cannot convert|wrong operand types|assign/, () => 'Two types do not match (for example float3 and float4, or a number given to a float3). Write the full constructor: float3(0, 0, 0), or take the right components with .xyz / .rgb.'],
  [/function does not return|missing return|Missing return/, () => 'Every path of the function must end with return.'],
  [/syntax error/, () => 'The shader cannot be read: a ; at the end of a line, a parenthesis or a brace is probably missing. Check the line given in red.'],
  [/WebGL is not available/, () => 'This device cannot draw shaders (WebGL is off). Try another browser or the phone app.'],
];

const CPP_RULES: Rule[] = [
  [/'(\w+)' was not declared in this scope/, (m) => `\`${m[1]}\` is unknown here: check its spelling, declare it before use, or add its namespace (std::).`],
  [/expected '([;})\]])' before/, (m) => `A \`${m[1]}\` is missing just before the line given: often the ; at the end of the previous statement.`],
  [/no matching function for call to/, () => 'No function accepts these arguments: check their number and types (int, float, std::string, a pointer or a reference).'],
  [/cannot convert|invalid conversion/, () => 'Two types do not match, for example a pointer where a value is expected. Add * to read through a pointer, or & to take an address.'],
  [/has no member named '(\w+)'/, (m) => `This type has no \`${m[1]}\`: check the spelling, and use . on an object but -> on a pointer.`],
  [/pure virtual|abstract/, () => 'The class still has a pure virtual function (= 0): override it in the derived class before creating objects.'],
  [/Segmentation fault|signal 11|Exited with code 139/, () => 'The program read memory it does not own: a null or dangling pointer, or an index out of range.'],
  [/error:/, () => 'The compiler refused the code. Read the first “error:” line: “line N” is the line of your code.'],
];

const RULES: Record<CodeStep['lang'], Rule[]> = { js: JS_RULES, jsx: JS_RULES, three: JS_RULES, python: PY_RULES, rust: RUST_RULES, hlsl: HLSL_RULES, cpp: CPP_RULES };

/** One or two sentences about the most important problem in the output, or null if all went well. */
export function explainFailure(lang: CodeStep['lang'], lines: OutputLine[]): string | null {
  const error = lines.find((l) => l.kind === 'error');
  if (error) {
    for (const [re, say] of RULES[lang]) {
      const m = error.text.match(re);
      if (m) return say(m);
    }
    return 'The code stopped with an error before the checks could finish. Read the red line in the output.';
  }
  const failed = lines.filter((l) => l.kind === 'fail');
  if (failed.length) {
    const first = failed[0].text;
    const detail = first.includes(' — expected ')
      ? 'Compare what was expected with what your code produced.'
      : 'Your code runs, but its result is not the one asked for.';
    return `${failed.length === 1 ? 'One check fails' : `${failed.length} checks fail`}: “${first.split(' — ')[0]}”. ${detail} Read the instructions again, or open the explanation card.`;
  }
  if (!lines.some((l) => l.kind === 'pass')) return 'Nothing was checked: the code may have stopped early, or the expected names are missing.';
  return null;
}
