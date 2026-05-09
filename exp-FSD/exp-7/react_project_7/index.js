const express = require('express');
const app = express();
const PORT = 3000;

// JSON data-va purinjikka intha middleware thevai
app.use(express.json());

// Namma Dummy Database (RAM la irukkum)
let inventory = [
    { id: 1, name: 'Laptop', quantity: 15, price: 50000 },
    { id: 2, name: 'Wireless Mouse', quantity: 40, price: 800 }
];

// 1. GET: Motha items-um eduka
app.get('/api/items', (req, res) => {
    res.status(200).json({ message: 'Success', total: inventory.length, data: inventory });
});

// 2. GET: Oru specific item mattum eduka (id vachu)
app.get('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const item = inventory.find(i => i.id === itemId);
    
    if (!item) {
        return res.status(404).json({ message: 'Item no' });
    }
    res.status(200).json({ message: 'Item yes', data: item });
});

// 3. POST: Pudhusa oru item add panna
app.post('/api/items', (req, res) => {
    // Basic validation: Name, quantity, price illana error tharuvom
    if (!req.body.name || !req.body.quantity || !req.body.price) {
        return res.status(400).json({ message: 'Data Name, quantity, price.' });
    }

    const newItem = {
        id: inventory.length > 0 ? inventory[inventory.length - 1].id + 1 : 1, // Auto-generate ID
        name: req.body.name,
        quantity: req.body.quantity,
        price: req.body.price
    };
    
    inventory.push(newItem);
    res.status(201).json({ message: 'Super', data: newItem });
});

// 4. PUT: Irukka item-a update panna
app.put('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const itemIndex = inventory.findIndex(i => i.id === itemId);

    if (itemIndex === -1) {
        return res.status(404).json({ message: 'Update no' });
    }

    // Pudhu data iruntha update pannu, illana pazhaya data vechikko
    inventory[itemIndex].name = req.body.name || inventory[itemIndex].name;
    inventory[itemIndex].quantity = req.body.quantity || inventory[itemIndex].quantity;
    inventory[itemIndex].price = req.body.price || inventory[itemIndex].price;

    res.status(200).json({ message: 'Item update ', data: inventory[itemIndex] });
});

// 5. DELETE: Oru item-a remove panna
app.delete('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const itemIndex = inventory.findIndex(i => i.id === itemId);
    
    if (itemIndex === -1) {
        return res.status(404).json({ message: 'Delete no id' });
    }

    // Array-la irunthu antha item-a thookidrom
    inventory.splice(itemIndex, 1);
    res.status(200).json({ message: 'Item completely deleted!' });
});

// Server-a start panrom
app.listen(PORT, () => {
    console.log(`Express API Server ready  URL: http://localhost:${PORT}`);
});