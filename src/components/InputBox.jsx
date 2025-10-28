import React,{useId} from 'react'

function InputBox({
  label,  //we gave value to it in the app
  amount, //we gave value to it in the app
  onamountchange, //we gave value to it in the app
  oncurrencychange, //we gave value to it in the app
  currencyoption=[],  //we gave value to it in the app
  selectedcurrency="usd", //we gave value to it in the app
  amountDisabled=false,
  currencyDisabled=false,
  classNAme="",
}) {


  const id=useId();//generate unique id
  return (
    <div className={`${classNAme} bg-white p-3 rounded-lg text-sm flex`}>
      <div className='w-1-2'>
        <label htmlFor={id} className='text-black/40 mb-2 inline-block'>{label}</label>
        <input id={id} type="number" className='outline-none w-full bg-transparent py-1.5'placeholder='Amount' disabled={amountDisabled} value={amount}
        onChange={(e)=>onamountchange && onamountchange(Number(e.target.value))}
        />
      </div>
      <div className='w-1-2 flex flex-wrap justify-end text-right'>
      <p className="text-black/40 mb-2 w-full">currency type</p>
      <select className='rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none' value={selectedcurrency} 
      onChange={(e)=>{oncurrencychange && oncurrencychange(e.target.value)}} disabled={currencyDisabled}>
        {currencyoption.map((currency)=>(
          <option key={currency} value={currency} >{currency}</option> 
        ))}
      </select>
      </div>
    </div>
  )
}

export default InputBox