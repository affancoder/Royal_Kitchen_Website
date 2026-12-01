import biryani from "../assets/food/biryani.jpg";
import biryaniCombo from "../assets/food/biryaniCombo.webp";
import burger from "../assets/food/burger.jpg";
import butterChicken from "../assets/food/butterChicken.jpg";
import cake from "../assets/food/cake.jpg";
import catering from "../assets/food/catering.jpg";
import cateringService from "../assets/food/cateringService.jpg";
import chickenbiryani from "../assets/food/chickenbiryani.jpg";
import chocolateLavaCake from "../assets/food/chocolate-lave-cake.jpg";
import creameToast from "../assets/food/creameToast.jpg";
import dalMakhni from "../assets/food/DalMakhni.jpeg";
import dumbiryani from "../assets/food/dumbiryani.jpg";
import exceptionalIngredients from "../assets/food/ExceptionalIngredients.jpeg";
import experience from "../assets/food/experience.jpeg";
import fishCurry from "../assets/food/FishCurry.jpeg";
import food from "../assets/food/food.jpeg";
import hero from "../assets/food/hero.jpeg";
import homeParty from "../assets/food/homeParty.webp";
import hospitality from "../assets/food/hospitality.jpeg";
import iceCream from "../assets/food/iceCream.jpg";
import kashmiriRogan from "../assets/food/kashmiriRogan.jpg";
import lunchCombo from "../assets/food/lunchCombo.jpg";
import meal from "../assets/food/meal.jpg";
import menu from "../assets/food/menu.jpg";
import mocktail from "../assets/food/mocktail.jpg";
import naan from "../assets/food/naan.jpg";
import paneer from "../assets/food/paneer.jpeg";
import paneerTikka from "../assets/food/paneer-tikka.jpg";
import pizza from "../assets/food/pizza.jpg";
import samosa from "../assets/food/samosa.jpg";
import snacks from "../assets/food/snacks.webp";
import tandooriChicken from "../assets/food/tandooriChicken.webp";
import vegBiryani from "../assets/food/vegBiryani.jpeg";
import vegMomo from "../assets/food/veg-momo.jpg";
import vegThali from "../assets/food/vegThali.jpg";

