import React, { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import { MoveLeft, MoveRight } from "lucide-react";

const moveBtnStyle = "bg-green-500 px-1 rounded cursor-pointer";

type TaskStatus = "TODO" | "INPROGRESS" | "COMPLETED";
type Task = {
  status: TaskStatus;
  name: string;
  id: number;
};

const COLOUMNS: TaskStatus[] = ["TODO", "INPROGRESS", "COMPLETED"];

export default function KanbanBoard() {
  const [taskInput, setTaskInput] = useState<string>("");
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [editIndex, setEditindex] = useState<number | null>(null);

  const handleAddTask = () => {
    if (taskInput.trim() === "" || taskInput.length === 0) {
      return;
    }
    setTaskList([
      ...taskList,
      { status: COLOUMNS[0], name: taskInput, id: Date.now() },
    ]);
    setTaskInput("");
  };

  const handleEdit = (id: number) => {
    setEditindex((prevInd) => (prevInd === id ? null : id));
  };

  const handleDelete = (id: number) => {
    setTaskList((prevTask) => prevTask.filter((task) => task.id !== id));
  };

  const handleMove = (id: number, direction: number) => {
    setTaskList((prevTask) =>
      prevTask.map((task) => {
        const currentIndex = COLOUMNS.indexOf(task.status);
        const nextIndex = currentIndex + direction;
        return task.id === id ? { ...task, status: COLOUMNS[nextIndex] } : task;
      }),
    );
  };

  const handleChangeOnEdit = (value: string, id: number) => {
    setTaskList((prevTask) =>
      prevTask.map((task) =>
        task.id === id ? { ...task, name: value } : task,
      ),
    );
  };
  return (
    <div>
      <Heading title="Kanban Board" />
      <div className="flex flex-col items-center gap-y-2">
        <div className="flex flex-row justify-center gap-x-2">
          <input
            type="text"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTaskInput(e.target.value)
            }
            value={taskInput}
            placeholder="Enter task"
            className="w-52 px-2 border border-gray-200 rounded"
          />
          <Button
            title="Add task"
            onClick={handleAddTask}
            className="px-2 rounded"
          />
        </div>
        {
          <div className="flex flex-row flex-wrap w-3xl gap-2 mt-5">
            {taskList.length === 0 ? (
              <>
                {COLOUMNS.map((status, ind) => (
                  <div
                    className="w-52 h-24 p-2 border bg-gray-300 rounded"
                    key={ind}
                  >
                    <h3>{status}</h3>
                  </div>
                ))}
              </>
            ) : (
              <>
                {taskList.map((task) => (
                  <React.Fragment key={task.id}>
                    {COLOUMNS.map((status, ind) => (
                      <div // TODO: seperate component
                        className="w-56 min-h-24 p-2 border bg-gray-300 rounded"
                        key={ind}
                      >
                        <h3>{status}</h3>
                        {status === task.status && (
                          <>
                            {editIndex !== task.id ? (
                              <p className="mt-2">{task.name}</p>
                            ) : (
                              <input
                                className="border-gray-700 border my-2 px-1"
                                type="text"
                                value={task.name}
                                onChange={(
                                  e: React.ChangeEvent<HTMLInputElement>,
                                ) =>
                                  handleChangeOnEdit(e.target.value, task.id)
                                }
                              />
                            )}
                            <div className="flex flex-row gap-x-2 mt-2">
                              {ind > 0 && (
                                <button
                                  className={moveBtnStyle}
                                  onClick={() => handleMove(task.id, -1)}
                                >
                                  <MoveLeft color="white" />
                                </button>
                              )}

                              <Button
                                className="text-sm rounded-md bg-amber-500"
                                title="Edit"
                                onClick={() => handleEdit(task.id)}
                              />
                              <Button
                                className="text-sm rounded-md bg-red-500"
                                title="Delete"
                                onClick={() => handleDelete(task.id)}
                              />
                              {COLOUMNS.length - 1 !== ind && (
                                <button
                                  className={moveBtnStyle}
                                  onClick={() => handleMove(task.id, 1)}
                                >
                                  <MoveRight color="white" />
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </>
            )}
          </div>
        }
      </div>
    </div>
  );
}
