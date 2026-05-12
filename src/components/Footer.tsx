import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-text text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-heading text-2xl font-semibold">
              Serenity<span className="text-primary">.</span>
            </p>
            <p className="font-body text-sm text-white/60 mt-1">
              Premium wellness & relaxation
            </p>
          </div>
          <p className="font-body text-sm text-white/60 flex items-center gap-1">
            &copy; {new Date().getFullYear()} Serenity Spa. Made with
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
            for your well-being.
          </p>
        </div>
      </div>
    </footer>
  );
}
