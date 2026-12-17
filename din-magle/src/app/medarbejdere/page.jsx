import UniBanner from "../../components/unibanner";
import { getAllWorks } from "../../data-access-layer/allworks";
import WorkerCard from "../../components/workercard";
import BlockSection from "../../components/block-section"
import Link from "next/link";

export default async function workesPage() {
    const works = await getAllWorks();

    // console.log(works);

    return (
        <>
            <UniBanner uniBannerText={"Medarbejdere i Roskilde"} backgroundImage={"img"} />

            <BlockSection >
                <ul className="grid grid-cols-3 gap-4 pt-16">
                    {works.data.map(worker => (
                        <Link key={worker.slug} href={`/medarbejdere/${worker.slug}`}>
                            <li >
                                <WorkerCard worker={worker} />
                            </li>
                        </Link>
                    ))}
                </ul>
            </BlockSection>
        </>
    )

}