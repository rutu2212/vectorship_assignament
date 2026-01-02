import { Handle, Position } from "reactflow";

export const BaseNode = ({ title, inputs = [], outputs = [], children }) => {
  return (
    <div style={{ width: 220, border: "1px solid black", padding: 10 }}>
      <div style={{ fontWeight: "bold", marginBottom: 8 }}>
        {title}
      </div>

      {/* Input handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input}
          type="target"
          position={Position.Left}
          id={input}
          style={{ top: 40 + index * 20 }}
        />
      ))}

      {/* Custom content */}
      <div>{children}</div>

      {/* Output handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output}
          type="source"
          position={Position.Right}
          id={output}
          style={{ top: 40 + index * 20 }}
        />
      ))}
    </div>
  );
};
