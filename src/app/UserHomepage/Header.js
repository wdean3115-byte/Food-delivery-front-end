"use client"
import Logo from "../../../components/Logo"
import { useRouter } from "next/navigation";
import Chevron from "../../../components/Chevronicon";
import Mappin from "../../../components/Mappin";
import Shoppingcard from "../../../components/Shoppingcard";
import Usericon from "./Usericon";
export const Header = () => {

const router=useRouter();
const handdleHomePage=()=>{
  router.push("/");}
  return ( 
    <div className="h-[172px] flex items-center justify-between py-4 px-8 bg-black">
      <div className="cursor-pointer" onClick={handdleHomePage}>
        <Logo />
      </div>
      <div className="flex flex-row-col gap-10 items-center pr-9 ">
                <a className="flex-none flex items-center space-x-1 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-sm font-medium"
                >
                    <span className="text-red-600">
                        <Mappin />
                    </span>
                    <span className="text-red-700 hidden sm:inline">Delivery address:</span> 
                    <span className="text-gray-700 font-normal">Add Location</span>
                    <span className="text-gray-400">
                        <Chevron /> 
                    </span>
                </a>
                
      <div className="flex items-center gap-1 h-8 w-8 gap-4 ">
        <div className="cursor-pointer rounded-full bg-gray-100 flex items-center justify-center p-2 w-8 h-8">
          <Shoppingcard />  
        </div>
        <div className="cursor-pointer  bg-red-900 text-white rounded-full flex items-center p-2 justify-center w-8 h-8">  
          <Usericon />
        </div>
      </div>  
     </div>     

    </div>


);
};
