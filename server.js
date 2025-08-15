// server.js - Final Corrected Version

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = 3001; 

app.use(cors());


app.get('/api/download', (req, res) => {
  
  const fileSizeInBytes = 25 * 1024 * 1024;

  
  const randomData = crypto.randomBytes(fileSizeInBytes);

  
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Length', fileSizeInBytes);

  res.send(randomData);
});


// --- THIS IS THE CORRECTED SECTION ---
app.post('/api/upload', express.raw({ limit: '100mb', type: '*/*' }), (req, res) => {
 
  // We wait for the timeout to finish before sending a response.
  setTimeout(() => {
    
    res.status(200).send('Upload finished.');
  }, 2000);

});


app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});