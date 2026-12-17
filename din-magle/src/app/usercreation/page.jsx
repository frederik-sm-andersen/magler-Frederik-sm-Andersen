import UserCreationFrom from "../../components/forms/usercreation"
import UniBanner from "../../components/unibanner"


export default function userCreation() {
    return (
        <>
            <UniBanner uniBannerText={"Opret bruger"} backgroundImage={"img"} />

            <article className="border-[#d3dee8] border m-auto px-36 mb-16 mt-32 py-10">
                <h3 className="text-2xl py-5 text-center font-bold">Opret bruger hos Din Mægler</h3>

                <UserCreationFrom />
            </article>
        </>
    )
}