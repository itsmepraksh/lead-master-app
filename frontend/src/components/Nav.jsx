import { Link } from "react-router-dom"


const Nav = () => {
    
  return (
    <div className='flex justify-between items-center h-20 bg-zinc-800 px-4 '>
        <h1 className="text-2xl font-bold">LEAD MASTER</h1>
        <nav className="flex font-medium text-zinc-300 gap-2 text-sm">
            <Link className="hover:scale-[0.9] hover:text-white transition" to={"/"}>home</Link>
            <Link className="hover:scale-[0.9] hover:text-white transition" to={"/register"}>register</Link>
            <Link className="hover:scale-[0.9] hover:text-white transition" to={"/login"}>login</Link>
        </nav>
    </div>
  )
}

export default Nav