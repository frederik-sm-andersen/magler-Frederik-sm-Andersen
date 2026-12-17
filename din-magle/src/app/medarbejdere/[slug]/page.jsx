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
                <article>
                    <KontaktWorkerCard agent={agent.data} />
                    <p>om {agent.data.name}</p>
                    <p>{agent.data.description}</p>
                    <Message />
                </article>
            </BlockSection >
        </>
    )
}

