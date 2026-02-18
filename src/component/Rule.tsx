import { FIELDS, OPERATORS } from "../utils/AppConstant";

export function Rule({ rule, onUpdate, onDelete }) {

    return (
        <div style={{ display: "flex", gap: '6px', width: '100%', margin: '2px 0', justifyContent: 'space-between', alignItems: 'baseline', }}>
            <div>
                {/* <span style={{ marginLeft: '8px' }}> :: </span> */}
            <button style={{ background: 'none', color: 'red', fontSize: '14px', fontWeight:'bold' }} onClick={() => onDelete(rule.id)} title="Delete">
                X
            </button>

                <select
                    style={{ marginLeft: '2px', fontSize: 18 }}
                    value={rule.field}
                    onChange={(e) => onUpdate(rule.id, { field: e.target.value })}>
                    {FIELDS.map((f) => <option key={f}>{f}</option>)}
                </select>

                <select
                    style={{ marginLeft: '8px', fontSize: 18 }}
                    value={rule.operator}
                    onChange={(e) => onUpdate(rule.id, { operator: e.target.value })}>
                    {OPERATORS.map((o) => <option key={o}>{o}</option>)}
                </select>

                <input
                    style={{ marginLeft: '8px', fontSize: 18 }}
                    placeholder="Enter Value..."
                    value={rule.value}
                    onChange={(e) => onUpdate(rule.id, { value: e.target.value })} />

            </div>
        </div>
    )
}