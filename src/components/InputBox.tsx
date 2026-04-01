import { useId } from 'react';

interface Props {
  label: string;
  amount: string; // allow string for empty
  onCurrencyChange: (currency: string) => void;
  onAmountChange: (value: string) => void;
  currencyOption: string[];
  selectCurrency: string;
  disabled?: boolean;
}

function InputBox({
  label,
  amount,
  onCurrencyChange,
  onAmountChange,
  currencyOption,
  selectCurrency,
  disabled = false,
}: Props) {
  const amountId = useId();
  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex `}>
      <div className='w-1/2'>
        <label htmlFor={amountId} className='text-black-500 mb-2 inline-block'>
          {label}
        </label>
        <input
          id={amountId}
          className='outline-none text-black-900 w-full bg-gray-100 py-1.5'
          type='number'
          value={amount}
          onChange={(event) => {
            onAmountChange(event.target.value);
          }}
          disabled={disabled}
        />
      </div>
      <div className='w-1/2 flex flex-wrap justify-end text-right'>
        <p className='text-black/40 mb-2 w-full'>Currency Type</p>
        <select
          value={selectCurrency}
          onChange={(event) => onCurrencyChange(event.target.value)}
          className='rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none'
          disabled={disabled}
        >
          {currencyOption.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
