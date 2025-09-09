import Link from "next/link"
export default function Navbar(){
    return (
        <nav className="bg-green-300 shadow-md p-4 flex  space-x-6 justify-between items-center">
        <h1 className="font-bold text-xl"> Next One </h1>


    <div className="space-x-6" > 
    <Link href="/"> Home</Link>
    <Link href="/CSR"> CSR</Link>
    <Link href="/SSG"> SSG</Link>
    <Link href="/SSR"> SSR</Link>
        </div>
        </nav>
    )
}