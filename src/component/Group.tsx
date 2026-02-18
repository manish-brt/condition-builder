import { createGroup, createRule } from "../utils/Helpers";
import { Rule } from "./Rule";

export function Group({ group, onUpdate, onAdd, onDelete, depth = 0 }) {
    const isAnd = group.operator === "AND"

    const toggleOperator = () => {
        onUpdate(group.id, { operator: isAnd ? "OR" : "AND" })
    }

    return (
        <div style={{ border: "1px black solid", borderRadius: '8px', margin: '4px 4px 4px 12px', zIndex: 1, backgroundColor: depth % 2 == 0 ? '#c1c1f4' : '#c3f4c3' }}>
            <div style={{ display: "flex", gap: '100px', justifyContent: 'space-between', padding: '4px', borderBottom: '1px solid' }}>
                <div>
                    <button
                        title="AND | OR"
                        onClick={toggleOperator} >
                        {group.operator}
                    </button>
                    <button className="button-text" onClick={() => { onAdd(group.id, createRule()) }}>
                        + Rule
                    </button>
                    <button className="button-text" onClick={() => { onAdd(group.id, createGroup()) }}>
                        + Group
                    </button>
                </div>

                {depth > 0 && <button className="button-text" style={{ color: 'red' }} onClick={() => { onDelete(group.id) }}>
                    Delete Group
                </button>}
            </div>

            <div>
                {group.children && group.children.length > 0
                    && group.children.map((child, i) => (
                        <div key={child.id}>
                            {child.type === "rule" ?
                                (
                                    <Rule
                                        rule={child}
                                        onUpdate={onUpdate}
                                        onDelete={onDelete}
                                    />
                                ) : (
                                    <Group
                                        group={child}
                                        onUpdate={onUpdate}
                                        onAdd={onAdd}
                                        onDelete={onDelete}
                                        depth={depth + 1}
                                    />
                                )}
                        </div>
                    ))}
            </div>
        </div>
    );
}