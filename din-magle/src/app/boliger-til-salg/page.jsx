import UniBanner from "../../components/unibanner";
import BlockSection from "../../components/block-section"
import HouseCard from "../../components/housecard"
import Link from "next/link"

import { getAllHouse } from "../../data-access-layer/allhomes";






export default async function housesForSale() {
    const houses = await getAllHouse();

    // console.log(houses.data[0].slug);



    return (
        <>
            <UniBanner uniBannerText={"Boliger til salg"} backgroundImage={"img"} />

            <BlockSection >
                <h2>Søg efter dit drømmehus</h2>
                <p>Ejendomstype</p>
                <div>
                    <select name="house-types" id="">
                        <option value="Ejendomstype">Ejendomstype</option>
                    </select>
                </div>

                <ul className="grid grid-cols-2 gap-10">
                    {houses.data.map(house => (
                        <Link key={house.slug} href={`/bolig/${house.slug}`}>
                            <li >
                                <HouseCard house={house} backgroundColor={house.energylabel} />
                            </li>
                        </Link>
                    ))}
                </ul>
            </BlockSection>
        </>
    )
}