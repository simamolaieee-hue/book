import { Link, useParams } from "react-router-dom"
import { ListBook } from "../ListBooks"
import { ArrowRight} from "lucide-react"

function BookDetail(){
    const {id}=useParams()
    const book=ListBook.find(
        (item)=>item.id===Number(id)
    )
    return(
        <>
        <div className="w-full h-110 bg-[#E9DDC9]">
            <Link to={"/book"}>
            <div className="flex gap-2 ml-13 pt-5">
                <h1 className="text-[10px]">Books</h1>
                <h1 className="text-[10px]">/</h1>
               <div className="text-[10px]">{book.name}</div>
            </div>
            </Link>

            <div className="flex justify-center mt-3">
                <div className="w-95 h-90 bg-[#c7b7a3] mr-13 flex justify-center items-center">
                    <img src={book.Image} alt="" className="w-50 "/>
                </div>
                <div className="w-120 h-70 mt-7">
                    <div className="flex gap-1 text-[10px] text-[#493326] [letter-spacing:2px]">
                        <h1>FICTION</h1>
                        <h1>/</h1>
                        <h1>HARDCOVER</h1>
                    </div>
                    <div className="pt-3 flex flex-col gap-2">
                        <div className="text-6xl font-['Bodoni_Moda']">{book.name}</div>
                    <div className="font-['Bodoni_Moda'] italic flex gap-1 text-[#493326]"><h1>by</h1>{book.title}</div>
                    <div className="w-100 h-[1px] bg-[#B69A7B]"></div>
                    <div className="font-medium">{book.price}</div>
                    <div className="w-85 text-[12px] text-[#493326]">{book.discription}</div>
                    <div className="w-85 text-[12px] text-[#493326]">{book.discription2}</div>
                    <button className="w-30 h-9 bg-black text-white text-[10px] flex justify-center items-center gap-3">
                        Add to Cart 
                        <ArrowRight size={13}></ArrowRight>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div className="w-full h-100 bg-[#c7b7a3]">
            <div className="pl-15 flex flex-col gap-2 pt-10">
                <h1 className="text-[10px] text-[#493326] [letter-spacing:2px] font-medium">MORE FROM THE SHELVES</h1>
                <h1 className="text-5xl font-['Bodoni_Moda']">Related Books</h1>
            </div>

            <div>
               <div className="flex justify-center gap-4">
                 {ListBook.slice(4,6).map((item)=>(
                    <div key={item.id} className="w-54 h-58 pt-6">
                                    <div className="w-full h-40 bg-[#E9DDC9] flex justify-center items-center">
                                        <img src={item.Image} alt="nnnnnn"
                                        className="w-25"
                                        />
                                    </div>
                                    <div className="font-['Bodoni_Moda']">{item.name}</div>
                                    <div className="text-[10px] text-[#493326] font-normal">{item.title}</div>
                                    <div className="text-[10px] font-medium">{item.price}</div>
                                </div>
                ))}
                 {ListBook.slice(2,4).map((item)=>(
                    <div key={item.id} className="w-54 h-58 pt-6">
                                    <div className="w-full h-40 bg-[#E9DDC9] flex justify-center items-center">
                                        <img src={item.Image} alt="nnnnnn"
                                        className="w-25"
                                        />
                                    </div>
                                    <div className="font-['Bodoni_Moda']">{item.name}</div>
                                    <div className="text-[10px] text-[#493326] font-normal">{item.title}</div>
                                    <div className="text-[10px] font-medium">{item.price}</div>
                                </div>
                ))}
               </div>
            </div>
        </div>
        </>
    )
}
export default BookDetail