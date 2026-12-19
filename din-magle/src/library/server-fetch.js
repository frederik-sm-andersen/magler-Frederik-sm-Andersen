const API_BASE_URL = "https://dinmaegler.up.railway.app";

export default async function serverFetch({ endpoint, method = "GET", body = undefined, Authorization = undefined }) {

    const endpointToFetch = endpoint.startsWith("https") ? endpoint : API_BASE_URL + endpoint;

    const response = await fetch(endpointToFetch, {
        method,
        ...(method === "POST" && {
            headers: {
                "content-type": "application/json",

            },
            body: JSON.stringify(body)

        }),
        ...((method === "POST" && Authorization) && {
            headers: {
                Authorization
            }
        }),
        ...((method === "DELETE" && Authorization) && {
            headers: {
                Authorization
            }
        }),
    });

    // console.log("server POST", response);

    if (!response.ok)
        throw new Error("API_RESPONSE_NOT_OK");

    const contentType = response.headers.get("content-type");
    // console.log(contentType);

    if (!contentType.includes("application/json"))
        throw new Error("no JSON BODY fuond (to bad buddy)")

    const data = await response.json();

    return data;
}