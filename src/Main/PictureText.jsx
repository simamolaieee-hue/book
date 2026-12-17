import { ArrowRight } from "lucide-react"

function PictureText() {
    return (
        <>
            <div className="flex w-full ">

                <div className="w-[45%] bg-black flex flex-col items-center justify-center">
                   <div className="flex flex-col gap-y-2.5">
                     <h6 className="text-[#B69A7B] text-[11px] font-medium [word-spacing:5px] [letter-spacing:2px]">THE INDEPENDENT BOOKSHOP</h6>
                        <h1 className="text-6xl font-['Bodoni_Moda'] text-white">Every Book</h1>
                        <h1 className="text-6xl font-['Bodoni_Moda'] italic text-white">Has a Story</h1>
                        <h1 className="text-[#E9DDC9] text-[14px]">A thoughtfully curated bookshop for curious minds and</h1>
                        <h1 className="text-[#E9DDC9] text-[14px]">unhurried readers.</h1>
                        <button className="w-33 h-12 bg-[#E9DDC9] flex items-center justify-center gap-4">
                            <span className="text-[12px] font-medium">Browse Books</span>
                            <ArrowRight size={17}></ArrowRight></button>
                   </div>
                </div>

                <div className="w-[55%]">
                    <img src="Open book.png" alt="Open book"
                        className="w"
                    />
                </div>
            </div>
        </>
    )
}
export default PictureText