import Image from "next/image";
import LikeButton from "../forms/likebutton";


export default function HouseCard({ house, backgroundColor, }) {
    // console.log(house.address1);

    let bgColor;
    const price = house.price;

    if (backgroundColor === "A") {
        bgColor = `bg-[#10ac84]`;
    } else if (backgroundColor === "B") {
        bgColor = `bg-[#f2c94c]`
    } else if (backgroundColor === "C") {
        bgColor = `bg-[#f2994a]`
    } else if (backgroundColor === "D") {
        bgColor = `bg-[#eb5757]`
    } else {

    }

    // console.log(
    //     new Intl.NumberFormat("de-de", {
    //         style: "currency", currency: "EUR"
    //     }).format(
    //         price,
    //     )
    // );

    const housePrice = new Intl.NumberFormat("de-de", {
        style: "currency", currency: "DKK"
    }).format(
        price,
    )

    return (
        <article>
            <div className=" relative">
                <Image alt="a house" className="object-cover w-[540px] h-[225px]" src={`https://dinmaegler.up.railway.app/file-bucket${house.thumbnail.path}`} width={540} height={225} />
                <div className="rounded-4xl absolute right-5 top-5 bg-white p-2">
                    <LikeButton houseId={house.id} />
                </div>
            </div>
            <h3 className="text-lg font-medium p-4">{house.address1} {house.address2 && `• ${house.address2}`} </h3>
            <p className="pl-4">{house.postalcode} {house.city} </p>
            <p className="p-4">{house.type} • Ejerudgift: {house.cost}</p>
            <div className="flex justify-between border-t-2 items-center border-[#d3dee8] p-10 ">
                <div className="flex items-center gap-4">
                    <p className={`${bgColor} h-[30px] w-[30px] self-center text-center text[20px] text-white`}>{house.energylabel}</p>
                    <p>{`${house.rooms} værelser • ${house.livingspace} m²`}</p>
                </div>
                <p className="font-bold">{housePrice}</p>
            </div>


        </article >
    )
}