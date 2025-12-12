"use client"
import { useRouter } from "next/navigation"

export const ProductCard = () => {

const router=useRouter();

return(
    <div className="w-[397px] h-[342px] bg-white rounded-lg shadow-md p-4 ">
 
<div className="bg-[url(/Image.png)]  w-[365px] h-[210px] pt-[138px] pl-[285px]" >
   <button  
    className="  cursor-pointer flex items-center w-16 h-16 bg-white rounded-full shadow-xl flex items-center justify-center text-4xl text-red-500 hover:scale-110 active:scale-95 transition-all duration-300 font-light">
    +
    </button>
</div>  
<div className=" flex grid-flow-col justify-between pt-[15px]" >
<h1 className=" font-bold text-red-500 text-2xl">Finger food</h1>
<span className=" font-bold text-gray-900 text-xl">$12.99</span>
</div>
<div >
<p className=" text-gray-900 ">Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.</p>
</div>
    </div>
)
}