import Link from "next/link";


export default function NotFound() {
    return (
        <div className="my-32 flex flex-col items-center">
            <div className="bg-[#162a41] py-2 px-4">
                <h2 className="text-9xl text-white font-bold ">HOV!</h2>
            </div>
            <p className="pt-10 text-2xl pb-4">Du er havnet på en side som ikke findes! </p>
            <p className="pb-10 grid grid-cols-1 text-center">Det er vi kede af! Vi har sendt en besked af sted til vores <span>internetbureau, og bedt dem se på fejlen.</span></p>
            <Link className="bg-[#162a41] py-2 px-4 text-white" href="/">Tilbage til forsiden</Link>
        </div>
    )
}