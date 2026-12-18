"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import serverFetch from "../../../library/server-fetch";
import { log } from "console";

export async function likeAction(houseId) {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("token")
    const userCookie = cookieStore.get("userid")
    // console.log(tokenCookie);

    if (!cookieStore.has("token")) {
        redirect("/login");
    }


    const result = await serverFetch({ endpoint: `/favorites/add/${houseId}`, method: "POST", Authorization: `Bearer ${tokenCookie}` });
    console.log(result);

    return result
}

// export async function likeHouse(id) {
//     const cookieStore = await cookies();
//     if (!cookieStore.has("token"))
//         throw new Error("no_TOKEN");

//     const tokenCookie = cookieStore.get("token")
//     const result = await serverFetch({ endpoint: `/favorites/add/${id}`, method: "POST", authorization: `Bearer ${tokenCookie.value}` });

//     return result
// }