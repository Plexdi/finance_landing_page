export default function Navbar(){
    //yes
    return(
        <div className={"w-full py-4 flex justify-between items-center"}>
            <div className={"text-xl"}>
                SamFund
            </div>
            <ul className={"flex gap-6 justify-center"}>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Pricing</li>
                <li>Contact</li>
            </ul>
            <div className={"flex items-center text-white justify-center h-[40px] w-[90px] bg-black rounded-[60px]"}>
                Login
            </div>
        </div>
    )
}