import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-muted/30">
    <div className="container mx-auto px-4 py-10">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold">Share Your Meal</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Connecting communities through food sharing. Reduce waste, feed neighbors, build bonds.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-semibold">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link to="/explore" className="text-sm text-muted-foreground hover:text-primary transition-colors">Explore Donations</Link>
            <Link to="/donate" className="text-sm text-muted-foreground hover:text-primary transition-colors">Share Food</Link>
            <Link to="/map" className="text-sm text-muted-foreground hover:text-primary transition-colors">Map View</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-semibold">Community</h4>
          <div className="flex flex-col gap-2">
            <Link to="/feedback" className="text-sm text-muted-foreground hover:text-primary transition-colors">Feedback</Link>
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
        © 2026 Share Your Meal. Made with ❤️ for the community.
      </div>
    </div>
  </footer>
);

export default Footer;
