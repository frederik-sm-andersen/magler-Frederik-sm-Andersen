import Navigation from "../navigation";
import Link from "next/link";
import Image from "next/image";
import BlockSection from "@/src/components/block-section"
import { FaPaperPlane, FaPhoneAlt, FaUser } from "react-icons/fa";


export default function Header() {


    return (
        <header className="">
            <BlockSection backgroundColor="blue">
                <div className="flex justify-between">
                    <div className="flex gap-3">
                        <address className="flex text-white items-center">
                            <FaPaperPlane />
                            4000@dinmaegler.com
                        </address>
                        <address className="flex text-white items-center">
                            <FaPhoneAlt />
                            +45 7070 4000</address>
                    </div>

                    <Link href="/login" className="text-white flex items-center gap-1">
                        <FaUser />
                        <p>Log ind</p>
                    </Link>
                </div>
            </BlockSection>


            <BlockSection>
                <div className="flex justify-between ">
                    <Link href="/"><Image alt="log" src="/Din-maegler.png" width="296" height="49" /></Link>
                    <Navigation flexon={true} />
                </div>
            </BlockSection>
        </header>
    )
}