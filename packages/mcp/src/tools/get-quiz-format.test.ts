import { describe, expect, it } from "vitest";
import { getQuizFormatHandler } from "./get-quiz-format.js";

describe("get_quiz_format handler", () => {
  it("returns the Quiz definition JSON Schema as structuredContent (no id; runner assigns it)", () => {
    const result = getQuizFormatHandler();

    expect(result.isError).toBeUndefined();
    expect(result.structuredContent).toBeDefined();

    const schema = result.structuredContent?.schema as Record<string, unknown>;
    expect(schema).toBeDefined();
    expect(typeof schema).toBe("object");
    expect(schema.type).toBe("object");
    expect(schema).toHaveProperty("properties.title");
    expect(schema).toHaveProperty("properties.questions");
    expect(schema).not.toHaveProperty("properties.id");
  });

  it("includes a pretty-printed JSON Schema in text content", () => {
    const result = getQuizFormatHandler();
    expect(result.content).toHaveLength(1);
    const block = result.content[0];
    expect(block.type).toBe("text");
    const text = (block as { type: "text"; text: string }).text;
    expect(text).toContain("\"type\": \"object\"");
    const parsed: unknown = JSON.parse(text);
    expect(parsed).toMatchObject({ type: "object" });
  });
});
