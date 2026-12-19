import Image from "next/image";


export default function DanskHjemUnderPart() {

    return (
        <article className="grid grid-cols-3 gap-10 pt-15 pb-20">
            <div className="flex gap-5">
                <Image alt="icon" className="p-1.5 bg-[#eef7ff] w-10.5 h-10.5  " src={"/property-img.png"} height={30} width={30} />
                <div className="flex flex-col">
                    <p className="text-2xl pb-1 font-medium">Bestil et salgstjek</p>
                    <p>Med et Din Mægler Salgstjek
                        bliver du opdateret på værdien
                        af din bolig.
                    </p>
                </div>
            </div>

            <div className="flex gap-5">
                <Image alt="icon" className="p-1.5 bg-[#eef7ff] w-10.5 h-10.5  " src={"/maps-and-flag.png"} height={30} width={30} />
                <div className="flex flex-col">
                    <p className="text-2xl pb-1 font-medium">Bestil et salgstjek</p>
                    <p>Med et Din Mægler Salgstjek
                        bliver du opdateret på værdien
                        af din bolig.
                    </p>
                </div>
            </div>

            <div className="flex gap-5">
                <Image alt="icon" className="p-1.5 bg-[#eef7ff] w-10.5 h-10.5  " src={"/customer-icon.png"} height={30} width={30} />
                <div className="flex flex-col">
                    <p className="text-2xl pb-1 font-medium">Bestil et salgstjek</p>
                    <p>Med et Din Mægler Salgstjek
                        bliver du opdateret på værdien
                        af din bolig.
                    </p>
                </div>
            </div>
        </article>
    )
}