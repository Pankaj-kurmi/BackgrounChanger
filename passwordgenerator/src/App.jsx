import { useState, useCallback } from "react"

function App() {
 const [length, setlength ] = useState(12)
 const [isnumber , numberlen] = useState(false)
 const [ischar , charlen] = useState(false)
 const [passw , setpass] = useState("")
 const password = useCallback(()=>{
  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(isnumber) str+="1234567890" 
  if(ischar) str+="!@#$%^&*()_/" 
  for(let i=0;i<array.length;i++){
    let char = Math.floor(Math.random() * str.length+1)
    pass= str.charAt(char)
    setpass(pass)
  }

 }, [length,isnumber,ischar,setpass])

  return (
    <>
      <h1 className="text-3xl text-center text-white">
        Password Generator
      </h1>
    </>
  )
}

export default App
