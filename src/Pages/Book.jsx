import { Link, NavLink, Outlet } from "react-router-dom"
import { Search } from "lucide-react"
import { ListBook } from "../ListBooks"
import { useState } from "react"

function Book() {
    const [search, setSearch] = useState("")
    const filteredBooks = ListBook.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
)
    return (
        <>
            <div className="w-full bg-[#F7F2E9] border-t-[1.5px] border-[#c7b7a3]">
                <div className="mt-10 ml-14 flex flex-col gap-2">
                    <h1 className="text-[10px] text-[#493326] font-medium [word-spacing:3px] [letter-spacing:2px]">THE COLLECTION</h1>
                    <h1 className="text-7xl font-['Bodoni_Moda']">Books</h1>
                    <h1 className="text-[16.4px] text-[#493326] font-normal">Browse fiction, poetry, essays, and classics selected by our booksellers.</h1>
                    <div className="flex gap-2 items-center">
                        <NavLink to="/book"
                            end
                            className={({ isActive }) =>
                                isActive ? "bg-black text-white" : "bg-[#F7F2E9] text-black border-[1.5px] border-[#c7b7a3]"}>
                            <div className="w-18 h-9 text-[12px] flex justify-center items-center font-medium">All books</div>
                        </NavLink>

                        <NavLink to="/book/fiction"
                            className={({ isActive }) =>
                                isActive ? "bg-black text-white" : "bg-[#F7F2E9] text-black border-[1.5px] border-[#c7b7a3]"}>
                            <div className="w-18 h-9 text-[12px] flex justify-center items-center font-medium">Fiction</div>
                        </NavLink>

                        <NavLink to="/book/poetry"
                            className={({ isActive }) =>
                                isActive ? "bg-black text-white" : "bg-[#F7F2E9] text-black border-[1.5px] border-[#c7b7a3]"}>
                            <div className="w-18 h-9 text-[12px] flex justify-center items-center font-medium">Poetry</div>
                        </NavLink>

                        <NavLink to="/book/essays"
                            className={({ isActive }) =>
                                isActive ? "bg-black text-white" : "bg-[#F7F2E9] text-black border-[1.5px] border-[#c7b7a3]"}>
                            <div className="w-18 h-9 text-[12px] flex justify-center items-center font-medium">Essays</div>
                        </NavLink>

                        <NavLink to="/book/classics"
                            className={({ isActive }) =>
                                isActive ? "bg-black text-white" : "bg-[#F7F2E9] text-black border-[1.5px] border-[#c7b7a3]"}>
                            <div className="w-18 h-9 text-[12px] flex justify-center items-center font-medium">Classics</div>
                        </NavLink>

                        <div className="flex relative items-center ">
                            <input value={search} onChange={(e) => setSearch(e.target.value)}
                                type="text" placeholder="Search by title or author"
                                className="w-70 h-11 ml-3 pl-9 border-[1.5px] border-[#c7b7a3] flex justify-between gap-2 placeholder:text-[13px] placeholder:font-medium " />
                            <Search size={17} className="absolute left-6"></Search>
                        </div>
                    </div>
                    <Outlet />
                </div>

                <div>
                    <div className="w-235 h-[1px] bg-[#c7b7a3] mt-10 ml-14"></div>
                    <h1 className="ml-10 pl-4 pt-6 font-medium">8 books</h1>
                    <div className="mt-8 flex flex-col gap-7 bg-[#F7F2E9]">
                        <div className="flex justify-center gap-2.5">
                            {filteredBooks.slice(0, 4).map((item) => (
                                <Link to={`/book/${item.id}`}key={item.id}>
                                <div className="w-57 h-58 ">
                                    <div className="w-full h-40 bg-[#E9DDC9] flex justify-center items-center">
                                        <img src={item.Image} alt="nnnnnn"
                                        className="w-25"
                                        />
                                    </div>
                                    <div className="font-['Bodoni_Moda']">{item.name}</div>
                                    <div className="text-[10px] text-[#493326] font-normal">{item.title}</div>
                                    <div className="text-[10px] font-medium">{item.price}</div>
                                </div>
                                </Link>
                            ))}
                        </div>

                        <div className="flex justify-center gap-2.5">
                            {filteredBooks.slice(4, 8).map((item) => (
                                <Link to={`/book/${item.id}`}key={item.id}>
                                <div className="w-57 h-58 ">
                                    <div className="w-full h-40 bg-[#E9DDC9] flex justify-center items-center">
                                        <img src={item.Image} alt="nnnnnn"
                                        className="w-25"
                                        />
                                    </div>
                                    <div className="font-['Bodoni_Moda']">{item.name}</div>
                                    <div className="text-[10px] text-[#493326] font-normal">{item.title}</div>
                                    <div className="text-[10px] font-medium">{item.price}</div>
                                </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
                 <div className="w-full h-10  bg-[#F7F2E9]"></div>
            </div>
        </>
    )
}
export default Book