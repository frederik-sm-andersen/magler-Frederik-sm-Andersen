"use server";

import { cookies } from "next/headers";
import serverFetch from "../library/server-fetch";

export async function getAllHouse() {
    "use cache";
    return await serverFetch({ endpoint: `/homes` })
}

export async function likeHouse(id) {
    const cookieStore = await cookies();
    if (!cookieStore.has("token"))
        throw new Error("no_TOKEN");

    const tokenCookie = cookieStore.get("token")
    const result = await serverFetch({ endpoint: `/homes/${id}`, method: "POST", authorization: `Bearer ${tokenCookie.value}` });

    return result
}