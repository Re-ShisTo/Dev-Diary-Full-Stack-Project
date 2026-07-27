import Image from "next/image";
import { BsBoxArrowRight } from "react-icons/bs";

export default function ArticleCard({image, title, author, date, description}) {
    return (
                <div className="w-95.5 border border-[#E2E8F0] overflow-hidden rounded-tr-2xl rounded-tl-2xl">
                    <div className="relative h-52">
                        <Image src={image} alt="card" fill className="object-fill"/>
                        <span className="relative w-14 h-6 bg-primary text-white rounded-lg left-2 top-2 px-2" >React</span>
                    </div>
                    <div className="pt-4 px-6">
                        <div className="flex gap-2">
                            <span className="text-author text-[12px] font-bold">{author}</span>
                            <span className="text-date text-[12px]">{date}</span>
                        </div>
                        <h3 className="font-bold text-xl">{title}</h3>
                        <p className="text-[14px] text-detail pt-3 line-clamp-2">
                            {description}
                        </p>
                        <div className="flex items-center justify-center gap-2 h-11 rounded-lg cursor-pointer bg-read-more mt-5 mb-5 hover:border border-primary hover:text-primary">
                            <span className="text-[16px] font-bold">Read More</span>
                            <BsBoxArrowRight className="w-5 h-5"/>
                        </div>
                    </div>
                </div>
    );
}