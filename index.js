// Import libraries
import { v4 as uuidv4 } from 'uuid';
import QRCode from 'qrcode';
import fs from 'fs';

// Step 1: Generate UUID
const userUUID = uuidv4();
console.log("Generated UUID:", userUUID);

// Step 2: Create QR code data (e.g., link with UUID)
const qrData = `https://yourapp.com/user/${userUUID}`;

// Step 3: Generate QR code and save as PNG
QRCode.toFile("user_qr.png", qrData, {
  color: {
    dark: "#000000",  // QR code dots
    light: "#ffffff"  // Background
  },
}, function (err) {
  if (err) throw err;
  console.log("QR code saved as user_qr.png");
});
