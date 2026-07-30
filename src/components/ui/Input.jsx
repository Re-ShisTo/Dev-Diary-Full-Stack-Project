import Link from "next/link";

export default function Input({type, className, label, placeHolder, fp}){
    return(
        <div className="flex flex-col gap-4 ">
            <label htmlFor={type} className="flex justify-between text-xl font-semibold text-subtitile">
                <span>{label}</span>
                <Link href={"/forgot-password"} className="text-[16px] font-medium text-[#1D4ED8]">{fp}</Link>
            </label>
            <input placeholder={placeHolder} className={className}/>
        </div>
    )
    // return(
    //     <form className="flex flex-col gap-4 w-full ">
    //         <label htmlFor={type} className="text-xl font-semibold text-subtitile">{label}</label>
    //         <input placeholder="dev@example.com" className="h-13 border bg-read-more border-border rounded-lg p-2"/>
    //         <label className=" flex justify-between">
    //             <span className="text-xl font-semibold text-subtitile">Password</span>
    //             <span className="text-[16px] font-medium text-[#1D4ED8]">Forgot Password?</span>
    //         </label>
    //         <input placeholder="Enter your password" className="h-13 border bg-read-more border-border rounded-lg p-2"/>
    //         <Button type="submit" variant="sign" className="py-3">Login</Button>
    //     </form>
    // )
}