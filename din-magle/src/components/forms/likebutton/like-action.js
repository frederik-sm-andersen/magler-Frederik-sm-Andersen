"use server";

import { cookies } from "next/headers";

export default async function likeAction(houseId) {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("token")
    const userCookie = cookieStore.get("userid")


}