// submit.js

export const SubmitButton = ({ nodes, edges }) => {

    const handleSubmit = async () => {
        try {

            // 🔥 Format nodes properly
            const formattedNodes = nodes.map(node => ({
                id: node.id
            }));

            // 🔥 Format edges properly
            const formattedEdges = edges.map(edge => ({
                source: edge.source,
                target: edge.target
            }));

            const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nodes: formattedNodes,
                    edges: formattedEdges
                })
            });

            if (!response.ok) {
                throw new Error("Backend error");
            }

            const data = await response.json();

            alert(`
Pipeline Summary:
Total Nodes: ${data.num_nodes}
Total Edges: ${data.num_edges}
Is DAG: ${data.is_dag}
            `);

        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong!");
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
};