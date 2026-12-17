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
        <article className="grid grid-cols-4 p-4 border border-[]">
            <Image alt="a favorit" className="object-cover w-[282px] h-[137px]" src={`https://dinmaegler.up.railway.app/file-bucket${favorit.thumbnail.path}`} width={540} height={225} />

            <div>
                <h3 className="text-lg font-medium">{favorit.address1} {favorit.address2 && `• ${favorit.address2}`} </h3>
                <p>{favorit.postalcode} {favorit.city} </p>
                <p><span className="font-medium">{favorit.type}</span> • Ejerudgift: {favoritEjerudGift}</p>
            </div>

            <div className="flex items-start gap-6 ">
                <p className={`${bgColor} h-[30px] w-[30px] self-center text-center text[20px] text-white self-start`}>{favorit.energylabel}</p>
                <p>{`${favorit.rooms} værelser • ${favorit.livingspace} m²`}</p>
            </div>

            <div>
                <p>{favoritPrice}</p>

                <button onClick={handleRemove}>Fjern fra favotitter</button>
            </div>
        </article>
    )
}