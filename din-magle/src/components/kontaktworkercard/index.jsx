import Image from "next/image";
import { FaInstagram, FaLinkedin, FaSkype, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";


export default function KontaktWorkerCard({ agent, borderValue }) {

    let classes;

    if (borderValue === "true") {
        classes = `border border-[#d3dee8] p-10`
    } else {
        classes = ``
    }

    return (
        <article className={`${classes} grid grid-cols-2 gap-5`}>
            <div className="relative">
                <Image className="h-70" alt="house" src={`https://dinmaegler.up.railway.app/file-bucket${agent.image.path}`} height={280} width={280} />
                <div className="absolute flex bottom-7 gap-5 p-2 bg-[#162a41]">
                    <FaInstagram className="fill-white w-4 h-4" />
                    <FaLinkedin className="fill-white w-4 h-4" />
                    <FaSkype className="fill-white w-4 h-4" />
                </div>
            </div>

            <div>
                <h3 className="font-medium text-[18px]">{agent.name}</h3>
                <p className="text-[12px] text-[#7b7b7b] border-b border-[#d3dee8] pb-2">{agent.title}</p>
                <address className="">
                    <p className="flex gap-4 py-2"><FaPhoneAlt />{agent.phone}</p>
                    <p className="flex gap-4 py-2"><FaPaperPlane />{agent.email}</p>
                </address>
            </div>
        </article>
    )
}