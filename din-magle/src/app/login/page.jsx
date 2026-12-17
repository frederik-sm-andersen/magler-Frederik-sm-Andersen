import LogindFrom from "../../components/forms/logind";

import SocialKontakt from "../../components/socialkontakt";
import NoKonto from "../../components/nokonto";
import UniBanner from "../../components/unibanner";

export default function login() {
    return (
        <>
            <UniBanner uniBannerText={"Log ind"} backgroundImage={"img"} />

            <article className="border-[#d3dee8] border m-auto px-36 mb-16 mt-32">
                <h3 className="text-2xl py-8 text-center font-bold">Log ind på din konto</h3>
                <LogindFrom />

                <p className="py-5">Log ind med</p>

                <SocialKontakt />

                <NoKonto />
            </article>
        </>
    )
}