import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

export const LLMNode = ({ id }) => {

  return (
    <BaseNode title="LLM Node">

      {/* Target Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{ top: "30%" }}
      />

      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{ top: "65%" }}
      />

      <div>
        <span>This is a LLM.</span>
      </div>

      {/* Source Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />

    </BaseNode>
  );
};