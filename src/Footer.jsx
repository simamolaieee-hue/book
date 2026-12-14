import { Link } from "react-router-dom"

function Footer(){
    return(
        <>
         <div className="w-full h-10  bg-[#F7F2E9]"></div>

        <div className="bg-black w-full h-30 text-[#E9DDC9]">
            <div className="flex justify-between items-center pt-5">
                <h1 className="font-['Bodoni_Moda'] text-2xl pl-10 ml-2">NOIR BOOKS</h1>
                <div className="flex pr-10 mr-2 gap-5 text-[12px]">
                    <Link to={"/"}>
                <h1>Home</h1>
                </Link>

                <Link to={"/books"}>
                <h1>Books</h1>
                </Link>

                <Link to={"/aboutus"}>
                <h1>About us</h1>
                </Link>

                <Link to={"/contact"}>
                <h1>Contact</h1>
                </Link>
                </div>
            </div>

           <div className="flex justify-center mt-3">
             <div className="w-235 h-[0.5px]  bg-[#967f64] "></div>
           </div>

           <div className="flex justify-between text-[9px]">
            <h1 className="pl-10 ml-2 mt-4">© NOIR BOOKS</h1>
            <h1 className="pr-10 mr-2 mt-4">An independent bookshop</h1>
           </div>
        </div>
        </>
    )
}
export default Footer