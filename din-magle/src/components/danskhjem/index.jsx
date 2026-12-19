import Image from "next/image";

export default function DanskHjem() {

    return (
        <article className="grid grid-cols-2 border-b border-[#d3dee8] py-32 gap-32">
            <div className="relative">
                <Image className="z-40 w-103 h-110" alt="family" src={"/family-moving.png"} width={435} height={460} />
                <div className="z-30 w-95.75 h-113 border-10 border-[#162a41] absolute top-9 left-9">
                    <div className="bg-[#162a41] text-center w-45.5 h-45.5 absolute right-0 bottom-0 p-6 py-9">
                        <p className="text-white text-5xl text-center">38+</p>
                        <p className="text-white flex flex-col text-2xl">års mægler-<span>erfaring</span></p>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-[#162a41] text-4xl font-medium flex flex-col pb-7">Vi har fulgt danskerne hjem <span>i snart 4 årtier</span></h3>
                <p className="text-[#162a41] text-[20px] font-medium pb-4">Det synes vi siger noget om os!</p>
                <p className="pb-6">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has normal distribution.</p>
                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                <div className="py-8 grid grid-cols-2">
                    <div className="flex gap-5">
                        <Image alt="icon" className="p-1.5 bg-[#eef7ff] w-15.5 h-15.5  " src={"/house-sold.png"} height={42} width={42} />
                        <div className="flex flex-col">
                            <p className="text-2xl pb-1">4829</p>
                            <p>boliger solgt</p>
                        </div>
                    </div>

                    <div className="flex gap-5">
                        <Image alt="icon" className="p-1.5 bg-[#eef7ff] w-15.5 h-15.5  " src={"/home-not-sold.png"} height={42} width={42} />
                        <div className="flex flex-col">
                            <p className="text-2xl pb-1">4829</p>
                            <p>boliger solgt</p>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}