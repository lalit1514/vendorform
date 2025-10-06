const express = require('express');
const bodyParser = require('body-parser');
const { PrismaClient } = require('@prisma/client');

const app = express();
const port = 8000;
const prisma = new PrismaClient();

// Set up middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');

// Route to display the vendor registration form
app.get('/', (req, res) => {
    res.render('vendorForm');
});

// Route to handle form submission
app.post('/register-vendor', async (req, res) => {
    try {
        const vendor = await prisma.vendor.create({
            data: {
                name: req.body.name,
                email: req.body.email,
                phone: req.body.phone,
                address: req.body.address,
                businessType: req.body.businessType,
            }
        });
        res.render('success', { vendor });
    } catch (error) {
        if (error.code === 'P2002' && error.meta?.target?.includes('email')) {
            res.render('vendorForm', { error: 'Email already exists' });
        } else {
            console.error('Error creating vendor:', error);
            res.render('vendorForm', { error: 'An error occurred while registering the vendor' });
        }
    }
});

// Route to view all vendors
app.get('/vendors', async (req, res) => {
    try {
        const vendors = await prisma.vendor.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        });
        res.render('vendors', { vendors });
    } catch (error) {
        console.error('Error fetching vendors:', error);
        res.render('vendors', { vendors: [], error: 'Failed to fetch vendors' });
    }
});

// Gracefully shut down the Prisma Client
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
