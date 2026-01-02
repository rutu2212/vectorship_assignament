import { BaseNode } from "./BaseNode";

export const MergeNode = () => {
  return (
    <BaseNode title="Merge" inputs={["input1", "input2"]} outputs={["output"]}>
      <div>Merge Node</div>
    </BaseNode>
  );
};
