import { useCallback, useState } from 'react'
import './App.css'
import { Group } from './component/Group'
import { addChild, createGroup, deleteNode, updateNode } from './utils/Helpers';

function App() {
  const [tree, setTree] = useState(createGroup());
  const [count, setCount] = useState(0)


  const handleUpdate = useCallback((nodeId, patch) => {
    setTree((prev) => updateNode(prev, nodeId, (n) => ({ ...n, ...patch })));
  }, []);

  const handleAdd = useCallback((nodeId, child) => {
    console.log(nodeId, child);
    setTree((prev) => addChild(prev, nodeId, child));
  }, []);

  const handleDelete = useCallback((nodeId) => {
    setTree((prev) => deleteNode(prev, nodeId));
  }, [])

  return (
    <>
      <Group
        group={tree}
        onUpdate={handleUpdate}
        onAdd={handleAdd}
        onDelete={handleDelete}
        depth={0} />

      <h4>Current Config:</h4>
      <textarea
        style={{ width: '100%', height: 'max-content', fieldSizing: 'content' }}
        value={JSON.stringify(tree, null, 1)}
        onChange={() => { }}
        readOnly />
      {/* <div>
        <span>{JSON.stringify(tree, null)}</span>
      </div> */}
    </>
  )
}

export default App
