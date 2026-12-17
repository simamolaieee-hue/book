import { ArrowRight } from "lucide-react"
function About(){
    return(
        <>
        <div className="flex w-full ">

                <div className="w-[45%] bg-black flex flex-col items-center justify-center">
                   <div className="flex flex-col gap-y-2.5">
                     <h6 className="text-[#B69A7B] text-[12px] font-medium">ABOUT NOIR BOOKS</h6>
                        <h1 className="text-6xl font-['Bodoni_Moda'] text-white">A bookshop for</h1>
                        <h1 className="text-6xl font-['Bodoni_Moda'] italic text-white">the curious.</h1>
                        <h1 className="text-[#E9DDC9] text-[14px]">We’re an independent bookshop with a soft spot for great </h1>
                        <h1 className="text-[#E9DDC9] text-[14px]">writing and the conversations it starts.</h1>
                   </div>
                </div>

                <div className="w-[55%]">
                    <img src="book.png" alt="Open book"
                        className="w"
                    />
                </div>
            </div>

            <div className="w-full h-50 py-10 flex justify-center items-center gap-x-">

                 <div className="mr-16">
                    <h6 className="text-[12px] font-medium">OUR STORY</h6>
                    <h1 className="text-5xl font-['Bodoni_Moda']">Room to discover</h1>
                </div>
               
                 <div className="mt-5 mr-15">
                    <h3 className="text-[12px] font-normal">NOIR BOOKS began with the pleasure of recommending a book to a friend. We wanted </h3>
                    <h3 className="text-[12px] font-normal">to bring that same care to an online shop: a small collection, chosen title by title, with</h3>
                    <h3 className="text-[12px] font-normal">room for unexpected discoveries.</h3>
                    <div className="mt-3">
                    <h1 className="text-[12px] font-normal">Our shelves bring together fiction, poetry, essays, and classics. We look for books</h1>
                    <h1 className="text-[12px] font-normal">you’ll want to pass on when you’re done, and a few you’ll want to keep.</h1>
                </div>
                </div>
               </div>
            
        </>
    )
}
export default About