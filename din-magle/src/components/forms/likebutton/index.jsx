"use client"

import { useActionState, useState } from "react";
import { FaRegHeart } from "react-icons/fa6";
import { likeAction } from "./like-action";

export default function LikeButton({ houseId, }) {

    const [colorFill, setColorFill] = useState("fill-none")



    function handleLikeClick() {


        if (colorFill === "fill-none") {
            setColorFill(`fill-black`)
            likeAction(houseId)
        } else {
            setColorFill(`fill-none`)
        }
    }

    return (
        <button onClick={handleLikeClick}>
            <FaRegHeart className={`${colorFill}`} />
        </button>
    )
}