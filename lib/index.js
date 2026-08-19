import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "数组扁平化";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "flatten",
    description: "把嵌套数组扁平化（可指定层数，默认全平）。",
    parameters: {"items":{"type":"array","required":true,"items":{"type":"json"},"description":"嵌套数组"},"depth":{"type":"integer","description":"层数，默认 Infinity。"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: a.items.flat(a.depth ?? Infinity) }))(args),
  }));
}

export { apply, inject, name };
