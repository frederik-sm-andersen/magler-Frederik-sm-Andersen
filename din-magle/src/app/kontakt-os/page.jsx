import { FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from "react-icons/fa";
import BlockSection from "../../components/block-section";
import Message from "../../components/forms/message";
import KontaktMethod from "../../components/kontaktmethod";
import UniBanner from "../../components/unibanner";
import Image from "next/image";


export default function kontaktOs() {
    return (
        <>
            <UniBanner uniBannerText={"Kontakt os"} backgroundImage={"img"} />

            <BlockSection>
                <h3 className="text-2xl font-medium pt-10">Vi sidder klar til at besvare dine spørgsmål</h3>
                <p className="pb-8">Der kan opstå tvivl om mange ting nå man gerne vil, eller er i gang med at sælge sin bolig. Vores medarbejdere sider klar alle ugens dage til at svare på dine spørgsmål.</p>

                <div className="grid grid-cols-[2fr_1fr] gap-4 pb-15">
                    <Message letter={true} />

                    <div className="bg-white border p-4">
                        <KontaktMethod
                            icons={<FaPaperPlane />}
                            method={"Ring til os"}
                            address={"+45 7070 4000"}
                            underLine={"line"}
                        />
                        <KontaktMethod
                            icons={<FaPhoneAlt />}
                            method={"Send en mail"}
                            address={"4000@dinmaegler.com"}
                            underLine={"line"}
                        />
                        <KontaktMethod
                            icons={<FaMapMarkerAlt />}
                            method={"Butik"}
                            address={"Stændertorvet 78, 4000 Roskilde"}
                        />
                    </div>
                </div>
            </BlockSection>

            <Image src="/lokation-map.png" className="h-150 max-w-dvw " alt="house plain" height={500} width={1920} />
        </>
    )
}