export const foodData = [
  {
    id: 1,
    name: "Royal Biryani",
    category: "Royale Biryani",
    image: biryani,
    type: "non-veg",
    description: "Aromatic rice layered with royal spices.",
    featured: true,
  },
  {
    id: 2,
    name: "Biryani Combo",
    category: "Royale Biryani",
    image: biryaniCombo,
    type: "non-veg",
    description: "A satisfying biryani meal combo.",
    featured: true,
  },
  {
    id: 3,
    name: "Classic Burger",
    category: "Chef Specials",
    image: burger,
    type: "non-veg",
    description: "A delicious burger with rich flavours.",
    featured: false,
  },
  {
    id: 4,
    name: "Butter Chicken",
    category: "Spicy Curries",
    image: butterChicken,
    type: "non-veg",
    description: "Tender chicken in creamy tomato gravy.",
    featured: true,
  },
  {
    id: 5,
    name: "Royal Cake",
    category: "Imperial Dessert",
    image: cake,
    type: "veg",
    description: "A delightful treat for every occasion.",
    featured: false,
  },
  {
    id: 6,
    name: "Catering",
    category: "Exquisite Catering & Platters",
    image: catering,
    type: "other",
    description: "Memorable food for grand celebrations.",
    featured: false,
  },
  {
    id: 7,
    name: "Catering Services",
    category: "Exquisite Catering & Platters",
    image: cateringService,
    type: "other",
    description: "Elegant catering for every special event.",
    featured: false,
  },
  {
    id: 8,
    name: "Chicken Biryani",
    category: "Royale Biryani",
    image: chickenbiryani,
    type: "non-veg",
    description: "Flavourful chicken with fragrant basmati rice.",
    featured: true,
  },
  {
    id: 9,
    name: "Chocolate Lava Cake",
    category: "Imperial Dessert",
    image: chocolateLavaCake,
    type: "veg",
    description: "Warm chocolate cake with a gooey centre.",
    featured: true,
  },
  {
    id: 10,
    name: "Cream Toast",
    category: "Imperial Dessert",
    image: creameToast,
    type: "veg",
    description: "Crispy toast with a creamy topping.",
    featured: false,
  },
  {
    id: 11,
    name: "Dal Makhani",
    category: "Spicy Curries",
    image: dalMakhni,
    type: "veg",
    description: "Slow-cooked lentils in creamy gravy.",
    featured: true,
  },
  {
    id: 12,
    name: "Dum Biryani",
    category: "Royale Biryani",
    image: dumbiryani,
    type: "non-veg",
    description: "Slow-cooked biryani with aromatic spices.",
    featured: true,
  },
  {
    id: 13,
    name: "Exceptional Ingredients",
    category: "Chef Specials",
    image: exceptionalIngredients,
    type: "other",
    description: "Quality ingredients for exceptional flavour.",
    featured: false,
  },
  {
    id: 14,
    name: "Royal Dining Experience",
    category: "Chef Specials",
    image: experience,
    type: "other",
    description: "Enjoy dining with royal hospitality.",
    featured: false,
  },
  {
    id: 15,
    name: "Fish Curry",
    category: "Spicy Curries",
    image: fishCurry,
    type: "non-veg",
    description: "Fish cooked in a rich, spicy gravy.",
    featured: true,
  },
  {
    id: 16,
    name: "Food Special",
    category: "Chef Specials",
    image: food,
    type: "other",
    description: "Discover our delicious culinary creations.",
    featured: false,
  },
  {
    id: 17,
    name: "Royal Kitchen",
    category: "Chef Specials",
    image: hero,
    type: "other",
    description: "Experience food crafted with royal care.",
    featured: false,
  },
  {
    id: 18,
    name: "Home Party",
    category: "Exquisite Catering & Platters",
    image: homeParty,
    type: "other",
    description: "Bring delightful catering to your home.",
    featured: false,
  },
  {
    id: 19,
    name: "Royal Hospitality",
    category: "Exquisite Catering & Platters",
    image: hospitality,
    type: "other",
    description: "Warm service for unforgettable occasions.",
    featured: false,
  },
  {
    id: 20,
    name: "Ice Cream",
    category: "Imperial Dessert",
    image: iceCream,
    type: "veg",
    description: "A cool and creamy dessert delight.",
    featured: true,
  },
  {
    id: 21,
    name: "Kashmiri Rogan Josh",
    category: "Spicy Curries",
    image: kashmiriRogan,
    type: "non-veg",
    description: "Tender meat in aromatic Kashmiri spices.",
    featured: true,
  },
  {
    id: 22,
    name: "Lunch Combo",
    category: "Chef Specials",
    image: lunchCombo,
    type: "other",
    description: "A complete and satisfying lunch option.",
    featured: true,
  },
  {
    id: 23,
    name: "Royal Meal",
    category: "Chef Specials",
    image: meal,
    type: "other",
    description: "A hearty meal made for every appetite.",
    featured: false,
  },
  {
    id: 24,
    name: "Menu Special",
    category: "Chef Specials",
    image: menu,
    type: "other",
    description: "Explore a selection of our menu favourites.",
    featured: false,
  },
  {
    id: 25,
    name: "Mocktail",
    category: "Chef Specials",
    image: mocktail,
    type: "veg",
    description: "A refreshing drink bursting with flavour.",
    featured: false,
  },
  {
    id: 26,
    name: "Naan",
    category: "Chef Specials",
    image: naan,
    type: "veg",
    description: "Soft, freshly baked Indian flatbread.",
    featured: false,
  },
  {
    id: 27,
    name: "Paneer Special",
    category: "Chef Specials",
    image: paneer,
    type: "veg",
    description: "Delicious paneer prepared with rich spices.",
    featured: true,
  },
  {
    id: 28,
    name: "Paneer Tikka",
    category: "Chef Specials",
    image: paneerTikka,
    type: "veg",
    description: "Grilled paneer with aromatic marinades.",
    featured: true,
  },
  {
    id: 29,
    name: "Pizza",
    category: "Chef Specials",
    image: pizza,
    type: "veg",
    description: "A cheesy pizza with delicious toppings.",
    featured: false,
  },
  {
    id: 30,
    name: "Samosa",
    category: "Chef Specials",
    image: samosa,
    type: "veg",
    description: "Crispy pastry filled with spiced potatoes.",
    featured: false,
  },
  {
    id: 31,
    name: "Snacks",
    category: "Chef Specials",
    image: snacks,
    type: "other",
    description: "Tasty bites for your snack cravings.",
    featured: false,
  },
  {
    id: 32,
    name: "Tandoori Chicken",
    category: "Chef Specials",
    image: tandooriChicken,
    type: "non-veg",
    description: "Smoky chicken infused with tandoori spices.",
    featured: true,
  },
  {
    id: 33,
    name: "Veg Biryani",
    category: "Royale Biryani",
    image: vegBiryani,
    type: "veg",
    description: "Fragrant rice cooked with fresh vegetables.",
    featured: true,
  },
  {
    id: 34,
    name: "Veg Momo",
    category: "Chef Specials",
    image: vegMomo,
    type: "veg",
    description: "Soft dumplings filled with seasoned vegetables.",
    featured: true,
  },
  {
    id: 35,
    name: "Veg Thali",
    category: "Chef Specials",
    image: vegThali,
    type: "veg",
    description: "A wholesome platter of vegetarian favourites.",
    featured: true,
  },
];
