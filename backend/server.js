const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const admin = require("firebase-admin");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Firebase config
const serviceAccount = require("./firebase-key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// CREATE
app.post("/employees", async (req, res) => {
  try {
    const data = req.body;
    await db.collection("employees").doc(data.id).set(data);
    res.send({ message: "Employee added" });
  } catch (err) {
    res.status(500).send(err);
  }
});

// READ
app.get("/employees", async (req, res) => {
  const snapshot = await db.collection("employees").get();
  const employees = snapshot.docs.map(doc => doc.data());
  res.send(employees);
});
// GET BY ID   
app.get("/employees/:id", async (req, res) => {
  try {
    const doc = await db.collection("employees").doc(req.params.id).get();

    if (!doc.exists) {
      return res.status(404).send({ message: "Employee not found" });
    }

    res.send(doc.data());
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
});

// UPDATE
app.put("/employees/:id", async (req, res) => {
  try {
    await db.collection("employees").doc(req.params.id).update(req.body);
    res.send({ message: "Employee updated" });
  } catch (err) {
    res.status(500).send(err);
  }
});

// DELETE
app.delete("/employees/:id", async (req, res) => {
  try {
    await db.collection("employees").doc(req.params.id).delete();
    res.send({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));