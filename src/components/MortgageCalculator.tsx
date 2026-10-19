import { useState } from "react";
import Heading from "./shared/Heading";
import LabelInput from "./shared/LabelInput";
import Button from "./shared/Button";

export default function MortgageCalculator() {
  const [amount, setAmount] = useState<number>(0);
  const [annualInterest, setAnnualInterest] = useState<number>(0);
  const [term, setTerm] = useState<number>(0);
  const [paymentValue, setPaymentValue] = useState<number | null | string>(
    null,
  );

  const handleCalculation = () => {
    if (amount < 0 || annualInterest <= 0 || term <= 0) {
      setPaymentValue("Invalid Input");
      return;
    }
    const interest = annualInterest / 12 / 100;
    const n = term * 12;
    if (annualInterest === 0) {
      return amount / n;
    }
    const power = (1 + interest) ** n;
    const calculatedValue = (amount * interest * power) / (power - 1);
    setPaymentValue(calculatedValue);
  };

  return (
    <div>
      <Heading title="Mortgage Calculator" />
      <div className="flex flex-col items-center justify-center gap-3">
        <LabelInput
          title="Loan Amount (INR):"
          id="loanAmount"
          type="number"
          value={amount}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setAmount(Number(e.target.value))
          }
        />
        <LabelInput
          title="Annual Interest Rate (%):"
          id="interest"
          type="number"
          value={annualInterest}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setAnnualInterest(Number(e.target.value))
          }
        />
        <LabelInput
          title="Loan Term (Years):"
          id="term"
          type="number"
          value={term}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTerm(Number(e.target.value))
          }
        />
        <Button title="Calculate" type="button" onClick={handleCalculation} />
        {paymentValue !== null && (
          <p>
            Monthly Payment:{" "}
            <span
              className={`${typeof paymentValue === "string" ? "text-red-500" : "text-black"}`}
            >
              {paymentValue}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
