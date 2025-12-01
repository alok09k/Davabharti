import api from "@/lib/axios";

// OFFER MODEL
export interface Offer {
    id: string;
    code: string;
    title: string;
    description: string;
    discountType: "PERCENT" | "FLAT";
    discountValue: number;
}

// API Response for apply/remove
export interface ApplyOfferResponse {
    valid: boolean;
    offer?: Offer;
    discount?: number;
    message: string;
}
export const fetchCustomerOffersApi = async (): Promise<Offer[]> => {
    const { data } = await api.get("offer/customer");
    return data.data || [];
};

/**
 * APPLY OFFER — dummy logic only — replace when backend ready
 */
export const applyOfferApi = async (code: string): Promise<ApplyOfferResponse> => {
    await new Promise((r) => setTimeout(r, 300));

    if (code.toUpperCase() === "FIRST50") {
        return {
            valid: true,
            message: "Offer applied successfully",
            discount: 50,
            offer: {
                id: "1",
                code: "FIRST50",
                title: "50% on first order",
                description: "Valid only for first order",
                discountType: "PERCENT",
                discountValue: 50,
            },
        };
    }

    return {
        valid: false,
        message: "Invalid or expired offer",
    };
};

/**
 * REMOVE APPLIED OFFER — dummy logic
 */
export const removeAppliedOfferApi = async (): Promise<{ message: string }> => {
    await new Promise((r) => setTimeout(r, 200));

    return { message: "Offer removed successfully" };
};
