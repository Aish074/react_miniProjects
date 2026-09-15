import React, { useId } from 'react'


function InputBox({ 
  //props
  label,  //shows "from" or "to"
  amount, //current no. value in input
  onAmountChange, //function when user types a no.
  onCurrencyChange, //function called when user selects a currency
  currencyOptions = [], //dropdow n list
  selectCurrency = "usd", //currently selected currency
  amountDisable = false, //disable input
  currencyDisable = false, //disable dropdown when neede

  className = "",
}) {
  const amountInputId = useId()

return (
   <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
            <div className="w-1/2">
                <label
                    htmlFor={amountInputId}
                    className="text-black/40 mb-2 inline-block"
                >
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    /* If onAmountChange is undefined or null → stops here, function never called → no crash
                       If onAmountChange exists → calls the function
                       */
                    onChange={(e) =>
                        onAmountChange && onAmountChange(Number(e.target.value))
                    }
                />
            </div>
     <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    disabled={currencyDisable}
                    onChange={(e) =>
                        onCurrencyChange && onCurrencyChange(e.target.value) //No Number() here because currency is a string — "usd", "inr" etc.
                    }
                >   
                    {/*Why key={currency}?
                    React needs a unique key on every element inside a list */}


                    {currencyOptions.map((currency) => (
                        <option key={currency} value={currency}>
                            {currency}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
  }

  export default InputBox 
