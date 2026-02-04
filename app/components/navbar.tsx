import Button from "@/app/components/Button";

export default function Navbar(){
    //yes
    return(
        <div className={"w-full py-4 flex justify-between items-center"}>
            <div className={"text-xl"}>
                SamFund
            </div>
            <ul className={"flex gap-6 justify-center"}>
                <li>Features</li>
                <li>How it Works</li>
                <li>Pricing</li>
                <li>FAQ</li>
            </ul>
            <div>
                <Button>Login</Button>
            </div>
        </div>
    )
}