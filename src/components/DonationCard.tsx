import { Donation } from "@/data/mockData";
import { useCountdown } from "@/hooks/useCountdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Users, Leaf, Drumstick } from "lucide-react";
import { motion } from "framer-motion";

interface DonationCardProps {
  donation: Donation;
  onAccept?: (id: string) => void;
  showAccept?: boolean;
}

const DonationCard = ({ donation, onAccept, showAccept = true }: DonationCardProps) => {
  const { timeLeft, isExpired, urgency } = useCountdown(donation.expiryHours, donation.createdAt);

  const urgencyColor = {
    normal: "text-primary",
    warning: "text-warning",
    danger: "text-destructive",
  }[urgency];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-xl border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={donation.imageUrl}
          alt={donation.foodName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className={donation.isVeg ? "bg-veg text-primary-foreground" : "bg-nonveg text-primary-foreground"}>
            {donation.isVeg ? <Leaf className="mr-1 h-3 w-3" /> : <Drumstick className="mr-1 h-3 w-3" />}
            {donation.isVeg ? "Veg" : "Non-Veg"}
          </Badge>
        </div>
        {isExpired && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/60">
            <span className="rounded-lg bg-destructive px-4 py-2 font-display text-lg font-bold text-destructive-foreground">
              Expired
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-card-foreground">{donation.foodName}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{donation.description}</p>

        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <span className={`flex items-center gap-1 font-medium ${urgencyColor}`}>
            <Clock className="h-3.5 w-3.5" />
            {timeLeft}
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            {donation.quantity} servings
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{donation.address}</span>
        </div>

        <div className="mt-2 text-xs text-muted-foreground">By {donation.donorName}</div>

        {showAccept && !isExpired && (
          <Button
            className="mt-4 w-full"
            onClick={() => onAccept?.(donation.id)}
          >
            Accept Donation
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default DonationCard;
