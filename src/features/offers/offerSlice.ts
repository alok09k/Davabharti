import { createSlice } from "@reduxjs/toolkit";
import { Offer, ApplyOfferResponse } from "./offerApi";
import {
    fetchCustomerOffers,
    applyOffer,
    removeAppliedOffer,
} from "./offerThunks";

interface OfferState {
    offers: Offer[];
    appliedOffer: ApplyOfferResponse | null;
    loading: boolean;
    error?: string;
    successMessage?: string;
    showOfferModal: boolean;
}

const initialState: OfferState = {
    offers: [],
    appliedOffer: null,
    loading: false,
    showOfferModal: false,
};

const offerSlice = createSlice({
    name: "offers",
    initialState,
    reducers: {
        setShowOfferModal: (state, action) => {
            state.showOfferModal = action.payload;
        },
        clearAppliedOfferState: (state) => {
            state.appliedOffer = null;
            state.error = undefined;
            state.successMessage = undefined;
        },
    },
    extraReducers: (builder) => {
        builder
            // Load offer list
            .addCase(fetchCustomerOffers.fulfilled, (state, action) => {
                state.offers = action.payload;
            })

            // Apply Offer
            .addCase(applyOffer.pending, (state) => {
                state.loading = true;
            })
            .addCase(applyOffer.fulfilled, (state, action) => {
                state.loading = false;
                state.appliedOffer = action.payload;

                if (action.payload.valid) {
                    state.successMessage = action.payload.message;
                } else {
                    state.error = action.payload.message;
                }
            })
            .addCase(applyOffer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? "Failed to apply offer";
            })

            // Remove Offer
            .addCase(removeAppliedOffer.fulfilled, (state, action) => {
                state.appliedOffer = null;
                state.successMessage = action.payload;
            })
            .addCase(removeAppliedOffer.rejected, (state, action) => {
                state.error = action.payload ?? "Failed to remove offer";
            });
    },
});

export const { setShowOfferModal, clearAppliedOfferState } = offerSlice.actions;
export default offerSlice.reducer;
