import serverFetch from "../library/server-fetch";

export async function getAmountHomes() {
    return await serverFetch({ endpoint: `/homes?limit=4&offset=3` })
}