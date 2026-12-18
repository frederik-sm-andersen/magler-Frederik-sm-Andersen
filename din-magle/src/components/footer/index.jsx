import { FaPaperPlane, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import FooterAdresse from "../footeradresse"
import NavigationFooter from "../navigationfooter";
import BlockSection from "@/src/components/block-section"


export default function Footer() {


    return (
        <footer className="">
            <BlockSection backgroundColor="grey">
                <Image alt="logo" className="" src="/Din-maegler.png" width="296" height="49" />
                <p className="grid grid-cols-1">There are many variations of passages of Lorem Ipsum available, but the majority have <span>suffered alteration in some form,
                    by injected humour, or randomised words.</span>
                </p>

                <article className="grid grid-cols-3 gap-15">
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
                        <p className="font-medium">Quick Links</p>
                        <NavigationFooter />
                    </div>
                </article>
            </BlockSection>

            <BlockSection backgroundColor={true}>
                <small className="text-center text-white">Layout By Jit Banik 2020</small>
            </BlockSection>

        </footer>
    )
}