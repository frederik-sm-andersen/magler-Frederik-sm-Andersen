import BlockSection from "../../components/block-section";
import UniBanner from "../../components/unibanner";

import { getfavoritHouse } from "../../data-access-layer/favoritershouse"
import { getAllHouse } from "../../data-access-layer/allhomes"
import FavoritHouse from "../../components/favorithouse";

export default async function MineFavoriterBoliger() {

    // const favorits = await getfavoritHouse();

    const favorits = await getAllHouse();



    return (
        <>
            <UniBanner uniBannerText={"Mine favoritboliger"} backgroundImage={"img"} />

            <BlockSection>
                <ul className="grid grid-rows-1 gap-4">
                    {favorits.data.map(favorit => (
                        <li key={favorit.id}>
                            <FavoritHouse favorit={favorit} backgroundColor={favorit.energylabel} />
                        </li>
                    ))}


                </ul>
            </BlockSection>
        </>
    )
}