import { useState } from "react";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";

export const InputNode = ({ id, data }) => {
  const [value, setValue] = useState("");
  const updateNodeField = useStore((s) => s.updateNodeField);

  const onChange = (e) => {
    setValue(e.target.value);
    updateNodeField(id, "value", e.target.value);
  };

  return (
    <div style={{ width: 200, border: "1px solid black", padding: 8 }}>
      <div>Input</div>

      <input
        placeholder="Enter value"
        value={value}
        onChange={onChange}
        style={{ width: "100%" }}
      />

      <Handle type="source" position={Position.Right} id={`${id}-value`} />
    </div>
  );
};
