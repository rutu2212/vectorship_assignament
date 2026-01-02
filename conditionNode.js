import { BaseNode } from "./BaseNode";

export const ConditionNode = () => {
  return (
    <BaseNode title="Condition" inputs={["condition"]} outputs={["true", "false"]}>
      <div>Condition Node</div>
    </BaseNode>
  );
};
