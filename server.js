import express from "express";

const app = express();

const doctors = [
  { id: 1, name: "Dr.Rezai", specialty: "heart" },
  { id: 2, name: "Dr.Ahmadi", specialty: "skin" },
];

app.get("/doctors", (req, res) => {
  res.json(doctors);
});

app.get("/doctors/:id", (req, res) => {
  const id = Number(req.params.id);
  const doctor = doctors.find((d) => d.id === id);
  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }
  res.json(doctor);
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
