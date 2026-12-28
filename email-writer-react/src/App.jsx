import { useState } from 'react';
import './App.css';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setCopied(false);
    try {
      const response = await axios.post(`${apiUrl}/api/email/generate`, {
        emailContent,
        tone
      });
      setGeneratedReply(
        typeof response.data === 'string' ? response.data : JSON.stringify(response.data)
      );
    } catch (error) {
      setError('Failed to generate email reply. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7ff 0%, #eef2f6 50%, #f8fafc 100%)',
        py: { xs: 4, sm: 6 },
        px: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      <Container maxWidth="md">
        {/* Top Center Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(90deg, #1e293b 0%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2rem', sm: '2.75rem' }
            }}
          >
            AI Email Generator
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
            Craft clear, context-aware email replies in seconds.
          </Typography>
        </Box>

        {/* Main Card */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'rgba(148, 163, 184, 0.25)',
            boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
            backgroundColor: '#ffffff'
          }}
        >
          <TextField
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            label="Original Email Content"
            placeholder="Paste the email you received here..."
            value={emailContent || ''}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{
              mb: 2.5,
              '& .MuiOutlinedInput-root': { borderRadius: 2.5 }
            }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Tone (Optional)</InputLabel>
            <Select
              value={tone || ''}
              label="Tone (Optional)"
              onChange={(e) => setTone(e.target.value)}
              sx={{ borderRadius: 2.5 }}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="casual">Casual</MenuItem>
              <MenuItem value="friendly">Friendly</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            fullWidth
            size="large"
            sx={{
              py: 1.5,
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              background: 'linear-gradient(90deg, #2563eb 0%, #4f46e5 100%)',
              boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.35)',
              '&:hover': {
                background: 'linear-gradient(90deg, #1d4ed8 0%, #4338ca 100%)',
                boxShadow: '0 6px 20px rgba(37, 99, 235, 0.45)'
              }
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Generate Reply'}
          </Button>

          {error && (
            <Alert severity="error" sx={{ mt: 2.5, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {generatedReply && (
            <Box sx={{ mt: 4 }}>
              <Divider sx={{ mb: 3 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, color: '#1e293b' }}>
                Generated Reply
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={6}
                variant="outlined"
                value={generatedReply || ''}
                inputProps={{ readOnly: true }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2.5,
                    backgroundColor: '#f8fafc'
                  }
                }}
              />

              <Button
                variant="outlined"
                sx={{
                  mt: 2,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600
                }}
                onClick={handleCopy}
              >
                {copied ? 'Copied!' : 'Copy to Clipboard'}
              </Button>
            </Box>
          )}
        </Paper>

        {/* Site Description */}
        <Box sx={{ mt: 5, textAlign: 'center', maxWidth: 640, mx: 'auto' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#334155', mb: 1 }}>
            About AI Email Generator
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            AI Email Generator helps you draft polished email responses without starting from scratch.
            Simply paste the message you received, optionally pick a tone that fits the conversation,
            and let the AI generate a ready-to-send reply powered by Spring Boot and Google Gemini.
          </Typography>
        </Box>
      </Container>

      {/* Footer with GitHub Icon */}
      <Box component="footer" sx={{ mt: 5, textAlign: 'center' }}>
        <Tooltip title="View on GitHub">
          <IconButton
            component="a"
            href="https://github.com/shlok612/ai-email-writer"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            sx={{
              color: '#334155',
              transition: 'transform 0.2s, color 0.2s',
              '&:hover': {
                color: '#0f172a',
                transform: 'translateY(-2px)',
                backgroundColor: 'rgba(15, 23, 42, 0.06)'
              }
            }}
          >
            <svg height="28" width="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}

export default App;