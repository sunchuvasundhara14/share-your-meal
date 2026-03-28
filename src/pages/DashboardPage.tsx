import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDonations } from "@/contexts/DonationContext";
import { Utensils, Users, Clock, CheckCircle, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const DashboardPage = () => {
  const { donations, feedback, deleteDonation } = useDonations();

  const handleDelete = (id: string) => {
    deleteDonation(id);
    toast({ title: "Donation Removed", description: "The donation has been deleted." });
  };

  const statCards = [
    { icon: Utensils, label: "Total Donations", value: donations.length, color: "text-primary" },
    { icon: CheckCircle, label: "Active", value: donations.filter(d => d.status === "available").length, color: "text-primary" },
    { icon: Clock, label: "Expired", value: donations.filter(d => d.status === "expired").length, color: "text-warning" },
    { icon: Users, label: "Feedback", value: feedback.length, color: "text-secondary" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Overview of your food sharing activity</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="shadow-card">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <s.icon className={`h-6 w-6 ${s.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <h2 className="mb-4 mt-10 font-display text-xl font-semibold text-foreground">Your Donations</h2>
      <div className="space-y-3">
        {donations.map((d) => (
          <Card key={d.id} className="shadow-card">
            <CardContent className="flex items-center gap-4 p-4">
              <img src={d.imageUrl} alt={d.foodName} className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1">
                <h3 className="font-medium text-card-foreground">{d.foodName}</h3>
                <p className="text-sm text-muted-foreground">{d.quantity} servings · {d.address}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                d.status === "available" ? "bg-primary/10 text-primary" :
                d.status === "accepted" ? "bg-secondary/20 text-secondary" :
                "bg-muted text-muted-foreground"
              }`}>
                {d.status}
              </span>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(d.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
