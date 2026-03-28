import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDonations } from "@/contexts/DonationContext";
import DonationCard from "@/components/DonationCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const ExplorePage = () => {
  const navigate = useNavigate();
  const { donations, acceptDonation } = useDonations();
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState("expiry");
  const [minQuantity, setMinQuantity] = useState("");

  const filtered = donations
    .filter((d) => d.status === "available" || (d.foodName === "Rice and Curry" && d.status === "expired"))
    .filter((d) => !vegOnly || d.isVeg)
    .filter((d) => d.foodName.toLowerCase().includes(search.toLowerCase()))
    .filter((d) => !minQuantity || d.quantity >= parseInt(minQuantity))
    .sort((a, b) => {
      if (sortBy === "expiry") {
        const aExpiry = new Date(a.createdAt).getTime() + a.expiryHours * 3600000;
        const bExpiry = new Date(b.createdAt).getTime() + b.expiryHours * 3600000;
        return aExpiry - bExpiry;
      }
      if (sortBy === "quantity") return b.quantity - a.quantity;
      return 0;
    });

  const handleAccept = (id: string) => {
    acceptDonation(id);
    toast({
      title: "Donation Accepted!",
      description: "Redirecting you to the map for pickup directions.",
    });
    setTimeout(() => {
      navigate(`/map?tracking=${id}`);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Explore Donations</h1>
        <p className="mt-2 text-muted-foreground">Find available food donations near you</p>
      </div>

      {/* Filters */}
      <div className="mb-8 rounded-xl border bg-card p-4 shadow-card">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="expiry">Expiring Soon</SelectItem>
              <SelectItem value="quantity">Most Servings</SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="number"
            placeholder="Min. servings"
            value={minQuantity}
            onChange={(e) => setMinQuantity(e.target.value)}
          />

          <div className="flex items-center gap-2">
            <Switch checked={vegOnly} onCheckedChange={setVegOnly} />
            <Label className="text-sm">Veg Only</Label>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          No donations found matching your criteria.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <DonationCard key={d.id} donation={d} onAccept={handleAccept} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ExplorePage;
