/**
 * Split blog post markdown into structured blocks for rendering.
 * Handles headings, lists after labels, fenced code, and paragraphs.
 */
function parseBlogMarkdown(markdown) {
  const blocks = [];
  const rawBlocks = String(markdown).trim().split(/\n\n+/);

  for (const block of rawBlocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const codeMatch = trimmed.match(/^```(\w*)\n([\s\S]*?)```$/);
    if (trimmed.startsWith("```") && codeMatch) {
      blocks.push({
        type: "code",
        lang: codeMatch[1] || "",
        content: codeMatch[2].trimEnd(),
      });
      continue;
    }

    if (
      trimmed.startsWith("**") &&
      trimmed.endsWith("**") &&
      trimmed.split("**").length === 3
    ) {
      blocks.push({ type: "h2", text: trimmed.replace(/\*\*/g, "") });
      continue;
    }

    const lines = trimmed.split("\n");
    const listStart = lines.findIndex((line) => line.startsWith("- "));

    if (listStart === 0) {
      blocks.push({
        type: "ul",
        items: lines
          .filter((line) => line.startsWith("- "))
          .map((line) => line.slice(2)),
      });
      continue;
    }

    if (listStart > 0) {
      const before = lines.slice(0, listStart).join("\n").trim();
      const items = lines
        .slice(listStart)
        .filter((line) => line.startsWith("- "))
        .map((line) => line.slice(2));

      if (before) {
        if (/^\*\*[^*]+\*\*:?\s*$/.test(before)) {
          blocks.push({
            type: "h3",
            text: before.replace(/\*\*/g, "").replace(/:?\s*$/, ""),
          });
        } else {
          blocks.push({ type: "p", text: before });
        }
      }
      if (items.length) {
        blocks.push({ type: "ul", items });
      }
      continue;
    }

    if (
      lines.length > 1 &&
      /^\*\*[^*]+\*\*:?\s*$/.test(lines[0].trim())
    ) {
      blocks.push({
        type: "h3",
        text: lines[0].replace(/\*\*/g, "").replace(/:?\s*$/, ""),
      });
      const rest = lines.slice(1).join("\n").trim();
      if (rest) blocks.push({ type: "p", text: rest });
      continue;
    }

    blocks.push({ type: "p", text: trimmed });
  }

  return blocks;
}

module.exports = { parseBlogMarkdown };