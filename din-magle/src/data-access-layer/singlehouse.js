import serverFetch from "../library/server-fetch";

export async function getSingleHouse(slug) {
    return await serverFetch({ endpoint: `/homes/${slug}` })
}