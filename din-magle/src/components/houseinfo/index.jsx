import { FaRegHeart, FaRegImage, FaLayerGroup, FaMapMarkerAlt } from "react-icons/fa";
import KontaktWorkerCard from "../kontaktworkercard";
import Image from "next/image";


export default function HouseInfo({ house, backgroundImage }) {
    const agent = house.agent;

    function ddkFomat(price) {
        const ddkNumber = new Intl.NumberFormat("de-de", {
            style: "currency", currency: "DKK"
        }).format(
            price,

        )
        return ddkNumber
    }

    const houseId = house.id;
    const salgNumber = houseId.slice(-4);

    let style;

    if (backgroundImage === "img") {
        style = { backgroundImage: ` url(/lokation-map.png)` };
    } else {
        style = { backgroundImage: `bg-white` }
    }

    // console.log(house.images[1].path);

    return (
        <article className="pb-40">
            <div className="flex justify-between border-b border-[#d3dee8] py-5">
                <div>
                    <h2 className="text-lg font-medium">{house.slug}</h2>
                    <p className="text-lg font-medium">{house.postalcode} {house.city}</p>
                </div>

                <div className="flex gap-10">
                    <button popoverTarget="popoverhouse">
                        <FaRegImage className="w-10 h-10 fill-[#7b7b7b]" />
                    </button>
                    <div id="popoverhouse" popover="auto" className="m-auto ">
                        <Image className="h-[700px] " alt="house" src={`https://dinmaegler.up.railway.app/file-bucket${house.images[0].path}`} height={850} width={1620} />
                    </div>

                    <button popoverTarget="popoverplan">
                        <FaLayerGroup className="w-10 h-10 fill-[#7b7b7b]" />
                    </button>
                    <div id="popoverplan" popover="auto" className="m-auto ">
                        <Image className="h-[700px] " alt="house plain" src={`https://dinmaegler.up.railway.app/file-bucket${house.floorplan.path}`} height={850} width={1620} />
                    </div>

                    <button popoverTarget="popoverlokation">
                        <FaMapMarkerAlt className="w-10 h-10 fill-[#7b7b7b]" />
                    </button>
                    <div id="popoverlokation" popover="auto" className="m-auto ">
                        <div style={style} className="h-[700px] " alt="house plain" height={850} width={1620} />
                    </div>

                    <FaRegHeart className="w-10 h-10 fill-[#7b7b7b]" />
                </div>

                <p className="font-medium text-2xl">{ddkFomat(house.price)}</p>
            </div>

            <div className="grid grid-cols-3 gap-36 py-7">
                <ul>
                    <li className="flex justify-between">Sagsnummer: <p>{salgNumber}</p></li>
                    <li className="flex justify-between">Boligareal: <p>{`${house.livingspace} m²`}</p></li>
                    <li className="flex justify-between">Grundareal: <p>{`${house.lotsize} m²`}</p></li>
                    <li className="flex justify-between">Rum/værelser: <p>{house.rooms}</p></li>
                </ul>

                <ul>
                    <li className="flex justify-between">Kælder: <p>{house.basementsize && house.basementsize} -</p></li>
                    <li className="flex justify-between">Byggeår: <p>{house.built}</p></li>
                    <li className="flex justify-between">Ombygget: <p>{house.remodel}</p></li>
                    <li className="flex justify-between">Energimærke: <p>{house.energylabel}</p></li>
                </ul>

                <ul>
                    <li className="flex justify-between">udbetaing: <p>{ddkFomat(house.payment)}</p></li>
                    <li className="flex justify-between">Brutto ex ejerudgift: <p>{ddkFomat(house.gross)}</p></li>
                    <li className="flex justify-between">Netto ex ejerudgift: <p>{ddkFomat(house.netto)}</p></li>
                    <li className="flex justify-between">Ejerudgifter: <p>{ddkFomat(house.cost)}</p></li>
                </ul>
            </div>

            <div className="grid grid-cols-2 gap-7">
                <div >
                    <h3 className="text-2xl font-medium pb-5">Beskrivelse</h3>
                    {house.description.split("\\n").map((paragraph, index) => <p className="py-2" key={index}>{paragraph}</p>)}
                </div>
                <div>
                    <h3 className="text-2xl font-medium pb-5">Ansvalig mægler </h3>
                    <KontaktWorkerCard agent={agent} />
                </div>
            </div>
        </article>
    )
}