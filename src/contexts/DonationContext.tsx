import React, { createContext, useContext, useState, useEffect } from "react";
import { Donation, mockDonations, FeedbackItem, mockFeedback } from "@/data/mockData";

interface DonationContextType {
    donations: Donation[];
    feedback: FeedbackItem[];
    addDonation: (donation: Omit<Donation, "id" | "createdAt" | "status" | "lat" | "lng" | "donorName">) => void;
    acceptDonation: (id: string) => void;
    deleteDonation: (id: string) => void;
    addFeedback: (feedback: Omit<FeedbackItem, "id" | "createdAt" | "donorName" | "acceptorName">) => void;
}

const DonationContext = createContext<DonationContextType | undefined>(undefined);

export const DonationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [donations, setDonations] = useState<Donation[]>(() => {
        const saved = localStorage.getItem("share_plate_donations");
        if (!saved) return mockDonations;
        
        try {
            const parsed: Donation[] = JSON.parse(saved);
            const savedIds = new Set(parsed.map(d => d.id));
            const newMocks = mockDonations.filter(m => !savedIds.has(m.id));
            return [...parsed, ...newMocks];
        } catch (e) {
            return mockDonations;
        }
    });

    const [feedback, setFeedback] = useState<FeedbackItem[]>(() => {
        const saved = localStorage.getItem("share_plate_feedback");
        if (!saved) return mockFeedback;
        
        try {
            const parsed: FeedbackItem[] = JSON.parse(saved);
            const savedIds = new Set(parsed.map(f => f.id));
            const newMocks = mockFeedback.filter(m => !savedIds.has(m.id));
            return [...parsed, ...newMocks];
        } catch (e) {
            return mockFeedback;
        }
    });

    useEffect(() => {
        localStorage.setItem("share_plate_donations", JSON.stringify(donations));
    }, [donations]);

    useEffect(() => {
        localStorage.setItem("share_plate_feedback", JSON.stringify(feedback));
    }, [feedback]);

    const addDonation = (newDonation: Omit<Donation, "id" | "createdAt" | "status" | "lat" | "lng" | "donorName">) => {
        const isKandlakoya = newDonation.address.toLowerCase().includes("kandlakoya");
        
        const donation: Donation = {
            ...newDonation,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            status: "available",
            // Use specific coordinates for Kandlakoya or default to Central Hyderabad with a wider spread
            lat: isKandlakoya ? 17.6014 : 17.4239 + (Math.random() - 0.5) * 0.08,
            lng: isKandlakoya ? 78.4862 : 78.4738 + (Math.random() - 0.5) * 0.08,
            donorName: "Current User",
        };
        setDonations((prev) => [donation, ...prev]);
    };

    const acceptDonation = (id: string) => {
        setDonations((prev) =>
            prev.map((d) => (d.id === id ? { ...d, status: "accepted" as const } : d))
        );
    };

    const addFeedback = (newFeedback: Omit<FeedbackItem, "id" | "createdAt" | "donorName" | "acceptorName">) => {
        const item: FeedbackItem = {
            ...newFeedback,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            donorName: "John D.", // Simplified for demo
            acceptorName: "Current User",
        };
        setFeedback((prev) => [item, ...prev]);
    };

    const deleteDonation = (id: string) => {
        setDonations((prev) => prev.filter((d) => d.id !== id));
    };

    return (
        <DonationContext.Provider value={{ donations, feedback, addDonation, acceptDonation, deleteDonation, addFeedback }}>
            {children}
        </DonationContext.Provider>
    );
};

export const useDonations = () => {
    const context = useContext(DonationContext);
    if (context === undefined) {
        throw new Error("useDonations must be used within a DonationProvider");
    }
    return context;
};
