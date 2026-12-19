import { useState } from "react";
import Heading from "./shared/Heading";
import json from "../utils/data.json";
import {
  ChevronDown,
  ChevronUp,
  FolderMinus,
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
  addNewNode: (parentId: number, name: string) => void;
  deleteNode: (nodeId: number) => void;
}

const List = ({ data, addNewNode, deleteNode }: ListProps) => {
  const [isOpen, setIsOpen] = useState<Record<string, boolean>>({});
  const folderName = () => {
    const name = prompt("Enter a Name");
    return name !== null && name.trim().length > 0 ? name : "NO_Name";
  };
  return (
    <div className="pl-6 flex flex-col cursor-pointer">
      {data.map((item) => (
        <div key={item.id ?? item.name}>
          <div className="flex">
            {item.isFolder && (
              <button
                onClick={() =>
                  setIsOpen((prev) => ({
                    ...prev,
                    [item.name]: !prev[item.name],
                  }))
                }
              >
                {isOpen[item.name] ? <ChevronDown /> : <ChevronUp />}
              </button>
            )}
            <div className="flex gap-x-2">
              <p>{item.name}</p>
              {item.isFolder && (
                <button
                  onClick={() =>
                    item.id !== undefined && addNewNode(item.id, folderName())
                  }
                >
                  <FolderPlusIcon size={18} />
                </button>
              )}
              <button
                onClick={() => item.id !== undefined && deleteNode(item.id)}
              >
                <FolderMinus size={18} />
              </button>
            </div>
          </div>

          {isOpen[item.name] && item.children && (
            <List
              data={item.children}
              addNewNode={addNewNode}
              deleteNode={deleteNode}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default function FileExporer() {
  const [data, setData] = useState<FileExplorerNode[]>(json);
  const addNewNode = (parentId: number, name: string) => {
    const updateNode = (data: FileExplorerNode[]): FileExplorerNode[] => {
      return data.map((node) => {
        if (node.id === parentId) {
          return {
            ...node,
            children: [
              ...(node.children ?? []),
              { id: parentId + 0.1, isFolder: true, name: name, children: [] },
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
  const deleteNode = (parentId: number) => {
    const updateNode = (node: FileExplorerNode[]): FileExplorerNode[] => {
      return node
        .filter((item) => item.id !== parentId)
        .map((item) => {
          if (item.children) {
            return { ...item, children: updateNode(item.children) };
          }
          return item;
        });
    };
    setData((prev) => updateNode(prev));
  };
  return (
    <div>
      <Heading title="File Explorer" />
      <List data={data} addNewNode={addNewNode} deleteNode={deleteNode} />
    </div>
  );
}
