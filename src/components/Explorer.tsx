import { File, FilePlus, Folder, FolderPlus } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";

interface Explorer {
  name: string;
  id: number;
  isFolder: boolean;
  children?: Explorer[];
}
interface NodeListProps {
  data: Explorer[];
  addNewNode: (id: number) => void;
}

const NodeList = ({ data, addNewNode }: NodeListProps) => {
  return (
    <div className="ml-3">
      {data.map((node: Explorer) => (
        <div key={node.id}>
          <div className="flex flex-row gap-x-1.5">
            {node.isFolder ? <Folder size={18} /> : <File size={18} />}
            <p>{node.name}</p>
            {node.isFolder && (
              <button onClick={() => addNewNode(node.id)}>
                <FolderPlus size={18} />
              </button>
            )}
          </div>
          {node.children && (
            <NodeList data={node.children} addNewNode={addNewNode} />
          )}
        </div>
      ))}
    </div>
  );
};

export default function Explorer() {
  const [data, setData] = useState<Explorer[]>([]);

  const handleAddNode = (val: boolean) => {
    const name = prompt("Enter a Name");
    if (!name || name.trim().length === 0) {
      return;
    }
    setData((prev) => [
      ...prev,
      { id: Date.now(), isFolder: val, name, ...(val && { children: [] }) },
    ]);
  };

  const handleAddNewNode = (parentId: number) => {
    const name = prompt("Enter a Name");
    if (!name || name.trim().length === 0) {
      return;
    }

    const updateNode = (data: Explorer[]): Explorer[] => {
      return data.map((node) => {
        if (node.id === parentId) {
          return {
            ...node,
            children: [
              ...(node.children ?? []),
              { id: Date.now(), name, isFolder: true, children: [] },
            ],
          };
        }
        if (node.children) {
          return { ...node, children: updateNode(node.children) };
        }
        return node;
      });
    };
    setData((prev) => updateNode(prev));
  };

  return (
    <div>
      <Heading title="File Explorer" />
      <div className="border-2 border-dotted border-gray-800 p-3 w-52 min-h-72">
        <div className="flex flex-row-reverse gap-x-1 mb-5">
          <button onClick={() => handleAddNode(true)}>
            <FolderPlus size={32} color="gray" />
          </button>
          <button onClick={() => handleAddNode(false)}>
            <FilePlus size={32} color="gray" />
          </button>
        </div>
        <NodeList data={data} addNewNode={handleAddNewNode} />
      </div>
    </div>
  );
}
