import Image from "next/image";
import { FaGooglePlay, FaApple } from "react-icons/fa";

export default function KeepOpdate() {

    return (
        <article className="bg-[#162a41] grid grid-cols-[2fr_1fr] px-80 mt-32 h-128">
            <div className="py-24">
                <h3 className="flex flex-col text-4xl font-bold text-white">Hold dig opdateret<span className="pt-4">på salgsprocessen</span></h3>
                <p className="text-white flex flex-col py-7">Når du sælger din bolig hos Din Mægler, kommunikerer du nemt med den <span>ansvarlige mægler eller butik med vores app. Her kan du også se statistik på</span> interessen for din bolig i alle vores salgskanaler.</p>
                <div className="flex gap-5">
                    <button className="text-[#162a41] flex items-center bg-white py-3 px-6 gap-1 font-medium"><FaGooglePlay />Google Play</button>
                    <button className="text-white flex items-center bg-[#162a41] py-3 px-6 gap-1 border-white border font-medium"><FaApple /> Apple Store</button>
                </div>
            </div>

            <div className="relative py-24">
                <Image className="absolute z-40 right-80 bottom-0" alt="omg of a phone" src={"/phone-left.png"} width={270} height={425} />
                <Image className="absolute z-30 bottom-0 " alt="omg of a phone" src={"/phone-right.png"} width={270} height={425} />
            </div>
        </article>
    )
}