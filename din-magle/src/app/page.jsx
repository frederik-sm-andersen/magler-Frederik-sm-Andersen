import Image from "next/image";
import BlockSection from "../components/block-section"
import NewsletterBanner from "../components/newsletterbanner";
import { getAmountHomes } from "../data-access-layer/amounthomes";
import Link from "next/link";
import HouseCard from "../components/housecard";
import { getAmountworkers } from "../data-access-layer/amountworkers";
import WorkerCard from "../components/workercard";
import HomeHeroBanner from "../components/homeherobanner";
import KeepOpdate from "../components/keepopdate";
import DanskHjem from "../components/danskhjem";
import DanskHjemUnderPart from "../components/danskhjemunderpart";

const [houses, workers] = await Promise.all([getAmountHomes(), getAmountworkers()])

export default function Home() {
  return (
    <>
      <HomeHeroBanner backgroundImage={"img"} />

      <BlockSection>
        <DanskHjem />
        <DanskHjemUnderPart />
      </BlockSection>

      <BlockSection>
        <h3 className="text-center font-medium text-3xl text-[#162a41]">Udvalgte Boliger</h3>
        <p className="text-center pb-5">There are many variations of passages of Lorem Ipsum available but the this in majority have suffered alteration in some</p>

        <ul className="grid grid-cols-2 gap-10">
          {houses.data.map(house => (
            <Link key={house.slug} href={`/bolig/${house.slug}`}>
              <li >
                <HouseCard house={house} backgroundColor={house.energylabel} />
              </li>
            </Link>
          ))}
        </ul>
        <Link className="flex justify-center" href="/boliger-til-salg">
          <div className="p-4 bg-[#162a41] flex justify-center">
            <p className="text-white text-center">Se alle boliger</p>
          </div>
        </Link>
      </BlockSection>

      <NewsletterBanner newsletterBannerText={"Tilmeld dig vores nyhedsbrev og hold dig opdateret på boligmarkedet"} backgroundImage={"home page"} />
      <BlockSection>
        <h3 className="text-center font-medium text-2xl">Mød vores engagerede medarbejdere</h3>
        <p className="text-center pb-5">Din Mægler er garant for altid veluddannet assistance i dit boligsalg. Kontakt en af vores medarbejdere.</p>

        <ul className="grid grid-cols-3 gap-4 pt-16 pb-32">
          {workers.data.map(worker => (
            <Link key={worker.slug} href={`/agents/${worker.slug}`}>
              <li >
                <WorkerCard worker={worker} />
              </li>
            </Link>
          ))}
        </ul>

        <Link className="flex justify-center" href="/medarbejdere">
          <div className="p-4 bg-[#162a41] flex justify-center">
            <p className="text-white text-center">Se alle mæglere</p>
          </div>
        </Link>
      </BlockSection>



      <KeepOpdate />

    </>
  );
}
