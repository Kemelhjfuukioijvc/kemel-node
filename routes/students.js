const express = require('express');
const router = express.Router();
const db = require('../config/db.config');

// Ajoute cette route ici, c'est la route pour obtenir TOUTE la liste
router.get('/', (req, res) => {
    db.query('SELECT * FROM students', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    db.query('SELECT * FROM students WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Not found' });
        res.json(results[0]);
    });
});

router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { full_name, email, age, password } = req.body;
    db.query('UPDATE students SET full_name = ?, email = ?, age = ?, password = ? WHERE id = ?', 
    [full_name, email, age, password, id], (err, result) => {
        if (err) res.status(500).send(err);
        else res.status(200).send({ message: "Update successful" });
    });
});

router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM students WHERE id = ?', [id], (err, result) => {
        if (err) res.status(500).send(err);
        else res.status(200).send({ message: "Deletion successful" });
    });
});

router.post('/', (req, res) => {
  const { full_name, email, age, password } = req.body;
  db.query('INSERT INTO students (full_name, email, age, password) VALUES (?, ?, ?, ?)', 
  [full_name, email, age, password], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, full_name, email, age });
  });
});

module.exports = router;