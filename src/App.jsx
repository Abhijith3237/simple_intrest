import './App.css'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useState } from 'react';
function App() {
  const [amount,setAmount]=useState("")
  const [rate, setRate]=useState("")
  const [year,setYear]=useState("")
 const [Intrest,setIntrest]=useState("0")

 const [isInvalidamount,setInvalidamount]=useState(false)
  const [isInvalidrate,setInvalidrate]=useState(false)
   const [isInvalidyear,setInvalidyear]=useState(false)
   console.log(amount,rate,year);
   
   const validRegExp=/^[0-9]*\.?[0-9]+$/

   const validateInput=(e)=>{
   const value=e.target.value
   const name=e.target.name
   if(name=='Pamount'){
    setAmount(value)
   }else if(name=='intrestR'){
    setRate(value)
   }else{
    setYear(value)
   }
   if(validRegExp.test(value) || value==""){
    if(name=='Pamount'){
      setInvalidamount(false)
    }else if(name=='intrestR'){
      setInvalidrate(false)
    }
    else{
      setInvalidyear(false)
    }
   }
   else{
    if(name=='Pamount'){
      setInvalidamount(true)
    }else if(name=='intrestR'){
      setInvalidrate(true)
    }
    else{
      setInvalidyear(true)
    }
   }
   }
   const handleCalculate=()=>{
    if(amount && rate && year){
      setIntrest((parseFloat(amount)*parseFloat(rate)*parseFloat(year))/100)
    }
    else{
      alert("please fill the form completely")
    }
   }
   const handleReset=()=>{
    setAmount("")
    setRate("")
    setYear("")
    setIntrest(0)
    setInvalidamount(false)
    setInvalidrate(false)
    setInvalidyear(false)
   }
  return (
    <>
      <div className='bg-dark d-flex align-items-center justify-content-center 'style={{minHeight:'100vh'}}>

        <div className='bg-light rounded p-5 w-50'>
          <h3 style={{fontFamily:''}}>Simple Intrest Calculator</h3>
          <p>Calculator simple intrest Easily</p>
          <div className='p-5 bg-warning text-center rounded d-flex align-items-center justify-content-cener flex-column'>
          <h1 className='text-light'>₹{Intrest}</h1>
          <h2 className='text-light'>Total Simple Intrest</h2>
          </div>
          <form action="">
            <TextField value={amount} name='Pamount' onChange={(e)=>validateInput(e)} className='w-100 mb-2 mt-4' id="outlined-basic" label="Amount" variant="outlined" />
          {isInvalidamount &&
              <p className='text-danger'>Invalid Amount</p>
          }
            <TextField value={rate} name='intrestR' onChange={(e)=>validateInput(e)} className='w-100 mb-2 mt-4' id="outlined-basic" label="Intrest Rate" variant="outlined" />
             {isInvalidrate &&
              <p className='text-danger'>Invalid Rate</p>
          }
            <TextField value={year} name='period' onChange={(e)=>validateInput(e)} className='w-100 mb-2 mt-4' id="outlined-basic" label="Year" variant="outlined" />
             {isInvalidyear &&
              <p className='text-danger'>Invalid Year</p>
          }
            <Stack direction="row" spacing={2}>
  <Button onClick={handleCalculate} className='bg-dark w-50 p-3' variant="contained">Calculate</Button>
<Button onClick={handleReset} className='w-50 p-3' variant="outlined">Reset</Button>
</Stack>
          </form>
        </div>
  
      </div>
    </>
  )
}

export default App
