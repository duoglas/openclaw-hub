const DEAD_PREFIX = "https://www.edweek.org/technology/microsoft-outage";

export default function remarkOfflineSource() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === "link" && typeof node.url === "string" && node.url.startsWith(DEAD_PREFIX)) {
        const originalText = (node.children ?? []).map((c) => c.value ?? "").join("").trim();
        node.type = "text";
        node.children = undefined;
        node.url = undefined;
        node.value = originalText ? `${originalText}（来源已下线）` : "（来源已下线）";
        return;
      }
      for (const child of node.children ?? []) visit(child);
    };
    visit(tree);
  };
}
