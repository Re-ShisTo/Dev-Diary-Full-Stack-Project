import Image from "next/image";
import { IoIosArrowForward } from "react-icons/io";
import ArticleCard from "@/components/pages/home/ArticleCard";
import articles from "@/data/articles";

export default function Articles() {
    return (
        <section className="py-10">
            <div className="flex justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold">Latest Articles</h1>
                    <p className="text-[16px] text-subtitile">Discover the latest trends in software engineering</p>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold">
                    <span >View all posts</span>
                    <IoIosArrowForward />
                </div>
            </div>

            <div className="pt-6 flex items-center justify-between">
                {articles.map((e)=>{
                    return <ArticleCard key={e.title} image={e.image} title={e.title} author={e.author} date={e.date} description={e.description}/>
                })}
            </div>
        </section>
    );
}