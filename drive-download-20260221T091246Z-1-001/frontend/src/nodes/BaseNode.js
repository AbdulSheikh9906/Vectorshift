import React from "react";
import { Handle, Position } from "reactflow";

const BaseNode = ({ title, children, sourceId, targetId }) => {
    return (
        <div style={{
            width: 220,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #444",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
        }}>
            <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
                {title}
            </div>

            {children}

            {targetId && (
                <Handle
                    type="target"
                    position={Position.Left}
                    id={targetId}
                />
            )}

            {sourceId && (
                <Handle
                    type="source"
                    position={Position.Right}
                    id={sourceId}
                />
            )}
        </div>
    );
};

export default BaseNode;