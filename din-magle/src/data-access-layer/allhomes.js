"use server";

import serverFetch from "../library/server-fetch";

export async function getAllHouse() {
    "use cache";
    return await serverFetch({ endpoint: `/homes` })
}

