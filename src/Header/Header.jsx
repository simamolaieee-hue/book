import { NavLink } from "react-router-dom"
import {Handbag, Search} from "lucide-react"
function Header(){
    return(
        <>
        <div className="w-full h-17 bg-[#F7F2E9]">
            <div className=" w-[90%] h-full  max-w-6xl mx-auto flex justify-between items-center">

            <div className="flex items-center">
                <h1 className="text-3xl font-['Bodoni_Moda'] tracking-widest">NOIR BOOKS</h1>
            </div>

             <div className="flex items-center gap-8">
                <NavLink to="/"
                    className={({isActive})=>
                    isActive ? "underline":
                    "no-underline"
                    }
                >
                <h1>Home</h1>
                </NavLink>

                <NavLink to="/books"
                    className={({isActive})=>
                    isActive ? "underline":
                    "no-underline"
                    }
                >
                <h1>Books</h1>
                </NavLink>

                <NavLink to="/aboutus"
                    className={({isActive})=>
                    isActive ? "underline":
                    "no-underline"
                    }
                >
                <h1>About Us</h1>
                </NavLink>

                <NavLink to="/contact"
                    className={({isActive})=>
                    isActive ? "underline":
                    "no-underline"
                    }
                >
                <h1>Contact</h1>
                </NavLink>
            </div>

            <div className="flex items-center gap-8">
                <Search size={17}></Search>
                <Handbag size={17}></Handbag>
            </div>
        </div>
        </div>
        </>
    )
}
export default Header