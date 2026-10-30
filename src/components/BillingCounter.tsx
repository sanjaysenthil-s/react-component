import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

type Customer = {
  id: number;
  customers: number[];
};

type CardProps = {
  customer: Customer;
};
const Card = ({ customer }: CardProps) => {
  return (
    <div className="w-36 min-h-56 border border-gray-300 bg-gray-200 rounded">
      <div className="flex flex-col items-center gap-y-2">
        {" "}
        <h2 className="mt-4">Counter:{customer.id + 1}</h2>
        {customer.customers.map((count, i) => (
          <p key={i} className="border border-gray-400 px-2 rounded shadow">
            {count}
          </p>
        ))}
      </div>
    </div>
  );
};

const getTotal = (value: number[]) =>
  value.reduce((total, curr) => total + curr, 0);

export default function BillingCounter() {
  const [counter, setCounter] = useState<string>("");
  const [card, setCard] = useState<Customer[]>([]);
  const [isCounterSet, setIsCounterSet] = useState<boolean>(true);
  const [customer, setCustomer] = useState<string>("");
  const [updatedId, setUpdatedId] = useState<number | null>(null);

  const handleSetCounter = () => {
    const count = Number(counter);
    if (counter.trim() === "" || !Number.isInteger(count) || count <= 0) {
      return;
    }
    const newCards = Array.from(
      { length: Number(counter) },
      (_, i): Customer => ({
        id: i,
        customers: [],
      }),
    );
    setCard(newCards);
    setIsCounterSet(false);
    setCounter("");
  };

  const handleAddCustomer = () => {
    const customerCount = Number(customer);
    if (customer.trim() === "" || !Number.isInteger(customerCount)) {
      return;
    }

    setCard((prevCard) => {
      let minInd = 0;
      let minTotal = getTotal(prevCard[0].customers);
      for (let i = 1; i < prevCard.length; i++) {
        const total = getTotal(prevCard[i].customers);
        if (total < minTotal) {
          minTotal = total;
          minInd = i;
        }
      }
      setUpdatedId(minInd);
      return prevCard.map((card, i) =>
        i === minInd
          ? { ...card, customers: [...card.customers, customerCount] }
          : card,
      );
    });
    setCustomer("");
  };
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Heading title="Billing Counter System" />
      <div className="flex flex-row justify-center gap-x-2">
        {isCounterSet ? (
          <>
            <input
              type="string"
              value={counter}
              placeholder="Number of counters"
              className="border border-gray-300 px-2 py-1 rounded "
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCounter(e.target.value)
              }
            />
            <Button
              title="Set Counters"
              onClick={handleSetCounter}
              className=" py-1 rounded"
            />
          </>
        ) : (
          <>
            <input
              type="string"
              value={customer}
              placeholder="enter quantity"
              className="border border-gray-300 px-2 py-1 rounded "
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCustomer(e.target.value)
              }
            />
            <Button
              title="Add Customer"
              onClick={handleAddCustomer}
              className=" py-1 rounded"
            />
          </>
        )}
      </div>
      {updatedId !== null && (
        <p className="text-green-600">
          Customer Assigned to. counter {updatedId + 1}{" "}
        </p>
      )}
      <div className="flex flex-row justify-center gap-x-2 mt-5">
        {card.map((item, i) => (
          <Card key={i} customer={item} />
        ))}
      </div>
    </div>
  );
}
