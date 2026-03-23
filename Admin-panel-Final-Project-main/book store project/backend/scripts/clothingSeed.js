import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { mongoDBURL } from '../config.js';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Author } from '../models/Author.js';
import { Book } from '../models/Book.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(mongoDBURL);
        console.log('✅ Connected to MongoDB');

        await Category.deleteMany({});
        await Author.deleteMany({});
        await Book.deleteMany({});
        console.log('🗑️  Cleared existing data (Updating to Professional Clothing Store)');

        const categoryData = [
            { name: 'Outerwear', description: 'Premium Jackets, Coats, and Blazers' },
            { name: 'Casual Wear', description: 'Everyday T-Shirts, Hoodies, and Sweatshirts' },
            { name: 'Formal Wear', description: 'Shirts, Suits, and Trousers' },
            { name: 'Bottoms', description: 'Luxury Denim, Chinos, and Shorts' },
            { name: 'Footwear', description: 'Designer Sneakers, Boots, and Loafers' },
            { name: 'Accessories', description: 'Watches, Wallets, and Belts' }
        ];

        const categories = [];
        for (const cat of categoryData) {
            const c = await Category.create(cat);
            categories.push(c);
        }

        const brandData = [
            { name: 'Aura Studio', bio: 'Minimalist luxury designed in Milan.' },
            { name: 'Noir Collective', bio: 'Avant-garde streetwear with a dark aesthetic.' },
            { name: 'Vanguard', bio: 'High-performance technical apparel.' },
            { name: 'Zenith', bio: 'Timeless classics for the modern professional.' },
            { name: 'Luxe', bio: 'The pinnacle of fine craftsmanship.' }
        ];
        const brands = await Author.insertMany(brandData);

        const clothingItems = [
            // OUTERWEAR
            {
                title: 'Urban Stealth Bomber Jacket',
                author: brands[1]._id,
                category: categories[0]._id,
                isbn: 'SKU-JKT-001',
                price: 4999,
                discount: 10,
                stock: 50,
                description: 'Full matte black technical fabric with water-resistant coating and internal utility pockets.',
                coverImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800',
                publishYear: 2024, pages: 4, bestSeller: true, featured: true
            },
            {
                title: 'Classic Camel Wool Overcoat',
                author: brands[3]._id,
                category: categories[0]._id,
                isbn: 'SKU-JKT-002',
                price: 8500,
                discount: 15,
                stock: 20,
                description: 'Premium camel hair blend overcoat with a slim silhouette and silk lining.',
                coverImage: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800',
                publishYear: 2024, pages: 3
            },
            {
                title: 'Suede Trucker Jacket',
                author: brands[0]._id,
                category: categories[0]._id,
                isbn: 'SKU-JKT-003',
                price: 12000,
                discount: 5,
                stock: 15,
                description: 'Handcrafted goat suede jacket in a rich tobacco hue. A lifetime piece.',
                coverImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800',
                publishYear: 2024, pages: 4, featured: true
            },

            // CASUAL WEAR
            {
                title: 'Heavyweight Slate Hoodie',
                author: brands[0]._id,
                category: categories[1]._id,
                isbn: 'SKU-CSL-001',
                price: 3200,
                discount: 0,
                stock: 100,
                description: '350GSM organic loopback cotton. Pre-shrunk for the perfect oversized fit.',
                coverImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800',
                publishYear: 2024, pages: 6, bestSeller: true
            },
            {
                title: 'Essential White Tee',
                author: brands[2]._id,
                category: categories[1]._id,
                isbn: 'SKU-CSL-002',
                price: 1200,
                discount: 5,
                stock: 200,
                description: 'Pima cotton essential tee. Maintains shape and color after 100 washes.',
                coverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800',
                publishYear: 2024, pages: 8
            },
            {
                title: 'Graphic Archive Sweatshirt',
                author: brands[1]._id,
                category: categories[1]._id,
                isbn: 'SKU-CSL-003',
                price: 4500,
                discount: 20,
                stock: 40,
                description: 'Vintage-wash sweatshirt featuring original artwork from the Noir Archive.',
                coverImage: 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=800',
                publishYear: 2024, pages: 5
            },

            // FORMAL WEAR
            {
                title: 'Oxford Button-Down Shirt',
                author: brands[3]._id,
                category: categories[2]._id,
                isbn: 'SKU-FRM-001',
                price: 2800,
                discount: 10,
                stock: 75,
                description: 'Fine-weave Oxford cotton with a classic button-down collar. Versatile for work or weekend.',
                coverImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800',
                publishYear: 2024, pages: 5, bestSeller: true
            },
            {
                title: 'Midnight Navy Power Suit',
                author: brands[4]._id,
                category: categories[2]._id,
                isbn: 'SKU-FRM-002',
                price: 25000,
                discount: 10,
                stock: 10,
                description: 'Super 120s Italian wool suit. Tailored to perfection for the executive presence.',
                coverImage: 'https://images.unsplash.com/photo-1594932224010-70f9064274ce?q=80&w=800',
                publishYear: 2024, pages: 2, featured: true
            },

            // BOTTOMS
            {
                title: 'Raw Selvedge Denim',
                author: brands[0]._id,
                category: categories[3]._id,
                isbn: 'SKU-BOT-001',
                price: 5500,
                discount: 0,
                stock: 60,
                description: '14oz unwashed Japanese selvedge denim. Expect unique fades over time.',
                coverImage: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800',
                publishYear: 2024, pages: 3, bestSeller: true
            },
            {
                title: 'Pleated Wool Trousers',
                author: brands[3]._id,
                category: categories[3]._id,
                isbn: 'SKU-BOT-002',
                price: 4200,
                discount: 15,
                stock: 30,
                description: 'High-waisted wool trousers with double pleats and an adjustable side tab.',
                coverImage: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800',
                publishYear: 2024, pages: 4
            },

            // FOOTWEAR
            {
                title: 'Minimalist White Trainer',
                author: brands[0]._id,
                category: categories[4]._id,
                isbn: 'SKU-FTW-001',
                price: 7500,
                discount: 0,
                stock: 45,
                description: 'Nappa leather trainers with a margom sole. The only sneaker you need.',
                coverImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800',
                publishYear: 2024, pages: 5, bestSeller: true, featured: true
            },
            {
                title: 'Chelsea Boots - Onyx',
                author: brands[1]._id,
                category: categories[4]._id,
                isbn: 'SKU-FTW-002',
                price: 9800,
                discount: 10,
                stock: 25,
                description: 'Full-grain leather Chelsea boots with a Blake-stitched leather sole.',
                coverImage: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800',
                publishYear: 2024, pages: 4
            },

            // ACCESSORIES
            {
                title: 'Heritage Chronograph',
                author: brands[4]._id,
                category: categories[5]._id,
                isbn: 'SKU-ACC-001',
                price: 18000,
                discount: 5,
                stock: 12,
                description: 'Mechanical movement watch with a 40-hour power reserve and steel mesh strap.',
                coverImage: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=800',
                publishYear: 2024, pages: 1, featured: true
            },
            {
                title: 'Full Grain Leather Wallet',
                author: brands[0]._id,
                category: categories[5]._id,
                isbn: 'SKU-ACC-002',
                price: 2400,
                discount: 0,
                stock: 150,
                description: 'Vegetable-tanned leather bifold. Slim profile with RFID protection.',
                coverImage: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800',
                publishYear: 2024, pages: 1
            }
        ];

        const products = await Book.insertMany(clothingItems);
        console.log(`🕴️ Success! Added ${products.length} High-End Apparel items.`)

        const demoUser = await User.findOne({ email: 'john@example.com' });
        if (demoUser) {
            for (let b of products) {
                if (Math.random() > 0.3) {
                    b.reviews.push({
                        user: demoUser._id,
                        rating: 5,
                        comment: 'Incredible quality and fit. Best purchase this season!'
                    });
                    b.calculateRatings();
                    await b.save();
                }
            }
        }

        console.log('\n✅ Aura Studio is now fully stocked with premium data!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error during elite stock-up:', error);
        process.exit(1);
    }
};

seedData();
