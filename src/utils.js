export const calculateGrandTotal = (rows) => {
  return rows?.reduce((total, row) => total + row.value, 0);
};

const updateParentValues = (node) => {
  if (node.children) {
    node.children = node.children.map(updateParentValues);
    node.value = node.children.reduce((sum, child) => sum + child.value, 0);
  }
  return node;
};

export const updateValueByPercentage = (rows, id, percentage) => {
  const traverse = (nodes) =>
    nodes.map((node) => {
      if (node.id === id) {
        const newVal = node.value + (node.value * percentage) / 100;
        return updateParentValues({ ...node, value: newVal });
      } else if (node.children) {
        return updateParentValues({ ...node, children: traverse(node.children) });
      }
      return node;
    });
  return traverse(rows);
};

export const updateValueDirectly = (rows, id, newValue) => {
  const traverse = (nodes) => {
    return nodes.map((node) => {
      // If this is the node to update
      if (node.id === id) {
        // If it has children, distribute the value proportionally
        if (node.children) {
          const total = node.children.reduce((sum, child) => sum + child.value, 0);
          const updatedChildren = node.children.map((child) => ({
            ...child,
            value: (child.value / total) * newValue,
          }));
          const updatedNode = {
            ...node,
            value: newValue,
            children: updatedChildren,
          };
          return updateParentValues(updatedNode);
        } 
        // Leaf node: just update value
        return { ...node, value: newValue };
      }

      // Node is not the target: traverse children if any
      if (node.children) {
        return { ...node, children: traverse(node.children) };
      }

      // Node is not affected
      return node;
    });
  };

  return traverse(rows);
};

