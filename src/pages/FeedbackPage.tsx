import { useState } from "react";
import { useDonations } from "@/contexts/DonationContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, MessageSquare } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const StarRating = ({ rating, onRate }: { rating: number; onRate?: (r: number) => void }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className={`h-5 w-5 cursor-pointer transition-colors ${
          star <= rating ? "fill-warning text-warning" : "text-muted-foreground/30"
        }`}
        onClick={() => onRate?.(star)}
      />
    ))}
  </div>
);

const FeedbackPage = () => {
  const { feedback, addFeedback } = useDonations();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast({ title: "Please select a rating", variant: "destructive" });
      return;
    }
    
    addFeedback({
      rating,
      comment,
      donationFoodName: "General Experience", // Simplified for now
    });

    toast({ title: "Feedback Submitted!", description: "Thank you for your feedback." });
    setRating(0);
    setComment("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Feedback</h1>
        <p className="mt-2 text-muted-foreground">Rate your experience and read community reviews</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Submit Form */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="shadow-card">
            <CardContent className="p-6">
              <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                <MessageSquare className="h-5 w-5 text-primary" />
                Leave Feedback
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Rating</Label>
                  <StarRating rating={rating} onRate={setRating} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comment">Comment</Label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience..."
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Submit Feedback</Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Reviews */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="mb-4 font-display text-lg font-semibold">Community Reviews</h2>
          <div className="space-y-3">
            {feedback.map((f) => (
              <Card key={f.id} className="shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">{f.acceptorName}</p>
                      <p className="text-xs text-muted-foreground">on {f.donationFoodName} by {f.donorName}</p>
                    </div>
                    <StarRating rating={f.rating} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{f.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeedbackPage;
