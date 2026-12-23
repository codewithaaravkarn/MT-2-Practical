
// Select Database
use groceryDB

// Initial Setup - Run Once

db.items.insertMany([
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
        stock: 0
    },
    {
        id: 3,
        name: "Butter",
        category: "Dairy",
        unit: "100 g",
        price: 56,
        stock: 30
    },
    {
        id: 4,
        name: "Milk",
        category: "Dairy",
        unit: "1 litre",
        price: 62,
        stock: 25
    },
    {
        id: 5,
        name: "Wheat Flour",
        category: "Grains",
        unit: "5 kg",
        price: 240,
        stock: 0
    },
    {
        id: 6,
        name: "Sugar",
        category: "Staples",
        unit: "1 kg",
        price: 48,
        stock: 35
    }
]);

// Q5: New Item

db.items.insertOne({
    id: 7,
    name: "Paneer",
    category: "Dairy",
    unit: "200 g",
    price: 85,
    stock: 20
});

// Display all Dairy Items

db.items.find({
    category: "Dairy"
});

// Q6: Price Search

db.items.find(
    {
        price: {
            $gte: 50,
            $lte: 130
        }
    },
    {
        _id: 0,
        name: 1,
        price: 1
    }
);

// Q7: Available Groceries

db.items.find({
    category: {
        $in: ["Grains", "Staples"]
    },
    stock: {
        $gte: 1
    }
}).sort({
    price: 1
});

// Q8: Increase Dairy Price by 3

db.items.updateMany(
    {
        category: "Dairy"
    },
    {
        $inc: {
            price: 3
        }
    }
);

// Add Fresh Tag Without Duplicates

db.items.updateOne(
    {
        id: 4
    },
    {
        $addToSet: {
            tags: "fresh"
        }
    }
);

// Q9: End-of-Day Stock Update

db.items.bulkWrite([

    // 1. Insert item ID 8

    {
        insertOne: {
            document: {
                id: 8,
                name: "Salt",
                category: "Staples",
                unit: "1 kg",
                price: 30,
                stock: 40
            }
        }
    },

    // 2. Reduce stock of item 1 by 5

    {
        updateOne: {
            filter: { id: 1 },
            update: {
                $inc: {
                    stock: -5
                }
            }
        }
    },

    // 3. Set price of item 50 to 99

    {
        updateOne: {
            filter: { id: 50 },
            update: {
                $set: {
                    price: 99
                },
                $setOnInsert: {
                    name: "New Item",
                    category: "Staples",
                    unit: "1 kg",
                    stock: 0
                }
            },
            upsert: true
        }
    },

    // 4. Delete all zero-stock items

    {
        deleteMany: {
            filter: {
                stock: 0
            }
        }
    }

], { ordered: true });

// Display Final Items

db.items.find();
