const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend running');
});
app.get('/patient/:id', (req, res) => {

    res.json({
        patientId: req.params.id,
        medicine: "Metformin",
        dosage: "500mg"
    });

});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});