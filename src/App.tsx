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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(e.target.value));
  };
  const [exchangeRates, setExchangeRates] = useState(null);

  const [allExchangeRates, setAllExchangRates] = useState<ExchangeRateType[]>([]);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${exchangeRateApi}`);
      const data = await response.json();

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

  useEffect(() => {
    const handler = setInterval(() => {
      fetchRates();
    }, 10000);

    return () => clearInterval(handler);
  }, []);

  const newCurrencyAmount = exchangeRates ? exchangeRates?.[currency] * amount : 0

  const exchangeRateDifference = () => {
    if (allExchangeRates.length < 2) return null;

    const lastExchangeRate = allExchangeRates[allExchangeRates.length - 2]
  }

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
