type ButtonProps = {
    children: React.ReactNode
}

export default function Button({ children }: ButtonProps){
    return (
        <button className={"px-6 py-2 rounded-full bg-gray-800 text-white shadow-2xl"}>
            {children}
        </button>
    )
}