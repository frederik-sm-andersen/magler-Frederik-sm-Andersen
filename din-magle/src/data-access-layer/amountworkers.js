import serverFetch from "../library/server-fetch";

export async function getAmountworkers() {
    return await serverFetch({ endpoint: `/agents?limit=3&offset=0` })
}