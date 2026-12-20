- allerede skabt konto 
    email: bensond@gmail.com,
    password: bensond

- url for live webside: kan ikke få det til at virke hverken netlify eller vercel gider at samarbejde, 
    jeg har heller aldrig nogensinde prøvet eller set et next.js projekt blev deployed.

- hvad der mangler 
    jeg mamgler at lave en like function til at send info til api om hvad for et huse der er liket
    jeg mangler at lave et gallary på single house page
    jeg har ikke lavet nogle søge function der virker 
    faroritter bruger api data fra (https://dinmaegler.up.railway.app/homes) for at kunne style og vis hvordan det vil se ud vis jeg kun får like function til at virke.
    jeg har ikke brugt ikke nogle map api (som leaflet) fordi jeg løbe ud af tide.


## Tech Stack 
- next.js 
    next.js er et React framework som give even til at lave bygge blokker som vi kan bruge ti at lave en webapplikationer. 
    Next.js kan håndtere tooling og configuration som du kan have brug for i react projekter, hvilket vil give dig bedre struktur, optimeringer og funktioner.

- react 
    react er et JavaScript bibliotek som er bygget for interaktiv bruger interfaces.

- node.js 
    node.js er et runtime environment det gør det muligt for JavaScript at køre uden for browseren med henblik på at udvikle serverbaserede applikationer.

- typescript 
    typescripter et stærkt typet programmeringssprog der bygger på JavaScript og giver dig bedre værktøjer uanset omfanget

- web API 
    API står for Application Programming Interface. API er en Interface, der indeholder et sæt funktioner. Disse funktioner gør det muligt for programmører at tilgå specifikke funktioner eller data i en applikation.


## Kodeeksempel

- i det eksempel start vi med at skive "use server" for at sige at function skal blive udført på server, der efter har vi import z from zod biblioteket vores serverFetch og  userCreationSchema fra schemas

- vi laver en asynkron fonction userCreationAction som indeholder (prevState, formData), prevState bliver ikke brugt til noget men er der for at det virker, formData indeholder input value fra fra vores form, vi kan ikke bruge formData med det samme side det er it iterate object for at vi kan bruge det skal vi bruge en Object.fromEntries for at gøre det til et object som ineholder vores values.

- efter det bruge vi userCreationSchema.safeParse, safeParse køre et sikkerhedstjek på vores values og bruger de regler som vi har lavet i userCreationSchema, ud fra det returnere den et object som vi laver en constant på som vi call validated.

- derefter laver vi en if for at spøgrge vis validated ikke lykkes, på ikke succes vil den bryde object op og lave et nyt object som indehold vores values og en error message, 
vi bruger z.flattenError for at returnere en simple error message, men gør det sådan her error: z.flattenError(validated.error).fieldErrors, fordi ved at add fieldErrors på error behøves vi ikke at sætte en flattenError på all voes values

- vis det ikke er nolge fejl køre vi try, i try lave vi en constant det hedder register some bliver kørt på server, register udføre en asynkron fonction sm vi er nød ti lat vente på for svar til bage fra serveren derfor er der en await, i serverFetch har vi er det object som indeholder et endpoint value som fortaler hvad url hedder som vi sender til, vi fortaler at method er POST fordi vi send noget data og en body som har validateds data.

- i tilfælde af der skulle ske en fejl på server der gøre at den ikke kan godkende dataen, har vi sat en catch (error) returnere vores values og give en error message.

- vis alt fungerer ville vores values returnere en tom string i hvert input og en message "du er bliveret opret" 

``` typescript
    "use server";

import z from "zod";
import serverFetch from "../../../library/server-fetch";
import { userCreationSchema } from "../../../library/schemas";

export default async function userCreationAction(prevState, formData) {

    const { name, email, password, passwordConfirm } = Object.fromEntries(formData);

    const validated = userCreationSchema.safeParse({ name, email, password, passwordConfirm });

    if (!validated.success) {
        return {
            name,
            email,
            password,
            passwordConfirm,
            error: z.flattenError(validated.error).fieldErrors
        };
    }

    try {
        const register = await serverFetch({
            endpoint: "/auth/register",
            method: "POST",
            body: validated.data
        })

    }
    catch (error) {
        return {
            name: validated.data.name,
            email: validated.data.email,
            password: validated.data.password,
            passwordConfirm: validated.data.passwordConfirm,
            message: "something went wrong"
        }
    }

    return {
        name: "",
        email: "",
        password: "",
        passwordConfirm: "",
        message: "du er bliveret opret  ..."
    }
}
```