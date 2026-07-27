export default function Newsletter() {
    return (
        <section className="my-10">
            <div style={{ backgroundImage: "url('/images/NewsletterBG.svg')" }}
                 className="bg-cover bg-center bg-no-repeat w-full h-90 mx-auto rounded-4xl overflow-hidden  flex items-center justify-center">
                <div className="text-white  flex flex-col items-center justify-center">
                    <h1 className='text-4xl font-black'>Stay Ahead of the Curve</h1>
                    <p className="text-[16px] text-[#94A3B8] pt-4">Get the latest tech articles, tutorials, and development tips delivered straight to your
                        inbox every week.</p>
                    <form className="w-full flex items-center gap-2 pt-5">
                        <input type="text" placeholder="Enter your email" className="h-14 border border-author rounded-3xl w-full px-5"/>
                        <button type="submit" className="h-14 w-55 bg-primary rounded-3xl px-5 cursor-pointer">Join Newsletter</button>
                    </form>
                    <p className="text-[12px] text-subtitile pt-4">No spam, ever. Unsubscribe with one click.</p>
                </div>
            </div>
        </section>
    );
}