import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Leaf, Drumstick, Upload } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";
import { useDonations } from "@/contexts/DonationContext";

const DonatePage = () => {
  const navigate = useNavigate();
  const { addDonation } = useDonations();
  const [isVeg, setIsVeg] = useState(true);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    addDonation({
      foodName: formData.get("foodName") as string,
      description: formData.get("description") as string,
      quantity: parseInt(formData.get("quantity") as string),
      expiryHours: parseInt(formData.get("expiry") as string),
      address: formData.get("address") as string,
      isVeg: isVeg,
      imageUrl: imagePreview || "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=300&fit=crop",
    });

    toast({
      title: "Donation Listed!",
      description: "Your food donation is now available for others to accept.",
    });

    navigate("/explore");
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Add Donation</h1>
          <p className="mt-2 text-muted-foreground">Share your surplus food with the community</p>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <PlusCircle className="h-5 w-5 text-primary" />
              Donation Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="foodName">Food Name</Label>
                <Input id="foodName" name="foodName" placeholder="e.g., Homemade Pasta" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" placeholder="Describe the food..." required />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (servings)</Label>
                  <Input id="quantity" name="quantity" type="number" min="1" placeholder="4" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Time (hours)</Label>
                  <Input id="expiry" name="expiry" type="number" min="1" placeholder="6" required />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center gap-2">
                  {isVeg ? (
                    <Leaf className="h-5 w-5 text-veg" />
                  ) : (
                    <Drumstick className="h-5 w-5 text-nonveg" />
                  )}
                  <span className="font-medium">{isVeg ? "Vegetarian" : "Non-Vegetarian"}</span>
                </div>
                <Switch checked={isVeg} onCheckedChange={setIsVeg} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Food Image</Label>
                <div className="rounded-lg border-2 border-dashed p-6 text-center transition-colors hover:border-primary/50">
                  <input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <label htmlFor="image" className="cursor-pointer">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="mx-auto max-h-48 rounded-lg object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Upload className="h-8 w-8" />
                        <span className="text-sm">Click to upload food image</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Pickup Address</Label>
                <Input id="address" name="address" placeholder="Enter pickup location" required />
              </div>

              <Button type="submit" className="w-full" size="lg">
                <PlusCircle className="mr-2 h-4 w-4" />
                List Donation
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default DonatePage;
