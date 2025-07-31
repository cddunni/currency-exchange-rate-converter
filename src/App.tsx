import { useEffect, useState } from "react";
import "./App.css";
import { exchangeRateApi, currencyTypes } from "./constants";


type ExchangeRateType = {
  USD: number,
  GBP: number,
  JPY: number
}
function App() {
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(1);
  const [currency, setCurrency] = useState("USD");
  const handleChange = (e: any) => {
    setAmount(e.target.value);
  };
  const [exchangeRates, setExchangeRates] = useState(null);
  console.log(exchangeRates);
  const [allExchangeRates, setAllExchangRates] = useState<ExchangeRateType[]>([]);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${exchangeRateApi}`);
      const data = await response.json();
      console.log(response);

      if (response.ok) {
        setExchangeRates(data.exchangeRates);
        setAllExchangRates((prev) => ([...prev, data.exchangeRates]))
      } else {
        setExchangeRates(null);
        throw new Error("Failed to fetch exchange rates");
      }
      setLoading(false);
    } catch (error) {
      setExchangeRates(null);
      console.log(error);
      setLoading(false);
    }
  };

console.log(allExchangeRates)

  useEffect(() => {
    const handler = setInterval(() => {
      fetchRates();
    }, 10000);

    return () => clearInterval(handler);
  }, []);

  const newCurrencyAmount = exchangeRates ? exchangeRates?.[currency] * amount : 0

  const exchangeRateDifference = () => {
    const lastExchangeRate = allExchangeRates[allExchangeRates.length - 2]
    console.log(lastExchangeRate)
  }

  console.log(exchangeRateDifference())

  return (
    <div>
      <div className="flex space-x-2">
        <input
          id="currency"
          name="currency"
          placeholder="Enter amount"
          value={amount}
          className="p-4 border border-gray-400 outline-0 rounded-md"
          type="number"
          onChange={handleChange}
        />
        <select
          value={currency}
          className="border border-gray-400 outline-0 rounded-md min-w-40 p-4"
          onChange={(e) => setCurrency(e.target.value)}
        >
          {currencyTypes.map((rate: string) => (
            <option key={rate} value={rate}>
              {rate}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 flex space-x-4 items-cente justify-center">
        <p>{loading ? "Loading..." : `${newCurrencyAmount}`}</p>
        <p className="font-semibold">NGN</p>
        <div>
          {}
        </div>
      </div>
    </div>
  );
}

export default App;
