import WebHeader from "@/components/layouts/WebHeader";
import WebFooter from "@/components/layouts/WebFooter";

export default function AuthLayout({children}){
    return (
        <div className="min-h-screen flex flex-col">
            <WebHeader variant={"before"} />
            <div className="flex-1 flex items-center justify-center">
                {children}
            </div>
            <WebFooter variant={"before"} />
        </div>
    );
}