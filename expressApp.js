
import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

// Initial grocery items
let items = [
    {
        id: 1,
        name: "Basmati Rice",
        category: "Grains",
        unit: "1 kg",
        price: 120,
        stock: 50
    },
    {
        id: 2,
        name: "Toor Dal",
        category: "Pulses",
        unit: "1 kg",
        price: 160,
        stock: 5
    },
    {
        id: 3,
        name: "Butter",
        category: "Dairy",
        unit: "100 g",
        price: 56,
        stock: 30
    }
];

// Q1: HTML Responses

app.get("/", (req, res) => {
    res.status(200).send(
        "<h1>Welcome to Neighbourhood Grocery Store</h1>"
    );
});

app.get("/timings", (req, res) => {
    res.status(200).send(`
        <h1>Neighbourhood Grocery Store</h1>
        <h2>Opening Hours: 9 AM - 9 PM</h2>
    `);
});

// Q2: JSON Responses

app.get("/items", (req, res) => {
    res.status(200).json(items);
});

app.get("/items/low-stock", (req, res) => {
    const lowStock = items.filter(item => item.stock < 10);
    res.status(200).json(lowStock);
});

app.get("/items/:id", (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    res.status(200).json(item);
});

// Q3: POST - Add Item

app.post("/items", (req, res) => {
    const { id, name, category, unit, price, stock } = req.body;

    if (
        !Number.isInteger(id) ||
        !name || !category || !unit ||
        typeof price !== "number" || price <= 0 ||
        typeof stock !== "number" || stock < 0
    ) {
        return res.status(400).json({
            message: "Invalid or missing fields"
        });
    }

    const exists = items.some(item => item.id === id);

    if (exists) {
        return res.status(409).json({
            message: "Item ID already exists"
        });
    }

    const newItem = {
        id, name, category, unit, price, stock
    };

    items.push(newItem);

    res.status(201).json({
        message: "Item added successfully",
        item: newItem
    });
});

// PUT - Update Item

app.put("/items/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    const updates = { ...req.body };
    delete updates.id;

    items[index] = {
        ...items[index],
        ...updates,
        id: items[index].id
    };

    res.status(200).json({
        message: "Item updated successfully",
        item: items[index]
    });
});

// DELETE - Delete Item

app.delete("/items/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    const deletedItem = items.splice(index, 1)[0];

    res.status(200).json({
        message: "Item deleted successfully",
        item: deletedItem
    });
});

// Q4: Unknown Route

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error Handling Middleware

app.use((err, req, res, next) => {
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start Server

app.listen(PORT, () => {
    console.log(
        `Express Server running at http://localhost:${PORT}`
    );
});
