import mongoose from 'mongoose';
import User from '../models/User.js';
import MenuItem from '../models/MenuItem.js';

const seedData = async () => {
  try {
    console.log('Starting seed check...');
    
    // Seed admin user
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      await User.create({
        name: 'MernMeals Admin',
        email: 'admin@mernmeals.com',
        password: 'admin123',
        phone: '01700000000',
        role: 'admin'
      });
      console.log('Admin user seeded: admin@mernmeals.com / admin123');
    } else {
      console.log('Admin user already exists');
    }

    // Seed menu items
    const menuCount = await MenuItem.countDocuments();
    if (menuCount === 0) {
      const menuItems = [
        // Starters
        {
          name: 'Crispy Chicken Wings',
          description: 'Golden fried chicken wings tossed in our signature spicy sauce with a side of ranch dip.',
          price: 320,
          category: 'Starters',
          image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400',
          isVegetarian: false,
          isFeatured: true,
          rating: 4.7,
          isAvailable: true
        },
        {
          name: 'Vegetable Spring Rolls',
          description: 'Crispy rolls stuffed with fresh vegetables and glass noodles, served with sweet chili sauce.',
          price: 250,
          category: 'Starters',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.3,
          isAvailable: true
        },
        {
          name: 'Classic Bruschetta',
          description: 'Toasted ciabatta topped with fresh tomatoes, basil, garlic, and extra virgin olive oil.',
          price: 280,
          category: 'Starters',
          image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.5,
          isAvailable: true
        },
        {
          name: 'Caesar Salad',
          description: 'Crisp romaine lettuce, parmesan cheese, croutons, and our house-made Caesar dressing.',
          price: 300,
          category: 'Starters',
          image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.4,
          isAvailable: true
        },

        // Main Course
        {
          name: 'Grilled Chicken Platter',
          description: 'Juicy marinated chicken breast grilled to perfection, served with mashed potatoes and seasonal vegetables.',
          price: 550,
          category: 'Main Course',
          image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400',
          isVegetarian: false,
          isFeatured: true,
          rating: 4.8,
          isAvailable: true
        },
        {
          name: 'Premium Beef Steak',
          description: 'Tender beef steak cooked to your preference, accompanied by mushroom sauce, fries, and grilled asparagus.',
          price: 850,
          category: 'Main Course',
          image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400',
          isVegetarian: false,
          isFeatured: true,
          rating: 4.9,
          isAvailable: true
        },
        {
          name: 'Pasta Alfredo',
          description: 'Creamy fettuccine pasta in a rich Alfredo sauce with grilled chicken and parmesan cheese.',
          price: 450,
          category: 'Main Course',
          image: 'https://s3.amazonaws.com/static.realcaliforniamilk.com/media/recipes_2/fettuccine-alfredo-with-creme-fraiche.jpg',
          isVegetarian: false,
          isFeatured: false,
          rating: 4.6,
          isAvailable: true
        },
        {
          name: 'Fish & Chips',
          description: 'Beer-battered cod fillets deep-fried until golden, served with thick-cut fries and tartar sauce.',
          price: 480,
          category: 'Main Course',
          image: 'https://dinnerthendessert.com/wp-content/uploads/2024/02/fish-and-chips-1x1-1.jpg',
          isVegetarian: false,
          isFeatured: false,
          rating: 4.5,
          isAvailable: true
        },

        // Burgers & Sandwiches
        {
          name: 'Classic Smash Burger',
          description: 'Double smashed beef patties with melted cheddar, lettuce, tomato, pickles, and our special sauce.',
          price: 420,
          category: 'Burgers & Sandwiches',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
          isVegetarian: false,
          isFeatured: true,
          rating: 4.8,
          isAvailable: true
        },
        {
          name: 'Grilled Chicken Sandwich',
          description: 'Grilled chicken breast with avocado, bacon, lettuce, and honey mustard on a brioche bun.',
          price: 380,
          category: 'Burgers & Sandwiches',
          image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400',
          isVegetarian: false,
          isFeatured: false,
          rating: 4.4,
          isAvailable: true
        },
        {
          name: 'Plant-Based Veggie Burger',
          description: 'House-made veggie patty with goat cheese, caramelized onions, arugula, and truffle mayo.',
          price: 350,
          category: 'Burgers & Sandwiches',
          image: 'https://www.seriouseats.com/thmb/_c-xbP-tch4dpSTxKE1zY16sHo8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20231204-SEA-VeganBurger-FredHardy-00-dbf603c78b694bfd99489b85ab44f4c4.jpg',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.2,
          isAvailable: true
        },

        // Pizza
        {
          name: 'Margherita Pizza',
          description: 'Classic wood-fired pizza with San Marzano tomato sauce, fresh mozzarella, and basil leaves.',
          price: 500,
          category: 'Pizza',
          image: 'https://www.foodandwine.com/thmb/7BpSJWDh1s-2M2ooRPHoy07apq4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/mozzarella-pizza-margherita-FT-RECIPE0621-11fa41ceb1a5465d9036a23da87dd3d4.jpg',
          isVegetarian: true,
          isFeatured: true,
          rating: 4.7,
          isAvailable: true
        },
        {
          name: 'Pepperoni Pizza',
          description: 'Loaded with spicy pepperoni, mozzarella cheese, and our signature tomato sauce on a crispy crust.',
          price: 580,
          category: 'Pizza',
          image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
          isVegetarian: false,
          isFeatured: false,
          rating: 4.6,
          isAvailable: true
        },
        {
          name: 'BBQ Chicken Pizza',
          description: 'Smoky BBQ sauce base with grilled chicken, red onions, bell peppers, and mozzarella cheese.',
          price: 620,
          category: 'Pizza',
          image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          isVegetarian: false,
          isFeatured: false,
          rating: 4.5,
          isAvailable: true
        },

        // Desserts
        {
          name: 'Chocolate Lava Cake',
          description: 'Warm chocolate cake with a molten center, served with vanilla ice cream and berry compote.',
          price: 350,
          category: 'Desserts',
          image: 'https://eightforestlane.com/wp-content/uploads/2020/02/Chocolate-Lava-Cakes_SQ-1.jpg',
          isVegetarian: true,
          isFeatured: true,
          rating: 4.9,
          isAvailable: true
        },
        {
          name: 'Classic Tiramisu',
          description: 'Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa powder.',
          price: 320,
          category: 'Desserts',
          image: 'https://www.carluccios.com/cdn/shop/articles/Tiramisu_1d9de3f3-1f3d-40c4-bcab-b1c669a7616d.jpg?v=1752744640',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.7,
          isAvailable: true
        },
        {
          name: 'Ice Cream Sundae',
          description: 'Three scoops of premium ice cream with hot fudge, whipped cream, nuts, and a cherry on top.',
          price: 280,
          category: 'Desserts',
          image: 'https://www.savoryonline.com/app/uploads/recipes/234767/ice-cream-sundaes-with-two-ingredient-hard-shell.jpg',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.3,
          isAvailable: true
        },

        // Beverages
        {
          name: 'Fresh Mojito',
          description: 'Refreshing mint and lime mojito with crushed ice, available in classic or strawberry flavor.',
          price: 220,
          category: 'Beverages',
          image: 'https://drinkdesoi.com/cdn/shop/articles/Mojito_Mocktail_2048x2048.webp?v=1737650401',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.6,
          isAvailable: true
        },
        {
          name: 'Fresh Fruit Juice',
          description: 'Freshly squeezed juice made from seasonal fruits. Choose from orange, watermelon, or mixed.',
          price: 180,
          category: 'Beverages',
          image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.4,
          isAvailable: true
        },
        {
          name: 'Cappuccino',
          description: 'Rich espresso topped with steamed milk foam, made from premium Arabica coffee beans.',
          price: 200,
          category: 'Beverages',
          image: 'https://www.chefkunalkapur.com/wp-content/uploads/2021/11/3F3A2066-copy-scaled-e1637050160918-1300x867.jpg?v=1637050104',
          isVegetarian: true,
          isFeatured: false,
          rating: 4.5,
          isAvailable: true
        }
      ];

      await MenuItem.insertMany(menuItems);
      console.log(`Menu items seeded: ${menuItems.length} items added`);
    } else {
      console.log(` Menu items already exist (${menuCount} items), skipping seed`);
    }

    console.log('Seed check complete!');
  } catch (error) {
    console.error('Seed error:', error.message);
  }
};

export default seedData;