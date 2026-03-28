import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Search, ArrowRight, Utensils, Users, Clock, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const stats = [
  { icon: Utensils, value: "12,450+", label: "Meals Shared" },
  { icon: Users, value: "3,200+", label: "Active Users" },
  { icon: Clock, value: "8,100+", label: "Donations Made" },
  { icon: TrendingUp, value: "95%", label: "Positive Feedback" },
];

const steps = [
  { step: "1", title: "Share Your Food", desc: "List surplus food with details, photos, and pickup location." },
  { step: "2", title: "Discover Nearby", desc: "Browse available meals on the map or explore donation listings." },
  { step: "3", title: "Connect & Collect", desc: "Accept a donation, pick it up, and leave feedback for the donor." },
];

const Index = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-card">
                <Heart className="h-4 w-4 text-primary" />
                Community Food Sharing
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl lg:text-6xl">
                Share a Meal,{" "}
                <span className="text-gradient-primary">Share the Love</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                Connect with your community to reduce food waste and feed those in need. Share surplus food, discover nearby donations, and make a real impact.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/donate">
                  <Button size="lg" className="gap-2 shadow-hero">
                    <Utensils className="h-4 w-4" />
                    Share Food
                  </Button>
                </Link>
                <Link to="/explore">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Search className="h-4 w-4" />
                    Find Meals
                  </Button>
                </Link>
                <Link to="/map">
                  <Button size="lg" variant="outline" className="gap-2">
                    <MapPin className="h-4 w-4" />
                    View Map
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="overflow-hidden rounded-2xl shadow-hero">
                <img
                  src={heroImage}
                  alt="Community sharing a meal together"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="font-display text-2xl font-bold text-foreground md:text-3xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">How It Works</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Three simple steps to share food and make a difference in your community.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-xl border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-display text-lg font-bold text-primary-foreground">
                  {s.step}
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Ready to Make a Difference?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Join thousands of community members already sharing meals and reducing food waste.
          </p>
          <Link to="/donate">
            <Button size="lg" className="mt-8 gap-2 shadow-hero">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
