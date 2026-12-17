import serverFetch from "../library/server-fetch";

export async function getfavoritHouse() {
    return await serverFetch({ endpoint: `/favorites` })
}

export async function removeHouse(id) {
    const cookieStore = await cookies();
    if (!cookieStore.has("token"))
        throw new Error("no_TOKEN");
    const tokenCookie = cookieStore.get("token")

    const result = await serverFetch({ endpoint: `/favorites/${id}`, method: "DELETE", authorization: `Bearer ${tokenCookie.value}` });

    revalidatePath("/mine-favoritboliger");

    return result
}