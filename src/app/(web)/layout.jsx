import WebHeader from "@/components/layouts/WebHeader";
import WebFooter from "@/components/layouts/WebFooter";

export default function WebLayout({children}) {
  return (
      <div>
          <WebHeader/>
          <div className="mx-auto max-w-360">
              {children}
          </div>
          <WebFooter/>
      </div>
  );
}