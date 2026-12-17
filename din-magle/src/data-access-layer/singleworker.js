import serverFetch from "../library/server-fetch";

export async function getSingleWorker(slug) {
    return await serverFetch({ endpoint: `/agents/${slug}` })
}