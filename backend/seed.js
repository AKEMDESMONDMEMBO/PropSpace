const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Property = require('./models/Property');

dotenv.config();

const sampleProperties = [
  {
    title: 'Luxury Downtown Apartment',
    description: 'Modern apartment in the heart of downtown with stunning city views. Features include hardwood floors, granite countertops, and floor-to-ceiling windows.',
    price: 2500,
    location: {
      city: 'New York',
      country: 'USA'
    },
    propertyType: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
    ]
  },
  {
    title: 'Cozy Studio Near University',
    description: 'Perfect for students or young professionals. This studio is fully furnished and includes all utilities. Walking distance to campus and public transportation.',
    price: 950,
    location: {
      city: 'Boston',
      country: 'USA'
    },
    propertyType: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1502005229766-939960dc7d9b?w=800',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
    ]
  },
  {
    title: 'Spacious Family House',
    description: 'Beautiful 4-bedroom house with a large backyard. Perfect for families. Features include a modern kitchen, home office, and two-car garage.',
    price: 3500,
    location: {
      city: 'Los Angeles',
      country: 'USA'
    },
    propertyType: 'House',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800'
    ]
  },
  {
    title: 'Modern Apartment with Pool Access',
    description: 'Stylish apartment with access to community pool and fitness center. Open floor plan with updated appliances and balcony.',
    price: 1800,
    location: {
      city: 'Miami',
      country: 'USA'
    },
    propertyType: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
    ]
  },
  {
    title: 'Chic Studio in Arts District',
    description: 'Trendy studio in the vibrant arts district. Exposed brick walls, high ceilings, and lots of natural light. Walking distance to galleries and restaurants.',
    price: 1200,
    location: {
      city: 'Chicago',
      country: 'USA'
    },
    propertyType: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800'
    ]
  },
  {
    title: 'Suburban Family Home',
    description: 'Lovely 3-bedroom home in a quiet suburban neighborhood. Features a large backyard, updated kitchen, and close proximity to schools.',
    price: 2200,
    location: {
      city: 'Seattle',
      country: 'USA'
    },
    propertyType: 'House',
    images: [
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
    ]
  },
  {
    title: 'Penthouse Suite with City Views',
    description: 'Luxurious penthouse with panoramic city views. Features include a private terrace, chef\'s kitchen, and premium finishes throughout.',
    price: 5000,
    location: {
      city: 'San Francisco',
      country: 'USA'
    },
    propertyType: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ]
  },
  {
    title: 'Efficient Studio for Professionals',
    description: 'Compact but efficient studio perfect for busy professionals. Smart storage solutions, modern bathroom, and great location near business district.',
    price: 1100,
    location: {
      city: 'Denver',
      country: 'USA'
    },
    propertyType: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
      'https://images.unsplash.com/photo-1502005229766-939960dc7d9b?w=800'
    ]
  },
  {
    title: 'Victorian House with Garden',
    description: 'Charming Victorian house with original details and beautiful garden. Features include hardwood floors, crown molding, and a wrap-around porch.',
    price: 3200,
    location: {
      city: 'Portland',
      country: 'USA'
    },
    propertyType: 'House',
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'
    ]
  },
  {
    title: 'Waterfront Apartment',
    description: 'Stunning apartment right on the waterfront. Wake up to beautiful water views every day. Features include a balcony, modern kitchen, and parking.',
    price: 2800,
    location: {
      city: 'San Diego',
      country: 'USA'
    },
    propertyType: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
    ]
  },
  {
    title: 'Mountain View Retreat',
    description: 'Peaceful retreat with breathtaking mountain views. Perfect for nature lovers. Features include a fireplace, large deck, and hiking trails nearby.',
    price: 1950,
    location: {
      city: 'Asheville',
      country: 'USA'
    },
    propertyType: 'House',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
    ]
  },
  {
    title: 'Urban Loft in Historic District',
    description: 'Stunning loft conversion in a historic building. Features include original brick walls, exposed beams, and industrial-chic design.',
    price: 1650,
    location: {
      city: 'Philadelphia',
      country: 'USA'
    },
    propertyType: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ]
  },
  {
    title: 'Beachfront Studio',
    description: 'Steps from the beach, this studio offers the ultimate coastal living experience. Wake up to ocean sounds and enjoy sunset views from your balcony.',
    price: 1350,
    location: {
      city: 'Santa Barbara',
      country: 'USA'
    },
    propertyType: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'
    ]
  },
  {
    title: 'Luxury Townhouse',
    description: 'Elegant townhouse in prime location. Features include a private garden, rooftop terrace, and high-end finishes throughout.',
    price: 4200,
    location: {
      city: 'Washington DC',
      country: 'USA'
    },
    propertyType: 'House',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ]
  },
  {
    title: 'Minimalist Studio',
    description: 'Clean, minimalist studio perfect for those who appreciate simplicity. Features smart home technology, built-in storage, and excellent natural light.',
    price: 1050,
    location: {
      city: 'Austin',
      country: 'USA'
    },
    propertyType: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1502005229766-939960dc7d9b?w=800',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing properties
    await Property.deleteMany({});
    console.log('Cleared existing properties');

    // Create or get a demo user
    let demoUser = await User.findOne({ email: 'demo@propspace.com' });
    
    if (!demoUser) {
      demoUser = await User.create({
        username: 'demo_user',
        email: 'demo@propspace.com',
        password: 'demo123',
        profileName: 'Demo User',
        phone: '+1 555 0100'
      });
      console.log('Created demo user');
    } else {
      console.log('Using existing demo user');
    }

    // Add sample properties
    const propertiesWithAuthor = sampleProperties.map(property => ({
      ...property,
      author: demoUser._id
    }));

    await Property.insertMany(propertiesWithAuthor);
    console.log(`Added ${sampleProperties.length} sample properties`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
