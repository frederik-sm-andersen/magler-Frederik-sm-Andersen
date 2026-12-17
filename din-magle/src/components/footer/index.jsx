import { FaPaperPlane, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import FooterAdresse from "../footeradresse"
import Navigation from "../navigation";
import BlockSection from "@/src/components/block-section"


export default function Footer() {


    return (
        <footer className="">
            <BlockSection backgroundColor="grey">
                <Image alt="logo" className="" src="/Din-maegler.png" width="296" height="49" />
                <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form,
                    by injected humour, or randomised words.
                </p>

                <article className="grid grid-cols-3 gap-4">
                    <div className="bg-white ">
                        <FooterAdresse
                            icons={<FaPaperPlane />}
                            method={"Ring til os"}
                            address={"+45 7070 4000"}
                        />
                        <FooterAdresse
                            icons={<FaPhoneAlt />}
                            method={"Send en mail"}
                            address={"4000@dinmaegler.com"}
                        />
                        <FooterAdresse
                            icons={<FaMapMarkerAlt />}
                            method={"Butik"}
                            address={"Stændertorvet 78, 4000 Roskilde"}
                        />
                    </div>

                    <div>
                        <p>Quick Links</p>
                        <Navigation />
                    </div>
                </article>
            </BlockSection>

            <BlockSection backgroundColor={true}>
                <small className="text-center text-white">Layout By Jit Banik 2020</small>
            </BlockSection>

        </footer>
    )
}