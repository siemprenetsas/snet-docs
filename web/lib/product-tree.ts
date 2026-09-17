type TreeNode = {
  type?: string;
  name?: unknown;
  url?: string;
  index?: { url?: string };
  children?: TreeNode[];
};

function nodeTouchesProduct(node: TreeNode, product: string): boolean {
  const haystack = `${node.url ?? ''} ${node.index?.url ?? ''} ${String(node.name ?? '')}`;
  if (haystack.includes(`/docs/${product}`) || haystack.includes(`/${product}`)) {
    return true;
  }
  return (node.children ?? []).some((child) => nodeTouchesProduct(child, product));
}

export function treeForProduct(tree: TreeNode, product: string) {
  const match = (tree.children ?? []).find((child) => nodeTouchesProduct(child, product));

  if (!match?.children) return tree;

  return {
    ...tree,
    children: match.children,
  };
}

export function productFrameClass(productSlug?: string) {
  if (!productSlug) return '';

  return ['snet-product-wordpress', productSlug !== 'paginas-web' ? `snet-product-${productSlug}` : '']
    .filter(Boolean)
    .join(' ');
}
