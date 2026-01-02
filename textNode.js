import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);

  // Extract variables like {{input}}, {{name}} from text
  useEffect(() => {
    const regex = /{{\s*([a-zA-Z0-9_]+)\s*}}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.push(match[1]);
    }
    setVariables(matches);
    data.text = text; // update node data
  }, [text, data]);

  return (
    <div
      style={{
        width: 200,
        minHeight: 80 + variables.length * 20, // grow height with variables
        border: "1px solid black",
        padding: "5px",
      }}
    >
      <div>Text Node</div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something like Hello {{name}}"
        style={{ width: "100%", marginBottom: "5px" }}
      />

      {/* Dynamic handles for each variable */}
      {variables.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          style={{ top: `${50 + i * 20}px` }}
        />
      ))}

      {/* Output handle */}
      <Handle type="source" position={Position.Right} id={`${id}-output`} />
    </div>
  );
};
