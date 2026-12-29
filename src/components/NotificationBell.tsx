import { Bell } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";
import { notifications } from "@/utils/const";

interface NotificationData {
  id: number;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export default function NotificationBell() {
  const [data, setData] = useState<NotificationData[]>(notifications);
  const [isShow, setIsShow] = useState<boolean>(false);

  const noOfNotifications: number = data.reduce(
    (total, currItem) => total + (currItem.isRead ? 0 : 1),
    0,
  );

  const handleReadNotification = (id: number) => {
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );
  };

  const handleAllRead = () => {
    setData((prev) =>
      prev.map((item) =>
        item.isRead === false ? { ...item, isRead: true } : item,
      ),
    );
  };

  return (
    <div className="flex flex-col items-center">
      <Heading title="Notification Bell" />
      <p>Click the bell to see your notifications</p>
      <div className="bg-blue-500 w-11 h-11 rounded-3xl flex flex-row justify-center items-center mt-5 cursor-pointer">
        <button
          className="cursor-pointer"
          onClick={() => setIsShow((prev) => !prev)}
        >
          <Bell color="white" size={28} />
        </button>
      </div>
      <p className="bg-red-500 rounded-4xl text-white w-6 h-6 relative bottom-12 left-5 text-center ">
        {noOfNotifications}
      </p>
      {isShow && (
        <div className="flex flex-col items-center w-80 border rounded-md h-96 overflow-scroll shadow-2xl">
          <div className="flex flex-row justify-between items-center w-full p-3">
            <h2 className="font-bold text-xl text-gray-700">Notifications</h2>
            <button
              className="bg-blue-600 text-white py-1 px-2 rounded-md"
              onClick={handleAllRead}
            >
              Mark all as read
            </button>
          </div>
          <div>
            {data.map((item: NotificationData) => (
              <div
                key={item.id}
                className={`flex flex-col p-2 items-center border-l-3 border border-gray-200 ${!item.isRead && "border-l-blue-600 bg-blue-100"} `}
                onClick={() => handleReadNotification(item.id)}
              >
                <h2
                  className={`font-bold text-base text-gray-400 ${item.isRead && "text-black"}`}
                >
                  {item.title}
                </h2>
                <p className="text-sm text-gray-600">{item.message}</p>
                <p className="text-sm text-gray-600">{item.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-col items-center">
        <p>Total notifications:{data.length}</p>
        <p>Unread notifications:{noOfNotifications}</p>
      </div>
    </div>
  );
}
