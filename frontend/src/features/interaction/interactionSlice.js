import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/client";

const initialFormState = {
    hcpName: "",
    interactionType: "Meeting",
    date: new Date().toISOString().slice(0, 10),
    time: new Date().toTimeString().slice(0, 5),
    attendees: "",
    topicsDiscussed: "",
    materialsShared: "",
    samplesDistributed: "",
    sentiment: "Neutral",
    outcomes: "",
    followUpActions: "",
};

// Submit the structured form as a new interaction
export const submitInteractionForm = createAsyncThunk(
    "interaction/submitForm",
    async (formData, { rejectWithValue }) => {
        try {
            // Resolve HCP id by name first
            const hcpRes = await api.get("/hcps");
            const hcp = hcpRes.data.find(
                (h) => h.name.toLowerCase() === formData.hcpName.toLowerCase()
            );

            if (!hcp) {
                return rejectWithValue(`No HCP found matching "${formData.hcpName}"`);
            }

            const payload = {
                hcp_id: hcp.id,
                interaction_type: formData.interactionType,
                interaction_date: formData.date,
                notes: null,
                attendees: formData.attendees,
                topics_discussed: formData.topicsDiscussed,
                materials_shared: formData.materialsShared,
                samples_distributed: formData.samplesDistributed,
                sentiment: formData.sentiment,
                outcomes: formData.outcomes,
                follow_up_actions: formData.followUpActions,
            };

            const response = await api.post("/interactions/", payload);
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.detail || "Failed to save interaction"
            );
        }
    }
);

// Send a free-text message to the LangGraph AI assistant
export const sendChatMessage = createAsyncThunk(
    "interaction/sendChatMessage",
    async (message, { rejectWithValue }) => {
        try {
            const response = await api.post("/ai/chat", { message });
            return response.data.answer;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.detail || "AI assistant failed to respond"
            );
        }
    }
);

const interactionSlice = createSlice({
    name: "interaction",

    initialState: {
        form: initialFormState,
        chatMessages: [],
        chatLoading: false,
        formSaving: false,
        formError: null,
        formSuccess: false,
    },

    reducers: {
        updateFormField: (state, action) => {
            const { field, value } = action.payload;
            state.form[field] = value;
        },
        resetForm: (state) => {
            state.form = initialFormState;
            state.formSuccess = false;
            state.formError = null;
        },
        clearChat: (state) => {
            state.chatMessages = [];
        },
    },

    extraReducers: (builder) => {
        builder
            // --- Form submission ---
            .addCase(submitInteractionForm.pending, (state) => {
                state.formSaving = true;
                state.formError = null;
                state.formSuccess = false;
            })
            .addCase(submitInteractionForm.fulfilled, (state) => {
                state.formSaving = false;
                state.formSuccess = true;
                state.form = initialFormState;
            })
            .addCase(submitInteractionForm.rejected, (state, action) => {
                state.formSaving = false;
                state.formError = action.payload;
            })

            // --- Chat messages ---
            .addCase(sendChatMessage.pending, (state, action) => {
                state.chatLoading = true;
                state.chatMessages.push({
                    role: "user",
                    content: action.meta.arg,
                });
            })
            .addCase(sendChatMessage.fulfilled, (state, action) => {
                state.chatLoading = false;
                state.chatMessages.push({
                    role: "assistant",
                    content: action.payload,
                });
            })
            .addCase(sendChatMessage.rejected, (state, action) => {
                state.chatLoading = false;
                state.chatMessages.push({
                    role: "assistant",
                    content: `⚠️ ${action.payload}`,
                });
            });
    },
});

export const { updateFormField, resetForm, clearChat } = interactionSlice.actions;

export default interactionSlice.reducer;