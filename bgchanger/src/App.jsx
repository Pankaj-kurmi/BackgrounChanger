import { useState } from 'react'


function App() {
  const [color, setColor] = useState('black')

  return (
    <>
      <div className='w-full h-screen duration-200'
      style={{background: color}}
      >
        <div className='fixed  flex flex-wrap justify-center 
        bottom-12 inset-x-0 x-2'> 
        <div className=' flex flex-wrap justify-center
         gap-3 shadow-xl bg-white px-3 py-1 rounded-xl'> 

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("red")}
         style={{backgroundColor: "red"}}>red
         </button>

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#DF00FF")}
         style={{backgroundColor: "#DF00FF"}}>Phlox
         </button>

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#0D9494")}
         style={{backgroundColor: "#0D9494"}}>Atrovirens
         </button>

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#FFDDAA")}
         style={{backgroundColor: "#FFDDAA"}}>Sarcoline
         </button>

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg '
         onClick={()=> setColor("orange")}
         style={{backgroundColor: "orange"}}>orange
         </button>

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#4D5D53")}
         style={{backgroundColor: "#4D5D53"}}>Feldgrau
         </button>

         <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#801818")}
         style={{backgroundColor: " #801818"}}>Falu
         </button>

          <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#4A9976")}
         style={{backgroundColor: "  #4A9976"}}>Smaragdine
         </button>

          <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#8FBABC")}
         style={{backgroundColor: " #8FBABC"}}>Watchet
         </button>

          <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#E48400")}
         style={{backgroundColor: " #E48400"}}>Fulvous
         </button>

          <button className='outline-none px-4 py-1 rounded-full
         text-white shadow-lg'
         onClick={()=> setColor("#738678")}
         style={{backgroundColor: "  #738678"}}>Xanadu
         </button>

        </div>

        </div>


      </div>
    </>
  )
}

export default App
