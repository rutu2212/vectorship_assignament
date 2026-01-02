import { Handle, Position } from "reactflow";

export const OutputNode = ({ id, data }) => {
  return (
    <div style={{ width: 200, minHeight: 80, border: "1px solid black", padding: "5px" }}>
      <div>Output Node</div>
      <div>
        <strong>Output:</strong> {data.outputValue || ""}
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
      />
    </div>
  );
};
