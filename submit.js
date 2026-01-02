import { useStore } from "./store";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    // 1️⃣ Collect input values
    const inputValues = {};
    nodes.forEach((node) => {
      if (node.type === "customInput") {
        inputValues[node.id] = node.data?.value || "";
      }
    });

    // 2️⃣ Evaluate text nodes
    let evaluatedText = "";
    nodes.forEach((node) => {
      if (node.type === "text") {
        let text = node.data?.text || "";

        // Replace {{variable}} using connected input
        edges.forEach((edge) => {
          if (edge.target === node.id) {
            const inputValue = inputValues[edge.source];
            if (inputValue !== undefined) {
              const regex = /{{\s*[\w]+\s*}}/;
              text = text.replace(regex, inputValue);
            }
          }
        });

        evaluatedText = text;
      }
    });

    // 3️⃣ Send pipeline to backend
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nodes, edges }),
    });

    const result = await response.json();

    // 4️⃣ Final alert
    alert(
      `Pipeline Submitted ✅

Nodes: ${result.num_nodes}
Edges: ${result.num_edges}
Is DAG: ${result.is_dag}

Final Output:
${evaluatedText}`
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: 20 }}>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};
