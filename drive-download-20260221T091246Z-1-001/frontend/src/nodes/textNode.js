import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

export const TextNode = ({ id, data }) => {

  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // 🔥 Auto Resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

  // 🔥 Variable Detection
  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;
    const matches = [...currText.matchAll(regex)];

    const extractedVars = matches.map(match => match[1]);

    // Remove duplicates
    const uniqueVars = [...new Set(extractedVars)];

    setVariables(uniqueVars);

  }, [currText]);

  return (
    <BaseNode title="Text Node">

      {/* Dynamic Target Handles */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${(index + 1) * 25}%` }}
        />
      ))}

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <label>Text:</label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            resize: "none",
            minHeight: "40px",
            width: "100%"
          }}
        />
      </div>

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />

    </BaseNode>
  );
};