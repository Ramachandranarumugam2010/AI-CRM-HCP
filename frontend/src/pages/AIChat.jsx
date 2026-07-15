import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    Box,
    Grid,
    Paper,
    Typography,
    TextField,
    MenuItem,
    Autocomplete,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormLabel,
    Button,
    CircularProgress,
    Divider,
    Alert,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import SendIcon from "@mui/icons-material/Send";

import api from "../api/client";
import {
    updateFormField,
    submitInteractionForm,
    sendChatMessage,
} from "../features/interaction/interactionSlice";

const INTERACTION_TYPES = ["Meeting", "Call", "Visit", "Email"];
const SENTIMENTS = ["Positive", "Neutral", "Negative"];

function LogHCPInteraction() {

    const dispatch = useDispatch();

    const {
        form,
        formSaving,
        formError,
        formSuccess,
        chatMessages,
        chatLoading,
    } = useSelector((state) => state.interaction);

    const [hcps, setHcps] = useState([]);
    const [chatInput, setChatInput] = useState("");
    const chatEndRef = useRef(null);

    useEffect(() => {
        api.get("/hcps/")
            .then((res) => setHcps(res.data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatMessages, chatLoading]);

    function handleField(field, value) {
        dispatch(updateFormField({ field, value }));
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        dispatch(submitInteractionForm(form));
    }

    function handleChatSend() {
        const trimmed = chatInput.trim();
        if (!trimmed || chatLoading) return;

        dispatch(sendChatMessage(trimmed));
        setChatInput("");
    }

    function handleChatKeyDown(e) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleChatSend();
        }
    }

    return (

        <Box>

            <Typography variant="h4" fontWeight="bold" mb={3}>
                Log HCP Interaction
            </Typography>

            <Grid container spacing={3}>

                {/* ---------------- LEFT: Structured Form ---------------- */}

                <Grid size={{ xs: 12, md: 7 }}>

                    <Paper elevation={3} sx={{ p: 3 }}>

                        <Typography variant="h6" gutterBottom>
                            Interaction Details
                        </Typography>

                        {formSuccess && (
                            <Alert severity="success" sx={{ mb: 2 }}>
                                Interaction logged successfully.
                            </Alert>
                        )}

                        {formError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {formError}
                            </Alert>
                        )}

                        <form onSubmit={handleFormSubmit}>

                            <Grid container spacing={2}>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        options={hcps}
                                        getOptionLabel={(hcp) => hcp.name || ""}
                                        value={hcps.find((h) => h.name === form.hcpName) || null}
                                        onChange={(e, value) =>
                                            handleField("hcpName", value ? value.name : "")
                                        }
                                        renderInput={(params) => (
                                            <TextField {...params} label="HCP Name" placeholder="Search or select HCP..." />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        select
                                        fullWidth
                                        label="Interaction Type"
                                        value={form.interactionType}
                                        onChange={(e) => handleField("interactionType", e.target.value)}
                                    >
                                        {INTERACTION_TYPES.map((type) => (
                                            <MenuItem key={type} value={type}>{type}</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        type="date"
                                        label="Date"
                                        slotProps={{ inputLabel: { shrink: true } }}
                                        value={form.date}
                                        onChange={(e) => handleField("date", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        type="time"
                                        label="Time"
                                        slotProps={{ inputLabel: { shrink: true } }}
                                        value={form.time}
                                        onChange={(e) => handleField("time", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        label="Attendees"
                                        placeholder="Enter names or search..."
                                        value={form.attendees}
                                        onChange={(e) => handleField("attendees", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        multiline
                                        minRows={3}
                                        label="Topics Discussed"
                                        placeholder="Enter key discussion points..."
                                        value={form.topicsDiscussed}
                                        onChange={(e) => handleField("topicsDiscussed", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Materials Shared"
                                        placeholder="e.g. Brochures"
                                        value={form.materialsShared}
                                        onChange={(e) => handleField("materialsShared", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Samples Distributed"
                                        placeholder="e.g. Product X 10mg x2"
                                        value={form.samplesDistributed}
                                        onChange={(e) => handleField("samplesDistributed", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <FormLabel>Observed/Inferred HCP Sentiment</FormLabel>
                                    <RadioGroup
                                        row
                                        value={form.sentiment}
                                        onChange={(e) => handleField("sentiment", e.target.value)}
                                    >
                                        {SENTIMENTS.map((s) => (
                                            <FormControlLabel
                                                key={s}
                                                value={s}
                                                control={<Radio />}
                                                label={s}
                                            />
                                        ))}
                                    </RadioGroup>
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        multiline
                                        minRows={2}
                                        label="Outcomes"
                                        placeholder="Key outcomes or agreements..."
                                        value={form.outcomes}
                                        onChange={(e) => handleField("outcomes", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        multiline
                                        minRows={2}
                                        label="Follow-up Actions"
                                        placeholder="Enter next steps or tasks..."
                                        value={form.followUpActions}
                                        onChange={(e) => handleField("followUpActions", e.target.value)}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        disabled={formSaving || !form.hcpName}
                                        startIcon={formSaving ? <CircularProgress size={18} /> : null}
                                    >
                                        {formSaving ? "Saving..." : "Save Interaction"}
                                    </Button>
                                </Grid>

                            </Grid>

                        </form>

                    </Paper>

                </Grid>

                {/* ---------------- RIGHT: AI Chat Assistant ---------------- */}

                <Grid size={{ xs: 12, md: 5 }}>

                    <Paper
                        elevation={3}
                        sx={{
                            p: 2,
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            minHeight: 500,
                        }}
                    >

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                            <SmartToyIcon color="primary" />
                            <Typography variant="h6">AI Assistant</Typography>
                        </Box>

                        <Typography variant="body2" color="text.secondary" mb={1}>
                            Log interaction details here via chat
                        </Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Box
                            sx={{
                                flex: 1,
                                overflowY: "auto",
                                display: "flex",
                                flexDirection: "column",
                                gap: 1.5,
                                mb: 2,
                            }}
                        >

                            {chatMessages.length === 0 && (
                                <Paper
                                    variant="outlined"
                                    sx={{ p: 1.5, bgcolor: "action.hover" }}
                                >
                                    <Typography variant="body2">
                                        Log interaction details here (e.g., "Met Dr. Smith, discussed
                                        Product X efficacy, positive sentiment, shared brochure") or
                                        ask for help.
                                    </Typography>
                                </Paper>
                            )}

                            {chatMessages.map((msg, idx) => (
                                <Box
                                    key={idx}
                                    alignSelf={msg.role === "user" ? "flex-end" : "flex-start"}
                                    sx={{ maxWidth: "85%" }}
                                >
                                    <Paper
                                        variant="outlined"
                                        sx={{
                                            p: 1.5,
                                            bgcolor: msg.role === "user" ? "primary.main" : "success.light",
                                            color: msg.role === "user" ? "primary.contrastText" : "text.primary",
                                        }}
                                    >
                                        <Typography variant="body2" whiteSpace="pre-wrap">
                                            {msg.content}
                                        </Typography>
                                    </Paper>
                                </Box>
                            ))}

                            {chatLoading && (
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <CircularProgress size={16} />
                                    <Typography variant="caption" color="text.secondary">
                                        AI Assistant is thinking...
                                    </Typography>
                                </Box>
                            )}

                            <div ref={chatEndRef} />

                        </Box>

                        <Box sx={{ display: "flex", gap: 1 }}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Describe Interaction..."
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={handleChatKeyDown}
                                multiline
                                maxRows={3}
                            />
                            <Button
                                variant="contained"
                                onClick={handleChatSend}
                                disabled={chatLoading || !chatInput.trim()}
                                endIcon={<SendIcon />}
                            >
                                Log
                            </Button>
                        </Box>

                    </Paper>

                </Grid>

            </Grid>

        </Box>

    );

}

export default LogHCPInteraction;