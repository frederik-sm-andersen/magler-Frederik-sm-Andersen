
import serverFetch from "../library/server-fetch";

export async function getAllWorks() {
    return await serverFetch({ endpoint: `/agents` })
}