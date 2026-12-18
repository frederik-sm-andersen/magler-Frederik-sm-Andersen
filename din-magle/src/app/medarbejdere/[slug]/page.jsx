import UniBanner from "../../../components/unibanner";
import BlockSection from "../../../components/block-section";
import { getSingleWorker } from "../../../data-access-layer/singleworker";
import KontaktWorkerCard from "../../../components/kontaktworkercard";
import Message from "../../../components/forms/message";

export default async function SingelMagle({ params }) {
    const { slug } = await params

    console.log(slug);


    const agent = await getSingleWorker(slug)

    console.log(agent);


    return (
        <>
            <UniBanner uniBannerText={"Kontakt en medarbejder"} backgroundImage={"img"} />

            <BlockSection >
                <div className="grid grid-cols-[2fr_1fr] gap-4 my-28">
                    <article className="border border-[#d3dee8] p-5">
                        <KontaktWorkerCard agent={agent.data} />
                        <p className="text-[18px] font-medium border-b-4 py-4">om {agent.data.name}</p>
                        <p className="py-6">{agent.data.description.split("\\n").map((paragraph, index) => <p className="py-2" key={index}>{paragraph}</p>)}</p>
                        <Message />
                    </article>

                    <div>
                        <div className="p-5 bg-[#eef7ff]">
                            <label htmlFor="">
                                <p className="text-2xl font-medium border-b- border-[#d3dee8]">Search Property</p>
                                <input className="bg-white" type="search" />
                            </label>
                        </div>

                        <div className="bg-[#162a41] py-10 px-2">
                            <h3 className="text-white text-center text-3xl font-medium border-b-3 py-4">Find The Best Property For Rent Or Buy</h3>
                            <p className="text-white text-center py-4">Call Us Now</p>
                            <p className="text-white text-center text-2xl">+00 123 456 789</p>
                        </div>
                    </div>
                </div>
            </BlockSection >
        </>
    )
}

