import { useState } from "react";
import Heading from "./shared/Heading";
import json from "../utils/data.json";
import {
  ChevronDown,
  ChevronUp,
  FolderMinus,
  FolderPen,
  FolderPlusIcon,
} from "lucide-react";

interface FileExplorerNode {
  id?: number;
  name: string;
  isFolder: boolean;
  children?: FileExplorerNode[];
}

interface ListProps {
  data: FileExplorerNode[];
  addNewNode: (parentId: number) => void;
  deleteNode: (nodeId: number) => void;
  renameNode: (parentId: number) => void;
}
const List = ({ data, addNewNode, deleteNode, renameNode }: ListProps) => {
  const [isExpand, setIsExpand] = useState<Record<string, boolean>>({});
  return (
    <>
      {data.map((item) => (
        <div key={item.id} className="flex flex-col ml-3">
          <div className="flex flex-row  gap-x-1">
            {item.isFolder && item.children && item.children.length > 0 && (
              <button
                onClick={() =>
                  setIsExpand((prev) => ({
                    ...prev,
                    [item.name]: !prev[item.name],
                  }))
                }
              >
                {isExpand[item.name] ? <ChevronUp /> : <ChevronDown />}
              </button>
            )}
            <p>{item.name}</p>
            {item.isFolder && (
              <FolderPlusIcon
                size={18}
                onClick={() => item.id !== undefined && addNewNode(item.id)}
              />
            )}
            {item.isFolder && (
              <FolderMinus
                size={18}
                onClick={() => item.id !== undefined && deleteNode(item.id)}
              />
            )}
            {item.isFolder && (
              <FolderPen
                size={18}
                onClick={() => item.id !== undefined && renameNode(item.id)}
              />
            )}
          </div>

          {isExpand[item.name] && item.children && (
            <List
              data={item.children}
              addNewNode={addNewNode}
              deleteNode={deleteNode}
              renameNode={renameNode}
            />
          )}
        </div>
      ))}
    </>
  );
};

export default function FileExporer() {
  const [data, setData] = useState<FileExplorerNode[]>(json);

  const handleAddNode = (parentId: number) => {
    const name = prompt("Enter a name");
    if (!name || name.trim().length === 0) {
      return;
    }
    const updateNode = (data: FileExplorerNode[]): FileExplorerNode[] => {
      return data.map((node) => {
        if (node.id === parentId) {
          return {
            ...node,
            children: [
              ...(node.children ?? []),
              { id: parentId + 0.1, name, isFolder: true, children: [] },
            ],
          };
        }
        if (node?.children) {
          return { ...node, children: updateNode(node.children) };
        }
        return node;
      });
    };
    setData((prev) => updateNode(prev));
  };

  const handleDeleteNode = (parentId: number) => {
    const updateNode = (data: FileExplorerNode[]): FileExplorerNode[] => {
      return data
        .filter((node) => node.id !== parentId)
        .map((node) => {
          if (node.children) {
            return { ...node, children: updateNode(node.children) };
          }
          return node;
        });
    };
    setData((prev) => updateNode(prev));
  };

  const handleRename = (parentId: number) => {
    const name = prompt("Enter a name");
    if (!name || name.trim().length === 0) {
      return;
    }
    const updateNode = (data: FileExplorerNode[]): FileExplorerNode[] => {
      return data.map((node) => {
        if (node.id === parentId) {
          return { ...node, name };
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
      <List
        data={data}
        addNewNode={handleAddNode}
        deleteNode={handleDeleteNode}
        renameNode={handleRename}
      />
    </div>
  );
}
