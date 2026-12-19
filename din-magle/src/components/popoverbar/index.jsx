import { FaRegHeart, FaRegImage, FaLayerGroup, FaMapMarkerAlt } from "react-icons/fa";

export default function PopoverBar() {

    return (
        <div className="flex justify-center gap-10 pt-7 bg-transparent">
            <button popoverTarget="popoverhouse">
                <FaRegImage className="w-10 h-10 fill-[#7b7b7b]" />
            </button>

            <button popoverTarget="popoverplan">
                <FaLayerGroup className="w-10 h-10 fill-[#7b7b7b]" />
            </button>

            <button popoverTarget="popoverlokation">
                <FaMapMarkerAlt className="w-10 h-10 fill-[#7b7b7b]" />
            </button>

            <FaRegHeart className="w-10 h-10 fill-[#7b7b7b]" />
        </div>
    )
}