import { BaseNode } from "./BaseNode";

export const FilterNode = () => {
  return (
    <BaseNode title="Filter" inputs={["input"]} outputs={["output"]}>
      <div>Filter Node</div>
    </BaseNode>
  );
};
