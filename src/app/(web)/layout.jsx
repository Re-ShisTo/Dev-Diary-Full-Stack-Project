import WebHeader from "@/components/layouts/WebHeader";

export default function WebLayout({children}) {
  return (
      <div>
          <WebHeader/>
          <div className="max-w-7xl mx-auto">
              {children}
          </div>
      </div>
  );
}