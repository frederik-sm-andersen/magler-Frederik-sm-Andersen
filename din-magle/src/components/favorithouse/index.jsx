"use client";

import Image from "next/image";
import { removeHouse } from "../../data-access-layer/favoritershouse"

export default function FavoritHouse({ favorit, backgroundColor }) {


    let bgColor;
    const price = favorit.price;
    const EjerudGift = favorit.cost;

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


    const favoritPrice = new Intl.NumberFormat("de-de", {
        style: "currency", currency: "DKK"
    }).format(
        price,
    )

    const favoritEjerudGift = new Intl.NumberFormat("de-de", {
        style: "currency", currency: "DKK"
    }).format(
        EjerudGift,
    )

    async function handleRemove() {
        if (confirm("er du sikker på, du vil slette " + favorit.name + "?")) {
            await removeHouse(favorit.id)
        }
    }

    return (
        <article className="grid grid-cols-4 p-4 border border-[#d5e0ea] gap-10">
            <Image alt="a favorit" className="object-cover w-70.5 h-34.25" src={`https://dinmaegler.up.railway.app/file-bucket${favorit.thumbnail.path}`} width={540} height={225} />

            <div className="">
                <h3 className="text-lg font-medium pb-2">{favorit.address1} {favorit.address2 && `• ${favorit.address2}`} </h3>
                <p className="">{favorit.postalcode} {favorit.city} </p>
                <p className="flex pt-5"><span className="font-medium">{favorit.type}</span> • Ejerudgift: {favoritEjerudGift}</p>
            </div>

            <div className="flex items-start gap-6 ">
                <p className={`${bgColor} h-7.5 w-7.5  text-center text[20px] text-white self-start`}>{favorit.energylabel}</p>
                <p>{`${favorit.rooms} værelser • ${favorit.livingspace} m²`}</p>
            </div>

            <div className="grid grid-cols-1">
                <p className="flex justify-end font-medium">{favoritPrice}</p>

                <button
                    onClick={handleRemove}
                    className="bg-[#162a41] text-center  text-white "
                >Fjern fra favotitter</button>
            </div>
        </article>
    )
}