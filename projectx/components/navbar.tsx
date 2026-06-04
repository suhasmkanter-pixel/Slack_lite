import { redirect } from "next/navigation"


interface Navbarprops {
    handleSignin: Function
}
export default function Navbar() {

    return (
        <div>
            <div className="w-full h-17.5 flex items-center justify-between p-5">
                <div>
                    <h1>Logo</h1>
                </div>
                <div className="flex gap-6">
                    <h1>Pricing</h1>
                    <h1>Members</h1>
                    <h1>What</h1>
                    <h1>Next</h1>
                    <h1>Contact us </h1>

                    <button onClick={()=> redirect('/auth/login')}>Signin </button>
                </div>
            </div>
        </div>
    )
}