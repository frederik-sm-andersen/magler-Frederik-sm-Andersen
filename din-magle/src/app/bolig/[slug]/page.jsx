"use cache";


import Image from "next/image";
import { getSingleHouse } from "../../../data-access-layer/singlehouse";
import HouseInfo from "../../../components/houseinfo";
import BlockSection from "../../../components/block-section"

export default async function SingelHouse({ params }) {
    const { slug } = await params;

    const house = await getSingleHouse(slug);

    // console.log(house.data.images[0].path);



    return (
        <>
            <Image className=" h-[876.87px]" alt="house" src={`https://dinmaegler.up.railway.app/file-bucket${house.data.images[0].path}`} height={876.78} width={1920} />

            <BlockSection >
                <HouseInfo house={house.data} backgroundImage={"img"} />
            </BlockSection>
        </>
    )
}