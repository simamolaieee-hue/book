import { Link } from "react-router-dom"
import { ListBook } from "./ListBook"
import { ArrowRight } from "lucide-react"
function ReaderFavorites(){
    return(
        <div className="bg-[#F7F2E9]">
        <div className="w-full pt-12 bg-[#F7F2E9]">
                 <h1 className="ml-19 text-[10px] text-[#493326] font-medium [word-spacing:2px] [letter-spacing:2px]">01 / READER FAVORITES</h1>
                 <div className="w-[90%] flex justify-between mx-auto items-end">
                    <h1 className="text-4xl font-['Bodoni_Moda'] mt-1 ml-5">Best Sellers</h1>
                    <h1 className="text-[12px] mr-5 underline">View all ↗</h1>
                 </div>
                 
                 <div className="w-full h-60 flex gap-4 justify-center mt-5">
                    {ListBook.slice(0,4).map((item)=>(
                       <div key={item.id}>
                         <div className="w-53 h-40 bg-[#E9DDC9] flex justify-center items-center">
                            <img src={item.Image} alt=""
                            className="w-25"
                            />
                        </div>
                       <div className=" flex-col">
                         <div className="font-['Bodoni_Moda']">{item.name}</div>
                         <div className="text-[10px] text-[#493326] font-normal">{item.title}</div>
                         <div className="text-[10px] font-medium">{item.price}</div>
                       </div>
                       </div>
                        
                    ))}
                 </div>
        </div>

        <div className="w-full h-65 bg-[#E9DDC9] flex ">

            <div className="w-[40%] h-65 flex flex-col justify-center items-center">
                 <div className="flex flex-col gap-1">
                <h1 className=" text-[10px] text-[#493326] font-medium [word-spacing:2px] [letter-spacing:2px] mb-2">02 / FROM THE BOOKSELLERS</h1>
                <h1 className=" font-['Bodoni_Moda'] text-5xl">Featured Books</h1>
                <h1 className="text-[14px] text-[#493326] font-normal">Two stories to make time for, chosen by the people </h1>
                <h1  className="text-[14px] text-[#493326] font-normal">who read every page.</h1>
                <Link to={"/book"}>
                <button className="w-45 h-10 bg-black flex justify-center items-center gap-2 text-white text-[12px]">
                    Explore the collection
                    <ArrowRight size={15} className="text-white"></ArrowRight>
                    </button>
                    </Link>
            </div>
            </div>

            <div className="w-[45%] flex  gap-4 items-center ">
                 {ListBook.slice(4,6).map((item)=>(
                       <div key={item.id}>
                         <div className="w-68 h-40 bg-[#F7F2E9] flex justify-center items-center">
                            <img src={item.Image} alt=""
                            className="w-25"
                            />
                        </div>
                       <div className=" flex-col">
                         <div className="font-['Bodoni_Moda']">{item.name}</div>
                         <div className="text-[10px] text-[#493326] font-normal">{item.title}</div>
                         <div className="text-[10px] font-medium">{item.price}</div>
                       </div>
                       </div>
                        
                    ))}
            </div>
        </div>

        <div className="bg-[#F7F2E9]">
            <div className="mt-10 ml-10">
                <h1 className=" text-[10px] text-[#493326] font-medium [word-spacing:2px] [letter-spacing:2px] mb-2">03 / EXPLORE THE SHELVES</h1>
                <h1 className=" font-['Bodoni_Moda'] text-4xl">Book Categories</h1>
            </div>
            <div className="flex justify-center gap-4 mt-4">

                <div className="w-56 h-20 border-[1.5px] border-[#cfc6b5] flex flex-col justify-around">
                    <h1 className="text-[10px] text-[#493326] font-medium ml-6">01</h1>
                    <div className="flex justify-around items-center gap-10 ">
                        <h1 className="text-2xl  font-['Bodoni_Moda']">Fiction</h1>
                    <h1>↗</h1>
                    </div>
                </div>
                 <div className="w-56 h-20 border-[1.5px] border-[#cfc6b5] flex flex-col justify-around">
                    <h1 className="text-[10px] text-[#493326] font-medium ml-6">02</h1>
                    <div className="flex justify-around items-center gap-10 ">
                        <h1 className="text-2xl  font-['Bodoni_Moda']">Poetry</h1>
                    <h1>↗</h1>
                    </div>
                </div>
                 <div className="w-56 h-20 border-[1.5px] border-[#cfc6b5] flex flex-col justify-around">
                    <h1 className="text-[10px] text-[#493326] font-medium ml-6">03</h1>
                    <div className="flex justify-around items-center gap-10 ">
                        <h1 className="text-2xl  font-['Bodoni_Moda']">Essays</h1>
                    <h1>↗</h1>
                    </div>
                </div>
                 <div className="w-56 h-20 border-[1.5px] border-[#cfc6b5] flex flex-col justify-around">
                    <h1 className="text-[10px] text-[#493326] font-medium ml-6">04</h1>
                    <div className="flex justify-around items-center gap-10 ">
                        <h1 className="text-2xl  font-['Bodoni_Moda']">Classics</h1>
                    <h1>↗</h1>
                    </div>
                </div>

            </div>
        </div>
        </div>
    )
}
export default ReaderFavorites