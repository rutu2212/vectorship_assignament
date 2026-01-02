import { BaseNode } from "./BaseNode";

export const LLMNode = () => {
  return (
    <BaseNode
      title="LLM"
      inputs={["system", "prompt"]}
      outputs={["response"]}
    >
      <p>This is a LLM.</p>
    </BaseNode>
  );
};
