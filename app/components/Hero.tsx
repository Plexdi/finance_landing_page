import Button from "@/app/components/Button";
import Image from "next/image";

export default function Hero(){
    return(
        <div className={"flex flex-col w-full"}>
            <div className={"mx-auto max-w-2xl"}>
                <div className={"text-5xl font-bold text-[#141c33] text-center my-7"}>
                    AI-Driven Support To Boost Your Business Growth
                </div>
                <div className={"text-center text-gray-500"}>
                    A platform that helps customer service leaders provide efficient, high-quality support at scale with an AI agent, improving speed and quality across all channels, 24/7
                </div>
                <div className={"text-center text-gray-500 my-6"}>
                    <Button>Book a Demo</Button>
                </div>
            </div>
            <div className={"w-full"}>
                <div className={"grid grid-cols-4 gap-3 auto-rows-[180px]"}>
                    <div className="col-span-1 p-6 col-start-1 row-start-1 bg-gray-100 text-black rounded-2xl border border-black/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]">
                        <div>
                            <ul className={"flex gap-4"}>
                                <div className={"bg-white h-[50px] w-[50px] shadow-xl items-center justify-center flex"}><Image height={30} width={30} src={"/discord.png"} alt={"discord"}/></div>
                                <div className={"bg-white h-[50px] w-[50px] shadow-xl items-center justify-center flex"}><Image height={30} width={30} src={"/slack.png"} alt={"discord"}/></div>
                                <div className={"bg-white h-[50px] w-[50px] shadow-xl items-center justify-center flex"}><Image height={30} width={30} src={"/calendar.png"} alt={"discord"}/></div>
                            </ul>
                            <div className={"py-6"}>
                                <div className={"text-xl"}>
                                    Integrations
                                </div>
                                <div className={"text-sm text-gray-500"}>
                                    way better at getting things down than human agent
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-1 p-6 col-start-1 row-start-2 bg-gray-100 text-black rounded-2xl border border-black/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]">
                        <div className={"flex-col justify-center py-6"}>
                            <div className={"text-5xl"}>5.5B</div>
                            <div className={"py-2 text-gray-600"}>More efficient than human representatives</div>

                        </div>
                    </div>
                    <div className="col-span-1 p-6 col-start-2 row-start-1 bg-gray-100 row-span-2 relative overflow-hidden text-black rounded-2xl border border-black/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]">
                        <Image fill src={"/portrait.webp"} alt={"portrait"} className={"object-cover"}/>
                    </div>
                    <div className="col-span-1 p-6 col-start-3 row-start-1 bg-lime-200 text-black rounded-2xl border border-black/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]">
                        <div className={"py-9"}>
                            <div className={"text-5xl"}>83%</div>
                            <div className={"text-gray-500"}>Up to 83% of conversations autonomously resolved</div>
                        </div>
                    </div>
                    <div className="col-span-1 p-6 col-start-4 row-start-1 bg-gray-100 text-black relative overflow-hidden rounded-2xl border border-black/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]">
                        <Image src={"/headphone_women.jpg"} alt={"women wearing headphone"} fill className={"object-cover"}/>
                    </div>
                    <div className="col-span-1 p-6 col-start-3 row-start-2 bg-gray-100 col-span-2 relative overflow-hidden  text-black rounded-2xl border border-black/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]">
                        <Image src={"/image.png"} alt={"automated service quality"} className={"object-cover"} fill/>
                    </div>
                </div>
            </div>
        </div>
    )
}