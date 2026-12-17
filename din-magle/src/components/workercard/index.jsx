import Image from "next/image";
import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";

export default function WorkerCard({ worker }) {
    return (
        <article className="border border-[#d3dee8] ">
            <Image className="w-[350px] h-[300px]" alt="worker" src={`https://dinmaegler.up.railway.app/file-bucket${worker.image.path}`} width={350} height={300} />
            <h3 className="pt-4 text-center text-[20px] font-medium">{worker.name}</h3>
            <p className="pt-2 pb-8 text-center text-[#7b7b7b]">{worker.title}</p>

            <div className="flex justify-center gap-2">
                <FaEnvelope />
                <FaLinkedinIn />
            </div>
        </article>
    )
}