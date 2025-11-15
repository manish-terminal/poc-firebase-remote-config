import express from 'express';
import admin from 'firebase-admin';
import fs from 'fs';
import cors from 'cors'


// Firebase Admin init
const serviceAccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const remoteConfig = admin.remoteConfig();

// Express
const app = express();
app.use(cors());
app.use(express.json());

// 1️⃣ Get Remote Config
app.get("/get-config", async (req, res) => {
  const template = await remoteConfig.getTemplate();
  res.send(template);
});

// 2️⃣ Update Remote Config
app.post("/update-config", async (req, res) => {
  const { key, value } = req.body;

  const template = await remoteConfig.getTemplate();

  template.parameters[key] = {
    defaultValue: { value },
  };

  const updated = await remoteConfig.publishTemplate(template);
  res.send({ status: "updated", version: updated.versionNumber });
});

// Run server
app.listen(3000, () => console.log("POC server running on port 3000"));
