
import type { ArticleNode } from "@/app/types/article.types";

export function extractArticleText(nodes: ArticleNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === "text") {
        return node.text ?? "";
      }

      if (node.type === "hardBreak") {
        return "\n";
      }

      if (node.type === "image" || node.type === "youtube") {
        return "";
      }

      const children = node.content
        ? extractArticleText(node.content)
        : "";

      if (node.type === "paragraph" || node.type === "heading") {
        return `${children}\n\n`;
      }

      if (node.type === "listItem") {
        return `${children}\n`;
      }

      if (node.type === "bulletList") {
        return (
          node.content
            ?.map((child) => `• ${extractArticleText([child]).trim()}`)
            .join("\n") ?? ""
        );
      }

      if (node.type === "orderedList") {
        return (
          node.content
            ?.map(
              (child, index) =>
                `${index + 1}. ${extractArticleText([child]).trim()}`
            )
            .join("\n") ?? ""
        );
      }

      if (node.type === "blockquote") {
        return `${children}\n`;
      }

      return children;
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
