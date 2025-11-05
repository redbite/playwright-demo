import { useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Stack,
} from '@mui/material';

function App() {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchMockData = async () => {
    setLoading(true);
    setMessage(null);

    // Simulated API fetch with random 1–3 second delay
    const delay = Math.floor(Math.random() * 3000) + 100;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Pretend we fetched this from a server
    const response = { message: 'Hello from the mock API!' };
    setMessage(response.message);
    setLoading(false);
  };

  return (
    <Stack
      direction="row"
      justifyContent="center"
      alignItems="center"
    >
      <Card
        sx={{
          maxWidth: 400,
          textAlign: 'center',
          p: 2,
          boxShadow: 3,
          borderRadius: 3,
        }}
      >
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Playwright + MUI Demo
          </Typography>

          <Button
            variant="contained"
            color="primary"
            onClick={fetchMockData}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Fetch Mock Data'}
          </Button>

          <div style={{ marginTop: '1rem' }}>
            {loading && <CircularProgress size={24} />}
            {message && (
              <Typography
                variant="body1"
                data-testid="api-message"
                sx={{ marginTop: '1rem' }}
              >
                {message}
              </Typography>
            )}
          </div>
        </CardContent>
      </Card>
    </Stack>
  );
}

export default App;
