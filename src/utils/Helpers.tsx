import { FIELDS, OPERATORS } from "./AppConstant";

export const createRule = () => ({
    id: crypto.randomUUID(),
    type: "rule",
    field: FIELDS[0],
    operator: OPERATORS[0],
    value: "",
});

export const createGroup = (operator = "AND") => ({
    id: crypto.randomUUID(),
    type: "group",
    operator,
    children: [createRule()]
});

export function addChild(tree, nodeId, child) {
    if(tree.id == nodeId) {
        return {...tree, children: [...tree.children, child]}
    }

    if(tree.type === "group") {
        return {
            ...tree,
            children: tree.children.map((c) => addChild(c, nodeId, child))
        }
    }

    return tree;
}

export function deleteNode(tree, nodeId) {
    if(tree.type != "group") return tree;
    return {
        ...tree,
        children: tree.children.filter((c) => c.id != nodeId)
        .map((c) => deleteNode(c, nodeId))
    }
}

export function updateNode(tree, nodeId, updater) {
    if(tree.id == nodeId) return updater(tree);

    if(tree.type == "group") {
        return {
            ...tree,
            children: tree.children.map((c) => updateNode(c, nodeId, updater))
        }
    }

    return tree;
}