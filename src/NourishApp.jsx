import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import blackBeanTacoBowlImg from "./assets/black bean taco bowl.webp";
import chickpeaGrainBowlImg from "./assets/Chickpea-FarroGrainBowl-beauty-27930_preview_maxWidth_4000_maxHeight_4000_ppi_300_quality_100-e40b45a8518741118e8fc560da21cf8e.webp";
import chickenVeggieBowlImg from "./assets/Chicken-Veggie-Bowl-Summer-August-2025.jpg";
import enchilaSoupImg from "./assets/Creamy-chicken-enchilada-soup-2.jpg";
import salsaVerdeTacosImg from "./assets/salsa-verde-turkey-tacos_0.webp";
import greekChickpeaSaladImg from "./assets/Easy-Chopped-Chickpea-Greek-Salad-3-1064x1064.webp";
import homemadeChiliImg from "./assets/16248-easy-homemade-chili-PICS-Beauty-4x3-8b815c471f304be7b93457218ab103e1.webp";
import pulledChickenImg from "./assets/pulled-chicken-sandwiches-ft-500x500.jpg";
import chickenSaladImg from "./assets/1200-Chicken-Salad-Sandwich-SpendWithPennies-3.jpeg";
import smashedChickpeaImg from "./assets/smashed-chickpea-salad-sandwich-recipe-1.webp";
import turkeySandwichImg from "./assets/sourdough-turkey-sandwich-feature-square.jpeg";
import berryChaiaImg from "./assets/Berry-Chia-Seed-Pudding.jpg";
import eggBitesImg from "./assets/egg-bites-recipe-300x300.jpg";
import yogurtBowlImg from "./assets/yogurt bowl.jpeg";
import cerealFruitImg from "./assets/cereal and fruit.jpg";
import eggsToastImg from "./assets/eggs and toast.jpeg";
import girlDinnerImg from "./assets/girl dinner.jpg";
import cappuccinoImg from "./assets/coffee unsplash.jpg";
import vegetarianLettuceWrapsImg from "./assets/Vegetarian-Lettuce-Wraps-PF-Changs.jpg";
import stuffedShellsImg from "./assets/stuffed-shells-1.jpg";
import turkeyMeatballsImg from "./assets/Turkey-Meatballs-8-Culinary-Hill.jpg";
import tunaSaladImg from "./assets/The-Best-Tuna-Salad-Culinary-Hill-LR-12.jpg";
import cowboyCaviarImg from "./assets/Cowboy-Caviar-Recipe-Culinary-Hill-HR-04.jpg";

// ─── Recipe Data ───
const RECIPES = [
  {
    id: "d1",
    name: "No-Cook Black Bean Taco Bowls",
    mealType: "core-dinner",
    cuisine: "Mexican",
    servings: 4,
    effort: 1,
    diet: "vegetarian",
    source: "https://www.eatingwell.com/no-cook-black-bean-taco-bowls-11718893",
    image: blackBeanTacoBowlImg,
    notes: "No-cook dinner—crunchy cabbage base + lime crema. Customize toppings as you like.",
    protein: 17,
    fiber: 14,
    calories: 583,
    prepTip: "All assembly, ~15 min: whisk lime crema, toss beans, build bowls + chips.",
    ingredients: [
      "5 tablespoons sour cream",
      "⅛ teaspoon lime zest",
      "3 tablespoons lime juice, divided",
      "1 tablespoon water",
      "¼ cup extra-virgin olive oil",
      "2 scallions, thinly sliced, plus more for garnish",
      "⅛ teaspoon salt",
      "1 (15-ounce) can no-salt-added black beans, rinsed",
      "4 cups chopped romaine lettuce",
      "4 cups shredded green cabbage",
      "2 cups corn kernels (from 2 large ears)",
      "1 cup chopped drained roasted red peppers",
      "½ cup shredded Cheddar cheese",
      "¼ cup finely chopped red onion",
      "¼ cup chopped pickled jalapeños",
      "4 ounces tortilla chips"
    ],
    stepGroups: [
      {
        label: "Make Lime Crema",
        steps: [
          "Whisk the sour cream, lime zest, and 1 tablespoon of the lime juice in a small bowl until smooth.",
          "Whisk in the water until combined; set aside."
        ]
      },
      {
        label: "Make Vinaigrette + Dress Beans",
        steps: [
          "In a large bowl, whisk together the olive oil, sliced scallions, salt, and the remaining 2 tablespoons lime juice.",
          "Transfer 2 tablespoons of the dressing to a medium bowl, add the rinsed black beans, and toss to coat.",
          "Let the beans sit for 5 minutes."
        ]
      },
      {
        label: "Assemble Bowls",
        steps: [
          "Add the romaine and cabbage to the large bowl with the remaining dressing and toss well.",
          "Divide the lettuce-cabbage mixture among 4 bowls.",
          "Top each bowl with dressed beans, corn, roasted red peppers, Cheddar, red onion, and pickled jalapeños.",
          "Drizzle with lime crema, garnish with more scallions if you want, and serve with tortilla chips on the side."
        ]
      }
    ]
  },
  { id: "d2", name: "Chickpea Grain Bowl", mealType: "core-dinner", cuisine: "Mediterranean", servings: 4, effort: 1, diet: "vegetarian", source: "https://www.eatingwell.com/chickpea-grain-bowl-with-feta-tomatoes-11742803", image: chickpeaGrainBowlImg, notes: "Grain can be swapped for any preference", protein: 22, fiber: 10, calories: 380, prepTip: "Cook quinoa, toss everything together", ingredients: [
      "2 tablespoons extra-virgin olive oil",
      "1 tablespoon lemon juice",
      "1 tablespoon red-wine vinegar",
      "1 teaspoon dried oregano",
      "¼ teaspoon ground pepper",
      "⅛ teaspoon salt",
      "3 cups cooked farro",
      "1 cup rinsed no-salt-added chickpeas",
      "1 cup halved grape tomatoes",
      "1 cup diced English cucumber (about ½ cucumber)",
      "1 avocado, diced",
      "1 cup crumbled feta cheese"
    ], stepGroups: [
    {
      label: "Make Dressing",
      steps: [
        "In a small bowl, whisk together olive oil, lemon juice, red-wine vinegar, dried oregano, pepper, and salt."
      ]
    },
    {
      label: "Assemble Bowls",
      steps: [
        "Divide cooked farro among 4 bowls (about 3/4 cup per bowl).",
        "Top each bowl with chickpeas (about 1/4 cup), tomatoes (about 1/4 cup), cucumber (about 1/4 cup), avocado (about 1/4 avocado), and feta (about 1/4 cup).",
        "Drizzle each bowl with dressing (about 1 tablespoon) and serve."
      ]
    }
  ] },
 {
  id: "d3",
  name: "Grilled Chicken Summer Veggie Bowl",
  mealType: "core-dinner",
  cuisine: "American",
  servings: 2,
  effort: 2,
  diet: null,
  source: "https://styleblueprint.com/everyday/grilled-chicken-summer-veggie-bowl/",
  image: chickenVeggieBowlImg,
  calories: 765,
  protein: 46,
  fiber: 14,
  prepTip: "Make it truly low-effort: use rotisserie chicken + microwave/frozen brown rice + canned chickpeas.",
  notes: "Goat cheese optional.",
  ingredients: [
    "8 oz rotisserie chicken",
    "1.5 cups cherry tomatoes quartered",
    "1 yellow bell pepper chopped",
    "2 ears of fresh corn",
    "1/2 cup onion use red, white, or yellow",
    "1 can chickpeas GOYA are the best, hands down",
    "1 avocado",
    "2 oz goat cheese crumbled",
    "1 tbsp olive oil",
    "2 limes juiced",
    "Salt, pepper, cumin, and smoked paprika",
    "1 cup cooked brown rice I use Grain Trust, Organic Steamed Rice, Brown"
  ],
  stepGroups: [
    {
      label: "Prep",
      steps: [
        "Quarter tomatoes.",
        "Chop bell pepper and onion.",
        "Slice corn off cob.",
        "Drain chickpeas, dice avocado, juice limes."
      ]
    },
    {
      label: "Mix",
      steps: [
        "Combine vegetables, chickpeas, and avocado in a bowl.",
        "Add olive oil, lime juice, and spices. Toss well."
      ]
    },
    {
      label: "Assemble",
      steps: [
        "Add chopped rotisserie chicken.",
        "Cook brown rice.",
        "Divide rice into bowls and top with mixture.",
        "Add goat cheese if using."
      ]
    }
  ]
},
  { id: "d4", name: "Creamy Chicken Enchilada Soup", mealType: "core-dinner", cuisine: "Mexican", servings: 6, effort: 3, diet: null, source: "https://healthyfitnessmeals.com/creamy-chicken-enchilada-soup/", image: enchilaSoupImg, notes: "More effort but more servings, one pot", protein: 32, fiber: 6, calories: 380, prepTip: "One pot, ~45 min — worth it for 6 servings", ingredients: [
      "1 tablespoon Butter or Ghee, or Ghee, avocado oil also works",
      "1 Medium Onion, diced",
      "2 Celery Stalks, sliced",
      "1 Medium Carrot, thinly sliced",
      "1 Large Red Bell Pepper, diced",
      "2-3 Garlic Cloves, chopped",
      "1½ teaspoon Ground Cumin",
      "1 tablespoon Chili Powder",
      "1 teaspoon Dried Oregano",
      "15 ounces Diced fire-roasted Tomatoes, 1 can",
      "¼ Cup Tomato Paste",
      "4 Cups Low Sodium Chicken Broth",
      "14.5 ounces Red Kidney Beans, drain and rinsed, 1 can",
      "14.5 ounces Black Beans, drain and rinsed, 1 can",
      "1 Cup Fresh or Frozen Sweet Corn",
      "2 Cups Shredded Cooked Chicken",
      "1 Cup Mexican Shredded Cheese Blend, for garnishing",
      "Salt and pepper, to your taste"
    ], stepGroups: [
    {
      label: "Cook Vegetables",
      steps: [
        "Melt the butter or ghee in a large stockpot over medium-high heat.",
        "Add the onion, celery, carrot, red bell pepper, and garlic.",
        "Cook until the vegetables soften, about 5–6 minutes."
      ]
    },
    {
      label: "Simmer Soup",
      steps: [
        "Stir in the cumin, chili powder, oregano, diced tomatoes, tomato paste, and chicken broth.",
        "Season with salt and pepper to taste.",
        "Bring to a boil, then reduce heat and simmer for 10–15 minutes until the vegetables are very tender."
      ]
    },
    {
      label: "Blend and Add Ingredients",
      steps: [
        "Remove from heat and blend the soup with a hand blender until smooth and creamy.",
        "Return the soup to medium heat and add the kidney beans, black beans, corn, and shredded chicken.",
        "Stir to combine and cook for a few minutes until heated through."
      ]
    },
    {
      label: "Serve",
      steps: [
        "Ladle into bowls and top with shredded cheese or your favorite toppings.",
        "Serve warm and enjoy."
      ]
    }
  ] },
  { id: "d5", name: "Salsa Verde Turkey Tacos", mealType: "core-dinner", cuisine: "Mexican", servings: 4, effort: 2, diet: null, source: "https://www.slenderkitchen.com/recipe/salsa-verde-turkey-tacos", image: salsaVerdeTacosImg, notes: "", protein: 30, fiber: 4, calories: 350, prepTip: "Brown turkey, add salsa, ~20 min", ingredients: [
      "2 tsp olive oil",
      "1/2 onion, diced",
      "2 garlic cloves, minced",
      "1.33 lbs 99% lean ground turkey (or beef or chicken)",
      "1 tsp cumin",
      "1/2 tsp salt",
      "1/2 tsp pepper",
      "2/3 cup salsa verde (mild or spicy, plus extra for serving)"
    ], stepGroups: [
    {
      label: "Sauté Aromatics",
      steps: [
        "Heat the olive oil in a skillet over medium heat.",
        "Add the diced onion and minced garlic.",
        "Cook until softened and fragrant."
      ]
    },
    {
      label: "Cook Turkey",
      steps: [
        "Add the ground turkey, cumin, salt, and pepper.",
        "Cook for 6–7 minutes until browned and cooked through, breaking it apart as it cooks."
      ]
    },
    {
      label: "Add Salsa and Simmer",
      steps: [
        "Stir in the salsa verde.",
        "Let the mixture simmer for at least 5 minutes so the flavors combine."
      ]
    },
    {
      label: "Assemble and Serve",
      steps: [
        "Warm the tortillas.",
        "Fill with the turkey mixture and add any desired toppings.",
        "Serve immediately."
      ]
    }
  ] },
  { id: "d6", name: "Chopped Greek Chickpea Salad", mealType: "core-dinner", cuisine: "Greek", servings: 4, effort: 1, diet: "vegan", source: "https://www.ambitiouskitchen.com/the-easiest-chopped-chickpea-greek-salad/", image: greekChickpeaSaladImg, notes: "Could be a good lunch too", protein: 18, fiber: 10, calories: 340, prepTip: "Chop and toss — no cooking", ingredients: [
      "For the salad:",
      "1 (15 ounce) can of chickpeas, rinsed and drained",
      "1 red bell pepper, chopped",
      "1 yellow bell pepper, chopped",
      "1 green bell pepper, chopped",
      "¼ cup diced red onion",
      "15 grape tomatoes, halved (about 1 cup halved grape tomatoes)",
      "⅓ cup pitted kalamata olives, chopped if desired",
      "1 medium cucumber, sliced and quartered",
      "4 ounces feta cheese, crumbled or cut into 1/2 inch cubes",
      "For the dressing:",
      "2 tablespoons olive oil",
      "2 tablespoons freshly squeezed lemon juice",
      "1 cloves garlic, minced",
      "1 teaspoon dried oregano",
      "freshly ground salt and pepper, to taste"
    ], stepGroups: [
    {
      label: "Combine Salad Ingredients",
      steps: [
        "Place the chickpeas, bell peppers, red onion, tomatoes, olives, cucumber, and feta into a large bowl.",
        "Toss gently to combine."
      ]
    },
    {
      label: "Make Dressing",
      steps: [
        "In a small bowl, whisk together the olive oil, lemon juice, garlic, and oregano."
      ]
    },
    {
      label: "Toss and Season",
      steps: [
        "Pour the dressing over the salad.",
        "Toss well to combine.",
        "Taste and add salt and pepper as desired."
      ]
    },
    {
      label: "Chill or Serve",
      steps: [
        "Refrigerate for about 1 hour to marinate if desired, or serve immediately.",
        "Enjoy within 2–3 days for best freshness."
      ]
    }
  ] },
  { id: "d7", name: "Easy Homemade Chili", mealType: "core-dinner", cuisine: "American", servings: 6, effort: 3, diet: null, source: "https://www.allrecipes.com/recipe/16248/easy-homemade-chili/", image: homemadeChiliImg, notes: "More effort but more servings, one pot", protein: 30, fiber: 10, calories: 400, prepTip: "One pot, ~40 min — freezes great too", ingredients: [
      "1 pound ground beef",
      "1 onion, chopped",
      "1 (15 ounce) can tomato sauce",
      "1 (15 ounce) can kidney beans",
      "1 (14.5 ounce) can stewed tomatoes",
      "1 ½ cups water, or as needed (Optional)",
      "1 teaspoon chili powder, or more to taste",
      "1 pinch garlic powder",
      "salt and pepper to taste"
    ], stepGroups: [
    {
      label: "Cook Beef and Onion",
      steps: [
        "Place the ground beef and chopped onion in a large saucepan over medium heat.",
        "Cook and stir until the beef is browned and crumbly and the onion is tender.",
        "Drain excess grease."
      ]
    },
    {
      label: "Add Ingredients",
      steps: [
        "Stir in the tomato sauce, kidney beans, stewed tomatoes, and chili seasoning mix.",
        "Add water as needed to reach your desired consistency."
      ]
    },
    {
      label: "Simmer",
      steps: [
        "Bring the chili to a boil.",
        "Reduce the heat, cover, and simmer for about 15 minutes."
      ]
    },
    {
      label: "Serve",
      steps: [
        "Taste and adjust seasoning if needed.",
        "Serve hot with desired toppings."
      ]
    }
  ] },
  { id: "d8", name: "Pulled Chicken Sandwiches", mealType: "core-dinner", cuisine: "American", servings: 4, effort: 2, diet: null, source: "https://cookingwithkarli.com/pulled-chicken-sandwiches/", image: pulledChickenImg, notes: "", protein: 35, fiber: 3, calories: 420, prepTip: "Slow cooker or instant pot — mostly hands-off", ingredients: [
      "1 rotisserie chicken breast, or 2 cups cooked chicken",
      "1/2 cup bbq sauce",
      "1/4 cup chicken broth",
      "2 tbsp white vinegar",
      "1/2 tsp garlic powder",
      "1/2 tsp salt",
      "1/8 tsp black pepper",
      "1/4 cup brown sugar",
      "12 hawaiian rolls*",
      "3 tbsp butter",
      "3 slices cheddar cheese"
    ], stepGroups: [
    {
      label: "Heat Chicken and Sauce",
      steps: [
        "Break the rotisserie chicken into smaller portions to help it heat faster.",
        "In a large pan, add the BBQ sauce, chicken broth, white vinegar, garlic powder, salt, and pepper.",
        "Whisk to combine.",
        "Add the cooked chicken to the pan.",
        "Heat over medium-low for 5–10 minutes until the chicken is warmed through."
      ]
    },
    {
      label: "Shred and Finish Sauce",
      steps: [
        "Remove the chicken from the pan and shred with two forks.",
        "Add the brown sugar to the sauce in the pan and stir until melted and smooth.",
        "Return the shredded chicken to the pan and toss to coat in the sauce.",
        "Turn off the heat and cover to keep warm."
      ]
    },
    {
      label: "Prepare Rolls",
      steps: [
        "Cut the Hawaiian rolls in half and butter the insides.",
        "Broil the rolls open-faced until golden brown."
      ]
    },
    {
      label: "Assemble and Serve",
      steps: [
        "Evenly distribute the shredded chicken onto the bottom halves of the rolls.",
        "Top with cheddar cheese slices if desired.",
        "Place the top halves of the rolls on and serve warm."
      ]
    }
  ] },
  { id: "d9", name: "Vegetarian Lettuce Wraps", mealType: "core-dinner", cuisine: "Asian", servings: 4, effort: 2, diet: "vegetarian", source: "https://www.wellplated.com/vegetarian-lettuce-wraps/", image: vegetarianLettuceWrapsImg, notes: "Light, fresh, and endlessly customizable", protein: 20, fiber: 4, calories: 240, prepTip: "Finely chop mushrooms for the best texture.", ingredients: [
    "3 tablespoons hoisin sauce",
    "3 tablespoons reduced-sodium soy sauce",
    "2 tablespoons rice vinegar",
    "1 teaspoon sesame oil",
    "2 teaspoons canola oil or grapeseed oil",
    "1 (12- to 14-ounce) package extra-firm tofu, pressed and crumbled",
    "8 ounces baby bella (cremini) mushrooms, finely chopped",
    "1 (8-ounce) can water chestnuts, drained and finely chopped",
    "2 cloves garlic, minced",
    "1 teaspoon freshly grated ginger",
    "¼ teaspoon red pepper flakes (optional)",
    "3 green onions, finely sliced, divided",
    "Butter lettuce or romaine lettuce leaves",
  ], stepGroups: [
    { label: "Make Sauce", steps: ["In a small bowl, whisk together the hoisin sauce, soy sauce, rice vinegar, and sesame oil.", "Set aside."] },
    { label: "Cook Filling", steps: ["Heat the oil in a large skillet over medium-high heat.", "Add the crumbled tofu and cook until lightly browned.", "Add the mushrooms and cook until softened and most of the moisture has evaporated.", "Stir in the water chestnuts, garlic, ginger, red pepper flakes, and half of the green onions.", "Pour in the sauce and cook until heated through and slightly thickened."] },
    { label: "Assemble and Serve", steps: ["Spoon the filling into lettuce leaves.", "Top with remaining green onions.", "Serve immediately."] },
  ] },
  { id: "d10", name: "Stuffed Shells with Spinach & Ricotta", mealType: "core-dinner", cuisine: "Italian", servings: 4, effort: 3, diet: "vegetarian", source: "https://www.loveandlemons.com/stuffed-shells-recipe/", image: stuffedShellsImg, notes: "Great for meal prep — reheat all week", protein: 24, fiber: 4, calories: 480, prepTip: "Cook shells just under al dente so they don't tear when stuffing.", ingredients: [
    "20 jumbo pasta shells",
    "3 to 4 cups marinara sauce",
    "10 ounces fresh spinach",
    "15 ounces whole milk ricotta cheese",
    "½ cup grated pecorino or Parmesan cheese, plus more for serving",
    "2 garlic cloves, minced",
    "1 teaspoon lemon zest",
    "½ teaspoon dried oregano",
    "¼ teaspoon red pepper flakes",
    "½ teaspoon sea salt",
    "Freshly ground black pepper",
    "1 cup shredded mozzarella cheese",
    "Extra-virgin olive oil, for drizzling",
    "Fresh basil or parsley, for garnish",
  ], stepGroups: [
    { label: "Prep Spinach and Filling", steps: ["Steam the spinach until wilted.", "Transfer to a strainer and squeeze out excess moisture.", "Roughly chop the spinach.", "In a bowl, combine the ricotta, pecorino cheese, garlic, lemon zest, oregano, red pepper flakes, salt, and pepper.", "Stir in the chopped spinach to form the filling."] },
    { label: "Cook Pasta", steps: ["Bring a large pot of salted water to a boil.", "Cook the pasta shells until just shy of al dente.", "Drain and set aside."] },
    { label: "Assemble", steps: ["Preheat the oven to 400°F.", "Spread marinara sauce in the bottom of a baking dish.", "Stuff each shell with the ricotta filling and place in the dish.", "Top with more marinara sauce and sprinkle with mozzarella cheese.", "Drizzle lightly with olive oil."] },
    { label: "Bake and Serve", steps: ["Bake for about 25 to 30 minutes, until the cheese is melted and bubbling.", "Let cool slightly before serving.", "Garnish with fresh herbs and additional cheese if desired."] },
  ] },
  { id: "d11", name: "Turkey Meatballs", mealType: "core-dinner", cuisine: "Italian", servings: 7, effort: 2, diet: null, source: "https://www.culinaryhill.com/turkey-meatballs/", image: turkeyMeatballsImg, notes: "Serve with any jarred sauce and spaghetti or enjoy as a side dish.", protein: 28, fiber: 1, calories: 306, prepTip: "Use a cookie scoop for evenly sized meatballs.", ingredients: [
    "2 pounds ground turkey (93% lean)",
    "1 cup bread crumbs or panko or rolled oats",
    "2/3 cup minced onion",
    "1/2 cup minced fresh parsley",
    "2 eggs",
    "3 cloves garlic, minced",
    "2 teaspoons Worcestershire sauce",
    "1/2 teaspoon dried basil",
    "1/2 teaspoon dried oregano",
    "Salt and freshly ground black pepper, to taste",
    "1/4 cup olive oil (for cooking)",
  ], stepGroups: [
    { label: "Prep", steps: ["Preheat the oven to 400°F.", "Line a baking sheet with foil and place a wire rack on top coated with nonstick spray."] },
    { label: "Mix Meatballs", steps: ["In a large bowl, combine the ground turkey, bread crumbs, onion, parsley, eggs, garlic, Worcestershire sauce, basil, oregano, salt, and pepper.", "Mix well until evenly combined."] },
    { label: "Form", steps: ["Shape the mixture into 1-inch balls (about 48 meatballs total).", "Place the meatballs evenly on the prepared rack."] },
    { label: "Cook", steps: ["Bake for about 15–20 minutes, until browned and cooked through to an internal temperature of 165°F."] },
    { label: "Serve", steps: ["Serve warm with sauce if desired."] },
  ] },
  { id: "l1", name: "Classic Chicken Salad", mealType: "lunch", cuisine: "American", servings: 6, effort: 2, diet: null, source: "https://www.spendwithpennies.com/classic-chicken-salad-recipe/", image: chickenSaladImg, notes: "Wrap, sandwich, or with crackers", protein: 28, fiber: 2, calories: 320, ingredients: ["2 cups cooked chopped chicken or shredded chicken", "½ cup mayonnaise", "1 rib celery, diced", "1 green onion, thinly sliced", "1 teaspoon Dijon mustard", "¼ teaspoon seasoned salt, more to taste", "⅛ teaspoon black pepper, or to taste", "1 teaspoon chopped fresh dill or ¼ teaspoon dried dill, optional"], stepGroups: [
    {
      label: "Mix Ingredients",
      steps: [
        "In a medium bowl, add the cooked chopped or shredded chicken, mayonnaise, celery, green onion, Dijon mustard, salt, pepper, and dill (if using).",
        "Mix well until everything is evenly combined."
      ]
    },
    {
      label: "Season",
      steps: [
        "Taste the chicken salad.",
        "Adjust salt and pepper as needed."
      ]
    },
    {
      label: "Serve",
      steps: [
        "Serve immediately on bread, croissants, crackers, or over a bed of lettuce.",
        "Refrigerate leftovers in an airtight container."
      ]
    }
  ] },
  { id: "l2", name: "Smashed Chickpea Salad Sandwich", mealType: "lunch", cuisine: "American", servings: 4, effort: 1, diet: "vegan", source: "https://www.purewow.com/recipes/smashed-chickpea-salad-sandwich", image: smashedChickpeaImg, notes: "", protein: 18, fiber: 8, calories: 350, ingredients: ["One 15-ounce can chickpeas, rinsed and drained", "1 celery stalk, diced", "2 or 3 tablespoons mayonnaise or Greek yogurt", "1 or 2 teaspoons spicy brown mustard (or any mustard)", "Freshly squeezed lemon juice, as needed", "Kosher salt and freshly ground black pepper, to taste", "1 teaspoon crushed red pepper flakes, plus more as needed", "Pickled pepperoncini or pickled jalapeños, sliced, as needed", "Toasted sliced bread, for serving", "1 or 2 scallions, thinly sliced (or a few chives, chopped)", "Flaky salt, as needed"], stepGroups: [
    {
      label: "Smash Chickpeas",
      steps: [
        "Place the chickpeas in a bowl.",
        "Use the back of a spoon to smash about half of them, leaving some whole for texture."
      ]
    },
    {
      label: "Mix Salad",
      steps: [
        "Add the celery, mayonnaise (or yogurt), mustard, and a splash of lemon juice.",
        "Mix to combine.",
        "Season with salt and pepper to taste and adjust acidity with more lemon juice if needed."
      ]
    },
    {
      label: "Add Flavorings",
      steps: [
        "Add the crushed red pepper flakes and pepperoncini.",
        "Mix to combine and taste, adding more pepperoncini if desired."
      ]
    },
    {
      label: "Assemble and Serve",
      steps: [
        "Spoon the chickpea salad onto bread.",
        "Add any desired toppings and serve."
      ]
    }
  ] },
  { id: "l3", name: "Turkey Sandwich", mealType: "lunch", cuisine: "American", servings: 1, effort: 1, diet: null, source: "", image: turkeySandwichImg, notes: "Quick assembly", protein: null, fiber: null, calories: null, ingredients: ["deli turkey", "bread", "mustard", "lettuce", "tomato (1)"], stepGroups: [{ label: "Steps", steps: ["girl, you already know how to make this"] }] },
  { id: "l4", name: "Classic Tuna Salad Sandwich", mealType: "lunch", cuisine: "American", servings: 4, effort: 1, diet: null, source: "https://www.culinaryhill.com/classic-tuna-salad-sandwich/", image: tunaSaladImg, notes: "Eat as a sandwich or with crackers on the side.", protein: 26, fiber: 2, calories: 430, prepTip: "Drain tuna well to prevent a watery salad.", ingredients: [
    "2 (5-ounce) cans tuna packed in water, drained",
    "2 tablespoons finely chopped celery",
    "2 tablespoons finely chopped red onion",
    "1/3 cup mayonnaise",
    "1 teaspoon Dijon mustard",
    "1 teaspoon lemon juice",
    "1 tablespoon sweet pickle relish (optional)",
    "Salt and freshly ground black pepper, to taste",
    "8 slices bread",
    "Lettuce leaves, for serving (optional)",
  ], stepGroups: [
    { label: "Make Tuna Salad", steps: ["In a medium bowl, combine the drained tuna, celery, red onion, mayonnaise, Dijon mustard, lemon juice, and pickle relish if using.", "Mix until well combined.", "Season with salt and pepper to taste."] },
    { label: "Assemble Sandwiches", steps: ["Lay out the bread slices.", "Divide the tuna salad evenly among four slices.", "Add lettuce if desired.", "Place the remaining bread slices on top."] },
    { label: "Serve", steps: ["Cut sandwiches in half if desired and serve immediately."] },
  ] },
  { id: "l5", name: "Cowboy Caviar", mealType: "lunch", cuisine: "American", servings: 24, effort: 1, diet: "vegan", source: "https://www.culinaryhill.com/cowboy-caviar-recipe/", image: cowboyCaviarImg, notes: "Fresh, colorful bean salad that doubles as a dip.", protein: 4, fiber: 4, calories: 120, prepTip: "Tastes even better after chilling for a few hours.", ingredients: [
    "1/2 cup olive oil",
    "1/4 cup sugar",
    "1/4 cup white wine vinegar",
    "1 teaspoon chili powder",
    "1 teaspoon salt",
    "6 Roma tomatoes, seeded and diced",
    "1 (15-ounce) can black-eyed peas, drained and rinsed",
    "1 (15-ounce) can black beans, drained and rinsed",
    "1 (15-ounce) can sweet corn, drained (or about 3/4 cup frozen or fresh corn)",
    "1 red onion, diced",
    "1 green bell pepper, diced",
    "1 red bell pepper, diced",
    "1 cup chopped fresh cilantro",
  ], stepGroups: [
    { label: "Make Dressing", steps: ["In a small bowl, whisk together the olive oil, sugar, white wine vinegar, chili powder, and salt until combined."] },
    { label: "Combine Salad", steps: ["In a large bowl, combine the tomatoes, black-eyed peas, black beans, corn, red onion, bell peppers, and cilantro.", "Pour the dressing over the top."] },
    { label: "Mix and Chill", steps: ["Stir well to combine.", "Cover and refrigerate until ready to serve."] },
    { label: "Serve", steps: ["Serve chilled as a salad or with tortilla chips."] },
  ] },
  { id: "b1", name: "Berry Chia Seed Pudding", mealType: "breakfast", cuisine: "American", servings: 2, effort: 1, diet: "vegan", source: "https://www.theconsciousplantkitchen.com/berry-chia-seed-pudding/", image: berryChaiaImg, notes: "Easy to multiply", protein: 8, fiber: 12, calories: 250, ingredients: ["1 cup Unsweetened Vanilla Almond Milk", "¾ cup Dairy-Free Yogurt", "½ cup Chia Seeds", "4 tablespoons Maple Syrup", "¼ cup Raspberries - Frozen or fresh", "¼ cup Strawberries - Frozen or fresh", "¼ cup Blueberries - Frozen or fresh"], stepGroups: [
    { label: "Blend Base", steps: ["Add the milk, berries, sweetener, and any flavorings to a blender.", "Blend until smooth."] },
    { label: "Add Chia Seeds", steps: ["Pour the blended mixture into a bowl or container.", "Sprinkle the chia seeds on top.", "Stir well to combine."] },
    { label: "Rest and Stir", steps: ["Let the mixture sit for about 10 minutes.", "Stir again to prevent the chia seeds from clumping."] },
    { label: "Chill", steps: ["Cover and refrigerate for at least 4 hours or overnight until thickened."] },
    { label: "Serve", steps: ["Stir before serving.", "Add toppings if desired and enjoy."] },
  ] },
  { id: "b2", name: "Egg Bites", mealType: "breakfast", cuisine: "American", servings: 8, effort: 2, diet: "vegetarian", source: "https://www.loveandlemons.com/egg-bites-recipe/", image: eggBitesImg, notes: "Make ahead — no meal time work", protein: 12, fiber: 1, calories: 140, ingredients: ["Extra-virgin olive oil, for the pan", "6 large eggs", "¾ cup whole milk cottage cheese", "¼ teaspoon sea salt", "Freshly ground black pepper", "3 cups fresh spinach, 3 ounces", "½ cup diced roasted red bell pepper, about 1 pepper", "½ cup chopped green onion, about 2 green onions"], stepGroups: [
    { label: "Prep", steps: ["Preheat the oven to 350°F and grease a nonstick muffin tin with olive oil."] },
    { label: "Blend Egg Mixture", steps: ["In a blender, place the eggs, cottage cheese, salt, and several grinds of pepper.", "Blend until smooth."] },
    { label: "Prep Vegetables", steps: ["Place the spinach in a steamer basket and set over a pot filled with 1 inch of water.", "Bring the water to a simmer, cover, and steam for 1 minute, or until the spinach is wilted.", "Transfer to a strainer and squeeze out the excess water.", "Roughly chop the spinach.", "Place the spinach in a medium bowl and add the peppers and scallions.", "Toss to combine and measure ¼ cup of the mixed vegetables; set aside."] },
    { label: "Assemble", steps: ["Evenly divide the remaining veggies among the muffin cups.", "Pour a scant ¼ cup of the egg mixture over the vegetables in each well.", "Divide any remaining egg mixture evenly among the wells.", "Evenly sprinkle the reserved ¼ cup vegetables on top."] },
    { label: "Bake", steps: ["Bake for 18 to 22 minutes, or until the eggs are set.", "Let cool for 5 minutes before removing from the pan."] },
  ] },
  { id: "b3", name: "Yogurt Bowl", mealType: "breakfast", cuisine: "American", servings: 1, effort: 1, diet: "vegetarian", source: "", image: yogurtBowlImg, notes: "Quick assembly", protein: null, fiber: null, calories: null, ingredients: ["Greek yogurt (dairy-free)", "granola", "mixed berries (1 cup)", "honey"], stepGroups: [{ label: "Steps", steps: ["girl, you already know how to make this"] }] },
  { id: "b4", name: "Cereal & Fruit", mealType: "breakfast", cuisine: "American", servings: 1, effort: 1, diet: "vegan", source: "", image: cerealFruitImg, notes: "", protein: null, fiber: null, calories: null, ingredients: ["cereal", "almond milk", "banana (1)"], stepGroups: [{ label: "Steps", steps: ["girl, you already know how to make this"] }] },
  { id: "b6", name: "Fried Eggs & Toast", mealType: "breakfast", cuisine: "American", servings: 1, effort: 1, diet: "vegetarian", source: "", image: eggsToastImg, notes: "Classic go-to", protein: null, fiber: null, calories: null, ingredients: ["eggs (2)", "whole grain bread (2 slices)", "hot sauce", "butter"], stepGroups: [{ label: "Steps", steps: ["girl, you already know how to make this"] }] },
  { id: "le1", name: "Fried Eggs & Toast", mealType: "low-energy", cuisine: "American", servings: 1, effort: 1, diet: "vegetarian", source: "", image: eggsToastImg, notes: "Her go-to fallback", protein: null, fiber: null, calories: null, ingredients: ["eggs (2)", "whole grain bread (2 slices)", "hot sauce", "butter"], stepGroups: [{ label: "Steps", steps: ["girl, you already know how to make this"] }] },
  { id: "le3", name: "Girl Dinner Snack Plate", mealType: "low-energy", cuisine: "Mediterranean", servings: 1, effort: 1, diet: "vegan", source: "", image: girlDinnerImg, notes: "Quick assembly", protein: null, fiber: null, calories: null, ingredients: ["Cheese", "Sliced deli meat", "Olives", "Crackers", "Fruit"], stepGroups: [{ label: "Steps", steps: ["girl, you already know how to make this"] }] },
];

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const coreDinners = RECIPES.filter(r => r.mealType === "core-dinner");
const lunchPool = RECIPES.filter(r => r.mealType === "lunch");
const breakfastPool = RECIPES.filter(r => r.mealType === "breakfast");
const lowEnergy = RECIPES.filter(r => r.mealType === "low-energy" || r.mealType === "lunch");

// ─── Daily Quotes ───
const QUOTES = [
  "Nourishing your body is a form of self-respect.",
  "You deserve meals that leave you feeling good — physically and emotionally.",
  "Food is care. You are worth caring for.",
  "Eating well is not a punishment. It's support.",
  "Your health is a gift you're giving your future self.",
  "Every meal is a chance to take care of yourself.",
  "You're doing better than you think you are.",
  "Gentle nutrition leads to lasting change.",
  "Feeding yourself is not indulgent — it's necessary.",
  "You don't have to earn nourishment, rest, or kindness.",
  "Your body notices the care you're giving it.",
  "You're allowed to enjoy food and feel good afterward.",
  "You're allowed to want energy, strength, and ease.",
  "Taking time to eat is taking time to live.",
  "Be as kind to yourself as you are to people you love.",
  "Small choices add up to meaningful change.",
  "Consistency matters more than perfection.",
  "Progress is happening, even when it feels slow.",
  "Prioritize your wellbeing.",
  "Fueling your body is not selfish.",
  "A nourished body supports a calmer mind.",
  "You're building habits your future self will thank you for.",
  "Food can be both nourishing and enjoyable.",
  "You deserve to feel good in your body.",
  "There is no perfect way to take care of yourself — only your way.",
  "Taking care of yourself is productive.",
  "You are allowed to eat without guilt.",
  "Listening to your body is a skill you're learning.",
  "Your needs matter.",
  "Energy is something you deserve to have.",
  "Caring for yourself today makes tomorrow easier.",
  "One balanced meal is a win.",
  "You're allowed to start again at any time.",
  "Your worth is not measured by what you eat.",
  "Nourishment is not something you have to earn.",
  "Taking shortcuts that help you eat is still self-care.",
  "Healthy habits are built with compassion, not pressure.",
  "Your body is on your side.",
  "You're allowed to enjoy the process, not just the outcome.",
  "Feeding yourself regularly is a powerful act of care.",
  "Rest and nourishment work together.",
  "You are capable of change at your own pace.",
  "You deserve meals that support your life.",
  "It's okay for this to be imperfect.",
  "Every step toward caring for yourself counts.",
  "Your health journey belongs to you.",
  "You're allowed to make choices that feel good.",
  "Taking care of your body is an investment, not a chore.",
  "You are worthy of time, effort, and nourishment.",
  "You're building a life that supports you.",
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generatePlan(ratings, recentIds, skips, preferences = {}) {
  const { busyness, cuisines = [], dietary = [] } = preferences;
  const effortOk = r => busyness === "Super busy" ? r.effort < 3 : true;

  const available = coreDinners.filter(r => ratings[r.id] !== "disliked" && effortOk(r));
  const weighted = shuffle(available).sort((a, b) => {
    const s = (r) => (ratings[r.id] === "loved" ? -2 : 0) + (recentIds.includes(r.id) ? 1 : 0);
    return s(a) - s(b);
  });

  const matchesPref = (r, pref) => {
    if (pref === "Vegan") return r.diet === "vegan";
    if (pref === "Vegetarian") return r.diet === "vegetarian" || r.diet === "vegan";
    if (pref === "High Protein") return r.protein >= 30;
    return r.cuisine === pref;
  };
  const allPrefs = [...cuisines, ...dietary];

  let cook1, cook2;
  if (allPrefs.length > 0) {
    const picked = new Set();
    const prefMatches = allPrefs
      .map(pref => weighted.find(r => matchesPref(r, pref) && !picked.has(r.id)))
      .filter(Boolean)
      .map(r => { picked.add(r.id); return r; });
    if (prefMatches.length >= 2) {
      [cook1, cook2] = prefMatches;
    } else if (prefMatches.length === 1) {
      cook1 = prefMatches[0];
      cook2 = weighted.find(r => r.id !== cook1.id) || cook1;
    } else {
      cook1 = weighted[0];
      cook2 = weighted.find(r => r.id !== cook1?.id) || weighted[0];
    }
  } else {
    cook1 = weighted[0];
    cook2 = weighted.find(r => r.id !== cook1?.id) || weighted[0];
  }

  const availLunches = shuffle(lunchPool.filter(r => ratings[r.id] !== "disliked"));
  const weekLunches = availLunches.slice(0, Math.min(3, availLunches.length));

  const preferred = [0, 3];
  const availDays = DAYS.map((_, i) => i).filter(i => !skips[`${i}-dinner`]);
  let cookDays = preferred.filter(d => !skips[`${d}-dinner`]);
  if (cookDays.length < 2) {
    const extras = availDays.filter(d => !cookDays.includes(d));
    while (cookDays.length < 2 && extras.length > 0) cookDays.push(extras.shift());
  }
  cookDays = cookDays.slice(0, 2).sort((a, b) => a - b);

  let lunchIdx = 0;
  const days = DAYS.map((name, i) => {
    const lunchSkipped = !!skips[`${i}-lunch`];
    const dinnerSkipped = !!skips[`${i}-dinner`];
    const lunchRecipe = weekLunches[lunchIdx % weekLunches.length] || null;
    const lunch = lunchSkipped ? null : lunchRecipe;
    if (!lunchSkipped) lunchIdx++;

    // Always compute which dinner recipe this day maps to (for image display when skipped)
    const afterCook2 = cookDays[1] !== undefined && i > cookDays[1];
    let dinnerRecipe = afterCook2 ? cook2 : cook1;
    if (i === cookDays[0]) dinnerRecipe = cook1;
    if (i === cookDays[1]) dinnerRecipe = cook2;

    let dinner = null;
    let dinnerType = "leftover";
    if (dinnerSkipped) {
      dinnerType = "skipped";
    } else if (i === cookDays[0]) {
      dinner = cook1; dinnerType = "cook";
    } else if (i === cookDays[1]) {
      dinner = cook2; dinnerType = "cook";
    } else {
      dinner = dinnerRecipe;
      dinnerType = "leftover";
    }

    return { day: name, dayIdx: i, lunch, lunchRecipe, dinner, dinnerRecipe, dinnerType, breakfast: null, cookNum: i === cookDays[0] ? 1 : i === cookDays[1] ? 2 : 0 };
  });

  return { cook1, cook2, weekLunches, days, cookDays };
}

function normalizeIngredientKey(ing) {
  return ing
    .toLowerCase()
    .replace(/\(.*?\)/g, "")                           // remove parenthetical notes
    .replace(/^[\d\s\/⅛¼⅓½⅔¾]+/, "")                 // strip leading numbers and fractions
    .replace(/^(one|two|three|four|five|six)\s+/i, "") // strip written-out numbers
    .replace(/^(cups?|tablespoons?|tbsps?|teaspoons?|tsps?|ounces?|oz|pounds?|lbs?|cloves?|cans?|jars?|packages?|pkgs?|slices?|stalks?|ribs?|heads?|bunches?|sprigs?|handfuls?|scoops?|dashes?|pinches?)\s+/i, "") // strip leading unit
    .replace(/^(of|a|an)\s+/i, "")                    // strip leading articles
    .replace(/,.*$/, "")                               // strip everything after a comma (prep notes)
    .replace(/\s+/g, " ")
    .trim();
}

function buildGroceryList(plan, breakfastAssignments, skips) {
  const map = {};
  const added = new Set(); // track recipe ids already added to avoid duplicate counting
  const add = (recipe, label) => {
    if (!recipe) return;
    recipe.ingredients.forEach(ing => {
      const key = normalizeIngredientKey(ing);
      if (!map[key]) map[key] = { name: ing, sources: new Set() };
      map[key].sources.add(label);
    });
  };
  // Walk each day and only include meals that are actually active
  plan.days.forEach((d, i) => {
    const lunchSkipped = !!skips[`${i}-lunch`];
    const dinnerSkipped = !!skips[`${i}-dinner`];
    // Dinner — only if not skipped, and deduplicate (leftovers share the same recipe)
    if (!dinnerSkipped && d.dinner && !added.has(d.dinner.id)) {
      add(d.dinner, d.dinner.name);
      added.add(d.dinner.id);
    }
    // Lunch — only if not skipped, and deduplicate
    if (!lunchSkipped && d.lunch && !added.has(d.lunch.id)) {
      add(d.lunch, d.lunch.name);
      added.add(d.lunch.id);
    }
  });
  // Breakfasts — deduplicate
  Object.values(breakfastAssignments).forEach(b => {
    if (b && !added.has(b.id)) {
      add(b, b.name);
      added.add(b.id);
    }
  });
  return Object.values(map).map(item => ({ ...item, sources: [...item.sources] }));
}

function getSection(ingredient) {
  const i = ingredient.toLowerCase();
  if (/chicken|turkey|beef|ground/.test(i)) return "Protein";
  if (/bread|buns|tortilla|pita|wrap/.test(i)) return "Bakery";
  if (/beans|tomato|corn|enchilada|sauce|salsa|olive|broth/.test(i)) return "Canned & Jarred";
  if (/lettuce|greens|spinach|avocado|zucchini|bell pepper|cucumber|onion|garlic|celery|carrot|tomato|lime|lemon|banana|berr|cilantro|romaine/.test(i)) return "Produce";
  if (/yogurt|feta|cheese|butter|milk|egg/.test(i)) return "Dairy & Alternatives";
  if (/quinoa|chia|cereal|granola|oat/.test(i)) return "Grains & Dry Goods";
  if (/oil|vinegar|mustard|mayo|honey|maple|hot sauce|cumin|chili|oregano|pepper|salt|peanut butter|jam|dressing|bbq/.test(i)) return "Pantry";
  if (/chip|cracker|pickle/.test(i)) return "Snacks & Extras";
  if (/hummus|coleslaw|rotisserie/.test(i)) return "Deli & Prepared";
  return "Other";
}

// ─── Placeholder Images ───
const getRecipeColor = (cuisine) => {
  const colors = {
    "Mexican": { bg: "linear-gradient(135deg, #FFE5B4 0%, #FFD4A3 100%)", emoji: "🌮" },
    "Mediterranean": { bg: "linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)", emoji: "🥗" },
    "Greek": { bg: "linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)", emoji: "🥒" },
    "American": { bg: "linear-gradient(135deg, #FCE4EC 0%, #F8BBD0 100%)", emoji: "🍔" },
  };
  return colors[cuisine] || { bg: "linear-gradient(135deg, #F5F5F5 0%, #E8E8E8 100%)", emoji: "🍽️" };
};

// ─── Icons ───
const X = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const Check = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>;
const Refresh = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>;
const Swap = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>;
const Plus = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const Utensils = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>;
const ThumbDown = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>;
const ChevronDown = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>;
const ChevronUp = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="18 15 12 9 6 15"/></svg>;

// Effort indicator: filled dots with label
const EffortBadge = ({ level }) => {
  const labels = ["", "Easy", "Medium", "Involved"];
  const colors = ["", "#6B8F5B", "#B08D57", "#A0695C"];
  const bgColors = ["", "#EDF2EA", "#F5F0E8", "#F5EDEA"];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: bgColors[level], color: colors[level],
      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: "0.2px",
    }}>
      <span style={{ display: "flex", gap: 2 }}>
        {[1,2,3].map(i => (
          <span key={i} style={{
            width: 6, height: 6, borderRadius: "50%",
            background: i <= level ? colors[level] : "rgba(0,0,0,0.1)",
          }} />
        ))}
      </span>
      {labels[level]}
    </span>
  );
};

// Diet tag icons (small SVGs inside colored circles)
const VeganIcon = () => (
  <span style={{ fontSize: 11, fontWeight: 700, lineHeight: 1 }}>V</span>
);
const VegIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>
);
const ProteinIcon = () => (
  <span style={{ fontSize: 10, lineHeight: 1 }}>🥩</span>
);

const DietTags = ({ recipe }) => {
  if (!recipe) return null;
  const tags = [];
  if (recipe.diet === "vegan") tags.push({ key: "vegan", label: "Vegan", color: "#D4A500", bg: "#FFFAEB", icon: <VeganIcon /> });
  else if (recipe.diet === "vegetarian") tags.push({ key: "veg", label: "Vegetarian", color: "#22863A", bg: "#E6F3E6", icon: <VegIcon /> });
  if (recipe.protein >= 30) tags.push({ key: "protein", label: "High protein", color: "#DC3545", bg: "#FDE8E9", icon: <ProteinIcon /> });
  if (tags.length === 0) return null;
  return (
    <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
      {tags.map(t => (
        <span key={t.key} title={t.label} style={{
          width: 20, height: 20, borderRadius: "50%", background: t.bg,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          color: t.color, flexShrink: 0,
        }}>{t.icon}</span>
      ))}
    </span>
  );
};

// ─── Styles ───
const c = {
  bg: "#FAFAF8", card: "#FFFFFF", border: "#E5E5E0", borderLight: "#EFEFEB",
  text: "#1A1A1A", textSec: "#6B6B65", textTer: "#A3A39D",
  accent: "#B8A9D4", accentBg: "#F4F1FA", accentLight: "#EDE8F5",
  warm: "#8B7355", warmBg: "#F5F0EB",
  tag: "#E8E8E3", tagText: "#555550",
};

const pillStyle = (bg = c.tag, color = c.tagText) => ({
  background: bg, color, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500,
  letterSpacing: "0.2px", whiteSpace: "nowrap",
});

const btnStyle = (variant = "outline") => ({
  background: variant === "primary" ? c.accent : variant === "ghost" ? "transparent" : variant === "danger" ? "#fff" : c.card,
  color: variant === "primary" ? "#fff" : variant === "danger" ? "#C0564B" : c.textSec,
  border: variant === "ghost" ? "none" : variant === "primary" ? "none" : variant === "danger" ? "1px solid #E0C0BC" : `1px solid ${c.border}`,
  borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 500,
  cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
});

// ─── App ───
export default function NourishApp() {
  const [ratings, setRatings] = useState({});
  const [recentIds, setRecentIds] = useState([]);
  const [skips, setSkips] = useState({});
  const [plan, setPlan] = useState(null);
  const [breakfasts, setBreakfasts] = useState({});
  const [defaultBreakfast, setDefaultBreakfast] = useState(null); // auto-fill breakfast
  const [checked, setChecked] = useState({});
  const [view, setView] = useState("plan");
  const [modal, setModal] = useState(null);
  const [undo, setUndo] = useState(null);
  const [expanded, setExpanded] = useState({}); // which day cards are expanded
  const [confirmRegen, setConfirmRegen] = useState(false);
  const [walkthrough, setWalkthrough] = useState(null); // { recipeId, currentStep } for cooking mode
  const [openMenu, setOpenMenu] = useState(null); // key of the currently open three-dot menu
  const [showIntakeForm, setShowIntakeForm] = useState(false);
  const [weeklyIntake, setWeeklyIntake] = useState({ busyness: null, cuisines: [], dietary: [] });
  const todayRef = useRef(null);

  const today = new Date().getDay();
  const [quoteIndex, setQuoteIndex] = useState(today % QUOTES.length);
  const todayQuote = QUOTES[quoteIndex];

  // On first load, expand today + generate plan + show intake form
  useEffect(() => {
    setPlan(generatePlan(ratings, recentIds, skips));
    setExpanded(Object.fromEntries(DAYS.map((_, i) => [i, true])));
    setShowIntakeForm(true);
  }, []);


  // Compute effective breakfasts: user assignments override default
  const effectiveBreakfasts = useMemo(() => {
    const result = {};
    if (defaultBreakfast) {
      for (let i = 0; i < 7; i++) result[i] = defaultBreakfast;
    }
    // User-specific overrides take precedence
    Object.entries(breakfasts).forEach(([k, v]) => {
      if (v === null) delete result[k]; // explicit removal
      else result[k] = v;
    });
    return result;
  }, [breakfasts, defaultBreakfast]);

  const regen = useCallback(() => {
    // Track current recipes as recent before generating new plan
    if (plan) setRecentIds(prev => [...new Set([...prev, plan.cook1?.id, plan.cook2?.id].filter(Boolean))].slice(-8));
    setPlan(generatePlan(ratings, recentIds, skips, weeklyIntake));
    setChecked({}); setConfirmRegen(false);
    setExpanded(Object.fromEntries(DAYS.map((_, i) => [i, true])));
    setQuoteIndex(prev => (prev + 1) % QUOTES.length);
  }, [ratings, recentIds, skips, today, plan, weeklyIntake]);

  const toggleSkip = useCallback((dayIdx, meal) => {
    const key = `${dayIdx}-${meal}`;
    const isSkipping = !skips[key];
    const next = { ...skips, [key]: isSkipping };
    setSkips(next);
    if (meal === "lunch") {
      // Surgical update — only change this day's lunch, leave everything else alone
      setPlan(prev => {
        if (!prev) return prev;
        const newDays = prev.days.map((d, i) => {
          if (i !== dayIdx) return d;
          return { ...d, lunch: isSkipping ? null : d.lunchRecipe };
        });
        return { ...prev, days: newDays };
      });
    } else {
      setPlan(generatePlan(ratings, recentIds, next));
    }
    setChecked({});
  }, [skips, ratings, recentIds]);

  const swapDinner = useCallback((dayIdx, recipe) => {
    if (!plan) return;
    const newPlan = { ...plan, days: plan.days.map(d => ({ ...d })) };
    const cookNum = plan.days[dayIdx].cookNum;
    if (cookNum === 1) newPlan.cook1 = recipe;
    if (cookNum === 2) newPlan.cook2 = recipe;
    newPlan.days.forEach((d, i) => {
      if (d.dinnerType === "cook" && d.cookNum === cookNum) d.dinner = recipe;
      if (d.dinnerType === "leftover") {
        const afterCook2 = plan.cookDays[1] !== undefined && i > plan.cookDays[1];
        if (cookNum === 2 ? afterCook2 : !afterCook2) d.dinner = recipe;
      }
    });
    setPlan(newPlan); setModal(null); setChecked({});
  }, [plan]);

  const swapLunch = useCallback((dayIdx, recipe) => {
    if (!plan) return;
    const newPlan = { ...plan, days: plan.days.map(d => ({ ...d })) };
    newPlan.days[dayIdx] = { ...newPlan.days[dayIdx], lunch: recipe };
    const lunches = new Set(newPlan.weekLunches.map(l => l.id));
    lunches.add(recipe.id);
    newPlan.weekLunches = [...new Set([...newPlan.weekLunches, recipe])];
    setPlan(newPlan); setModal(null); setChecked({});
  }, [plan]);

  const assignBreakfast = useCallback((dayIdx, recipe) => {
    setBreakfasts(prev => ({ ...prev, [dayIdx]: recipe }));
    setModal(null);
  }, []);

  const removeBreakfast = useCallback((dayIdx) => {
    setBreakfasts(prev => ({ ...prev, [dayIdx]: null }));
  }, []);

  const rate = useCallback((id, val) => {
    setRatings(prev => ({ ...prev, [id]: prev[id] === val ? null : val }));
  }, []);

  const toggleDay = useCallback((i) => {
    setExpanded(prev => ({ ...prev, [i]: !prev[i] }));
  }, []);

  const groceries = useMemo(() => plan ? buildGroceryList(plan, effectiveBreakfasts, skips) : [], [plan, effectiveBreakfasts, skips]);
  const grouped = useMemo(() => {
    const g = {};
    groceries.forEach(item => { const s = getSection(item.name); (g[s] = g[s] || []).push(item); });
    return g;
  }, [groceries]);

  if (!plan) return null;

  // ─── Modal wrapper ───
  const Modal = ({ children, onClose }) => (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: c.bg, borderRadius: 14, padding: 24, maxWidth: 440, width: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
        {children}
      </div>
    </div>
  );

  const ModalHead = ({ title, sub, onClose }) => (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sub ? 2 : 16 }}>
        <h3 style={{ fontSize: 18, fontWeight: 600, color: c.text, margin: 0 }}>{title}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: c.textTer, padding: 4 }}><X /></button>
      </div>
      {sub && <p style={{ color: c.textSec, fontSize: 14, margin: "0 0 16px" }}>{sub}</p>}
    </>
  );

  // ─── Meal slot ───
  const MealSlot = ({ label, recipe, skipped, onView, onSwap, onSkip, muted, sub, onTired, menuKey }) => (
    <div style={{ display: "flex", alignItems: "center", padding: "7px 0", gap: 8 }}>
      <span style={{ fontSize: 11, fontWeight: 600, color: c.textTer, textTransform: "uppercase", letterSpacing: "0.3px", width: 52, flexShrink: 0 }}>{label}</span>
      {skipped ? (
        <span style={{ flex: 1, fontSize: 13, color: c.textTer, fontStyle: "italic" }}>Skipping</span>
      ) : (
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span onClick={onView} style={{
              fontSize: 14, fontWeight: 500, color: muted ? c.textSec : c.text,
              cursor: onView ? "pointer" : "default",
            }}>{recipe?.name || "—"}</span>
            <DietTags recipe={recipe} />
          </div>
          {sub && <div style={{ fontSize: 11, color: c.textTer, marginTop: 1 }}>{sub}</div>}
        </div>
      )}
      <div style={{ display: "flex", gap: 4, flexShrink: 0, alignItems: "center" }}>
        {!skipped && recipe && (
          <button
            onClick={() => setModal({ type: "recipe", data: recipe })}
            style={{ ...btnStyle("primary"), padding: "3px 10px", fontSize: 11 }}
          >
            View
          </button>
        )}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setOpenMenu(openMenu === menuKey ? null : menuKey)}
            style={{ ...btnStyle("ghost"), padding: "3px 7px", fontSize: 15, color: c.textTer, lineHeight: 1 }}
          >
            ···
          </button>
          {openMenu === menuKey && (
            <div style={{
              position: "absolute", right: 0, top: "calc(100% + 4px)", zIndex: 100,
              background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
              boxShadow: "0 4px 16px rgba(0,0,0,0.10)", minWidth: 150, padding: "4px 0",
            }}>
              {!skipped && onSwap && (
                <button onClick={() => { onSwap(); setOpenMenu(null); }} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 14px", fontSize: 13, color: c.text, background: "none", border: "none", cursor: "pointer" }}>
                  Swap recipe
                </button>
              )}
              <button onClick={() => { onSkip(); setOpenMenu(null); }} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 14px", fontSize: 13, color: c.text, background: "none", border: "none", cursor: "pointer" }}>
                {skipped ? "Undo skip" : "Skip"}
              </button>
              {!skipped && onTired && (
                <button onClick={() => { onTired(); setOpenMenu(null); }} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 14px", fontSize: 13, color: c.text, background: "none", border: "none", cursor: "pointer" }}>
                  Too tired to cook…
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ─── Quick rate component (inline, post-approval) ───
  const QuickRate = ({ recipe }) => {
    if (!recipe) return null;
    const cur = ratings[recipe.id];
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
        <span style={{ fontSize: 11, color: c.textTer, marginRight: 4 }}>How was it?</span>
        {[["loved", "\u2764\ufe0f"], ["okay", "\ud83d\udc4d"], ["disliked", "\ud83d\udc4e"]].map(([val, emoji]) => (
          <button key={val} onClick={() => rate(recipe.id, val)} style={{
            background: cur === val ? c.accentBg : "transparent",
            border: cur === val ? `1.5px solid ${c.border}` : "1px solid transparent",
            borderRadius: 6, padding: "2px 6px", cursor: "pointer", fontSize: 14,
            opacity: cur && cur !== val ? 0.3 : 1,
            transition: "all 0.15s",
          }}>{emoji}</button>
        ))}
      </div>
    );
  };

  // ─── Day card summary for collapsed state ───
  const daySummary = (day, i) => {
    const bfast = effectiveBreakfasts[i];
    const lunchSkipped = !!skips[`${i}-lunch`];
    const dinnerSkipped = !!skips[`${i}-dinner`];
    const parts = [];
    if (bfast) parts.push(bfast.name);
    if (!lunchSkipped && day.lunch) parts.push(day.lunch.name);
    else if (lunchSkipped) parts.push("skip");
    if (!dinnerSkipped && day.dinner) parts.push(day.dinner.name);
    else if (dinnerSkipped) parts.push("skip");
    return parts.join("  ·  ");
  };

  return (
    <div style={{ background: c.bg, fontFamily: "'Inter', 'Helvetica Neue', -apple-system, sans-serif", minHeight: "100vh" }}>
      {/* Sticky headers */}
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: c.bg }}>
        {/* Quote Header */}
        <div style={{ padding: "16px 20px", background: c.accent, borderBottom: `1px solid ${c.border}` }}>
          <p style={{ fontSize: 14, color: "#fff", margin: 0, lineHeight: 1.5, fontStyle: "italic", textAlign: "center" }}>
            ✨ {todayQuote}
          </p>
        </div>

        {/* App Header */}
        <div style={{ padding: "28px 20px 18px", borderBottom: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", background: c.bg }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: c.text, letterSpacing: "-0.3px", margin: 0 }}>Saron's Meal Planner</h1>
            <p style={{ fontSize: 13, color: c.textTer, margin: "4px 0 0", letterSpacing: "0.1px" }}>Your week, handled.</p>
          </div>
          <button onClick={() => setConfirmRegen(true)} style={btnStyle()}><Refresh /> New weekly plan</button>
        </div>

        {/* Nav */}
        <div style={{ display: "flex", borderBottom: `1px solid ${c.border}`, background: c.bg }}>
          {[["plan", "This Week"], ["grocery", "Grocery List"]].map(([k, label]) => (
            <button key={k} onClick={() => setView(k)} style={{
              flex: 1, padding: "11px 16px", background: "none", border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: view === k ? 600 : 400, color: view === k ? c.text : c.textTer,
              borderBottom: view === k ? `2px solid ${c.accent}` : "2px solid transparent",
            }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: 20, maxWidth: 560, margin: "0 auto", width: "100%" }}>

        {/* ═══ PLAN VIEW ═══ */}
        {view === "plan" && (
          <>
            {/* Default breakfast setting */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8, marginBottom: 16,
              padding: "10px 14px", background: c.card, border: `1px solid ${c.borderLight}`, borderRadius: 10,
            }}>
              <span style={{ fontSize: 12, color: c.textSec, fontWeight: 500, whiteSpace: "nowrap" }}>Default breakfast:</span>
              {defaultBreakfast ? (
                <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
                  <span style={{ fontSize: 13, color: c.text }}>{defaultBreakfast.name}</span>
                  <button onClick={() => { setDefaultBreakfast(null); setBreakfasts({}); }} style={{ ...btnStyle("ghost"), padding: "2px 6px", fontSize: 11, color: c.textTer }}><X /></button>
                </div>
              ) : (
                <button onClick={() => setModal({ type: "setDefaultBreakfast" })} style={{ ...btnStyle("ghost"), padding: "2px 8px", fontSize: 12, color: c.textTer, gap: 3 }}>
                  <Plus /> Set a go-to
                </button>
              )}
              <span style={{ fontSize: 11, color: c.textTer }}>auto-fills all days</span>
            </div>

            {/* Day cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {plan.days.map((day, i) => {
                const isCook = day.dinnerType === "cook";
                const isEasy = day.dinnerType === "easy";
                const isToday = i === today;
                const bfast = effectiveBreakfasts[i];
                const isUserBreakfast = breakfasts[i] !== undefined; // explicit user choice for this day
                const lunchSkipped = !!skips[`${i}-lunch`];
                const dinnerSkipped = !!skips[`${i}-dinner`];
                const isExpanded = !!expanded[i];

                return (
                  <div key={i} ref={isToday ? todayRef : null} style={{
                    background: c.card,
                    border: `1px solid ${c.border}`,
                    borderRadius: 12,
                    position: "relative",
                    zIndex: [`${i}-lunch`, `${i}-dinner`, `${i}-bfast`].includes(openMenu) ? 200 : 1,
                  }}>
                    {/* Day header — always visible, clickable to expand/collapse */}
                    <div
                      onClick={() => toggleDay(i)}
                      style={{
                        display: "flex", alignItems: "center", gap: 8, padding: "12px 14px",
                        cursor: "pointer", userSelect: "none",
                        borderBottom: isExpanded ? `1px solid ${c.borderLight}` : "none",
                      }}
                    >
                      <span style={{ fontSize: 14, fontWeight: 600, color: c.text }}>{day.day}</span>
                      {isToday && <span style={{ fontSize: 11, color: c.textTer, fontWeight: 500, letterSpacing: "0.2px" }}>today</span>}
                      {isCook && !dinnerSkipped && (
                        <span style={{ ...pillStyle(c.warmBg, c.warm), display: "flex", alignItems: "center", gap: 3 }}>
                          <Utensils /> Cook day
                        </span>
                      )}
                      {isEasy && !dinnerSkipped && (
                        <span style={pillStyle("#EDF2EA", "#6B8F5B")}>Easy swap</span>
                      )}
                      <span style={{ flex: 1 }} />
                      <span style={{ color: c.textTer, display: "flex", alignItems: "center" }}>
                        {isExpanded ? <ChevronUp /> : <ChevronDown />}
                      </span>
                    </div>

                    {/* Collapsed summary */}
                    {!isExpanded && (
                      <div onClick={() => toggleDay(i)} style={{
                        padding: "8px 14px 10px", cursor: "pointer",
                        fontSize: 12, color: c.textSec, lineHeight: 1.4,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}>
                        {daySummary(day, i)}
                      </div>
                    )}

                    {/* Expanded content */}
                    {isExpanded && (
                      <div style={{ padding: "8px 14px 12px" }}>
                        {/* Recipe images — always 3 slots: breakfast, lunch, dinner */}
                        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                          {/* Breakfast — recipe image if set, cappuccino otherwise */}
                          <div
                            onClick={bfast ? () => setModal({ type: "recipe", data: bfast }) : () => setModal({ type: "pickBreakfast", data: i })}
                            style={{ flex: 1, aspectRatio: "1 / 1", borderRadius: 8, overflow: "hidden", cursor: "pointer" }}
                          >
                            <img src={bfast?.image ?? cappuccinoImg} alt="Breakfast" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          </div>
                          {/* Lunch */}
                          {(() => {
                            const displayLunch = day.lunchRecipe;
                            const { bg: lbg, emoji: lemoji } = displayLunch ? getRecipeColor(displayLunch.cuisine) : { bg: c.borderLight, emoji: "🍽️" };
                            return (
                              <div onClick={() => !lunchSkipped && day.lunch && setModal({ type: "recipe", data: day.lunch })} style={{ flex: 1, aspectRatio: "1 / 1", borderRadius: 8, overflow: "hidden", background: lbg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", cursor: !lunchSkipped && day.lunch ? "pointer" : "default" }}>
                                {displayLunch?.image
                                  ? <img src={displayLunch.image} alt={displayLunch.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                  : <span style={{ fontSize: 40, opacity: 0.3 }}>{lemoji}</span>}
                                {lunchSkipped && displayLunch?.image && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />}
                              </div>
                            );
                          })()}
                          {/* Dinner */}
                          {(() => {
                            const displayDinner = day.dinnerRecipe;
                            const { bg: dbg, emoji: demoji } = displayDinner ? getRecipeColor(displayDinner.cuisine) : { bg: c.borderLight, emoji: "🍽️" };
                            return (
                              <div onClick={() => !dinnerSkipped && day.dinner && setModal({ type: "recipe", data: day.dinner })} style={{ flex: 1, aspectRatio: "1 / 1", borderRadius: 8, overflow: "hidden", background: dbg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", cursor: !dinnerSkipped && day.dinner ? "pointer" : "default" }}>
                                {displayDinner?.image
                                  ? <img src={displayDinner.image} alt={displayDinner.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                  : <span style={{ fontSize: 40, opacity: 0.3 }}>{demoji}</span>}
                                {dinnerSkipped && displayDinner?.image && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />}
                              </div>
                            );
                          })()}
                        </div>

                        {/* Breakfast slot */}
                        <div style={{ display: "flex", alignItems: "center", padding: "5px 0", gap: 8 }}>
                          <span style={{ fontSize: 11, fontWeight: 600, color: c.textTer, textTransform: "uppercase", letterSpacing: "0.3px", width: 52, flexShrink: 0 }}>Brkfst</span>
                          {bfast ? (
                            <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 5 }}>
                              <span onClick={() => setModal({ type: "recipe", data: bfast })} style={{ fontSize: 14, fontWeight: 500, color: c.text, cursor: "pointer" }}>{bfast.name}</span>
                              <DietTags recipe={bfast} />
                            </span>
                          ) : (
                            <span style={{ flex: 1 }} />
                          )}
                          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                            {bfast ? (
                              <>
                                <button
                                  onClick={() => setModal({ type: "recipe", data: bfast })}
                                  style={{ ...btnStyle("primary"), padding: "3px 10px", fontSize: 11 }}
                                >
                                  View
                                </button>
                                <div style={{ position: "relative" }}>
                                  <button
                                    onClick={() => setOpenMenu(openMenu === `${i}-bfast` ? null : `${i}-bfast`)}
                                    style={{ ...btnStyle("ghost"), padding: "3px 7px", fontSize: 15, color: c.textTer, lineHeight: 1 }}
                                  >
                                    ···
                                  </button>
                                  {openMenu === `${i}-bfast` && (
                                    <div style={{
                                      position: "absolute", right: 0, top: "calc(100% + 4px)", zIndex: 100,
                                      background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
                                      boxShadow: "0 4px 16px rgba(0,0,0,0.10)", minWidth: 150, padding: "4px 0",
                                    }}>
                                      <button onClick={() => { setModal({ type: "pickBreakfast", data: i }); setOpenMenu(null); }} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 14px", fontSize: 13, color: c.text, background: "none", border: "none", cursor: "pointer" }}>
                                        Swap recipe
                                      </button>
                                      <button onClick={() => { removeBreakfast(i); setOpenMenu(null); }} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 14px", fontSize: 13, color: c.text, background: "none", border: "none", cursor: "pointer" }}>
                                        Remove
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => setModal({ type: "pickBreakfast", data: i })}
                                  style={{ ...btnStyle("outline"), padding: "3px 10px", fontSize: 11 }}
                                >
                                  Add
                                </button>
                                <button
                                  disabled
                                  style={{ ...btnStyle("ghost"), padding: "3px 7px", fontSize: 15, color: c.borderLight, lineHeight: 1, cursor: "default" }}
                                >
                                  ···
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <div style={{ borderTop: `1px solid ${c.borderLight}`, margin: "2px 0" }} />

                        {/* Lunch */}
                        <MealSlot
                          label="Lunch"
                          recipe={day.lunch}
                          skipped={lunchSkipped}
                          onView={() => day.lunch && setModal({ type: "recipe", data: day.lunch })}
                          onSwap={() => setModal({ type: "swapLunch", data: i })}
                          onSkip={() => toggleSkip(i, "lunch")}
                          menuKey={`${i}-lunch`}
                        />

                        <div style={{ borderTop: `1px solid ${c.borderLight}`, margin: "2px 0" }} />

                        {/* Dinner */}
                        <MealSlot
                          label="Dinner"
                          recipe={day.dinner}
                          skipped={dinnerSkipped}
                          muted={day.dinnerType === "leftover"}
                          sub={day.dinnerType === "leftover" && !dinnerSkipped ? "leftovers" : isEasy && !dinnerSkipped ? "easy swap" : null}
                          onView={() => day.dinner && setModal({ type: "recipe", data: day.dinner })}
                          onSwap={isCook || isEasy ? () => setModal({ type: "swapDinner", data: i }) : null}
                          onSkip={() => toggleSkip(i, "dinner")}
                          onTired={day.dinnerType !== "easy" ? () => setModal({ type: "tired", data: i }) : null}
                          menuKey={`${i}-dinner`}
                        />


                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Expand/collapse all + reset preferences */}
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12 }}>
              <button
                onClick={() => {
                  const allExpanded = Object.keys(expanded).filter(k => expanded[k]).length === 7;
                  if (allExpanded) setExpanded({ [today]: true });
                  else setExpanded(Object.fromEntries(DAYS.map((_, i) => [i, true])));
                }}
                style={{ ...btnStyle("ghost"), fontSize: 12, color: c.textTer }}
              >
                {Object.keys(expanded).filter(k => expanded[k]).length === 7 ? "Collapse all" : "Expand all days"}
              </button>
              {Object.values(ratings).some(v => v === "disliked") && (
                <button
                  onClick={() => {
                    setRatings(prev => Object.fromEntries(Object.entries(prev).filter(([, v]) => v !== "disliked")));
                    regen();
                  }}
                  style={{ ...btnStyle("ghost"), fontSize: 12, color: c.textTer }}
                >
                  Reset hidden recipes
                </button>
              )}
            </div>
          </>
        )}

        {/* ═══ GROCERY VIEW ═══ */}
        {view === "grocery" && (
          <>
            <p style={{ fontSize: 12, color: c.textTer, margin: "0 0 16px", lineHeight: 1.5 }}>
              Shopping for: {(() => {
                const names = new Set();
                plan.days.forEach((d, i) => {
                  if (!skips[`${i}-dinner`] && d.dinner) names.add(d.dinner.name);
                  if (!skips[`${i}-lunch`] && d.lunch) names.add(d.lunch.name);
                });
                Object.values(effectiveBreakfasts).forEach(b => { if (b) names.add(b.name); });
                return [...names].join(", ");
              })()}
            </p>
            {Object.entries(grouped).sort(([a],[b]) => a.localeCompare(b)).map(([section, items]) => (
              <div key={section} style={{ marginBottom: 18 }}>
                <h3 style={{ fontSize: 11, fontWeight: 700, color: c.textSec, textTransform: "uppercase", letterSpacing: "0.8px", margin: "0 0 6px" }}>{section}</h3>
                {items.map((item, idx) => {
                  const key = `${section}-${idx}`;
                  const done = checked[key];
                  return (
                    <div key={key} onClick={() => setChecked(p => ({ ...p, [key]: !p[key] }))}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 2px", cursor: "pointer", borderBottom: `1px solid ${c.borderLight}`, opacity: done ? 0.3 : 1 }}>
                      <div style={{
                        width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                        border: done ? "none" : `1.5px solid ${c.textTer}`,
                        background: done ? c.accent : "none",
                        display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
                      }}>{done && <Check />}</div>
                      <span style={{ fontSize: 14, color: c.text, textDecoration: done ? "line-through" : "none", flex: 1 }}>{item.name}</span>
                      {item.sources.length > 1 && <span style={{ fontSize: 11, color: c.textTer }}>x{item.sources.length}</span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </>
        )}
      </div>

      {/* Three-dot menu backdrop */}
      {openMenu && <div onClick={() => setOpenMenu(null)} style={{ position: "fixed", inset: 0, zIndex: 98 }} />}

      {/* ═══ MODALS ═══ */}

      {/* Recipe detail — Full view or Walkthrough */}
      {modal?.type === "recipe" && modal.data && (() => {
        const r = modal.data;
        const cur = ratings[r.id];
        const inWalkthrough = walkthrough?.recipeId === r.id;
        const currentStep = walkthrough?.currentStep ?? 0;
        const hasSteps = r.stepGroups && r.stepGroups.length > 0;
        const allStepsFlat = hasSteps ? r.stepGroups.flatMap(g => g.steps) : [];

        if (inWalkthrough && hasSteps) {
          // ═══ WALKTHROUGH MODE (using stepGroups) ═══
          const groups = r.stepGroups;
          const totalGroups = groups.length;
          const currentGroup = currentStep;
          const group = groups[currentGroup] || groups[0];
          const isFirstGroup = currentGroup === 0;
          const isLastGroup = currentGroup === totalGroups - 1;

          // Calculate global step offset for numbering
          let globalOffset = 0;
          for (let i = 0; i < currentGroup; i++) globalOffset += groups[i].steps.length;

          return (
            <Modal onClose={() => { setModal(null); setWalkthrough(null); }}>
              {r.image && (
                <div style={{ margin: "-24px -24px 16px", aspectRatio: "3 / 2", overflow: "hidden" }}>
                  <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              )}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 18, fontWeight: 600, color: c.text }}>{group.label}</div>
                  <div style={{ fontSize: 12, color: c.textTer, textTransform: "uppercase", letterSpacing: "0.3px" }}>
                    {currentGroup + 1} of {totalGroups}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  {groups.map((g, i) => (
                    <div key={i} style={{
                      flex: 1, height: 4, borderRadius: 2,
                      background: i <= currentGroup ? c.accent : c.borderLight,
                      transition: "background 0.3s",
                    }} />
                  ))}
                </div>
              </div>

              <div style={{ minHeight: 120, marginBottom: 20, display: "flex", flexDirection: "column", gap: 16 }}>
                {group.steps.map((step, idx) => {
                  const stepNum = globalOffset + idx + 1;
                  return (
                    <div key={idx} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                        background: c.accentBg, color: c.accent, display: "flex",
                        alignItems: "center", justifyContent: "center",
                        fontSize: 13, fontWeight: 600, marginTop: 2,
                      }}>
                        {stepNum}
                      </div>
                      <p style={{ fontSize: 15, lineHeight: 1.6, color: c.text, margin: 0 }}>{step}</p>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: 8, justifyContent: "space-between" }}>
                <button
                  onClick={() => setWalkthrough(prev => ({ ...prev, currentStep: Math.max(0, currentGroup - 1) }))}
                  disabled={isFirstGroup}
                  style={{
                    ...btnStyle(isFirstGroup ? "ghost" : "outline"),
                    opacity: isFirstGroup ? 0.5 : 1,
                    cursor: isFirstGroup ? "not-allowed" : "pointer",
                  }}
                >
                  ← Back
                </button>

                {!isFirstGroup && (
                  <button
                    onClick={() => { setWalkthrough(null); setModal({ type: "recipe", data: r }); }}
                    style={btnStyle("ghost")}
                  >
                    View Full Recipe
                  </button>
                )}

                <button
                  onClick={() => {
                    if (isLastGroup) {
                      setWalkthrough(null);
                      setModal(null);
                    } else {
                      setWalkthrough(prev => ({ ...prev, currentStep: currentGroup + 1 }));
                    }
                  }}
                  style={btnStyle("primary")}
                >
                  {isLastGroup ? "Done! ✓" : "Next →"}
                </button>
              </div>
            </Modal>
          );
        }

        // ═══ FULL RECIPE VIEW ═══
        const { bg, emoji } = getRecipeColor(r.cuisine);
        return (
          <Modal onClose={() => setModal(null)}>
            <div style={{ display: "flex", flexDirection: "column", maxHeight: "calc(85vh - 48px)", margin: -24, padding: 24, overflow: "hidden" }}>
              <div style={{ flex: 1, overflowY: "auto", paddingBottom: 8 }}>
                <div style={{ marginBottom: 16, borderRadius: 10, overflow: "hidden", height: 200, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {r.image
                    ? <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    : <span style={{ fontSize: 80, opacity: 0.3 }}>{emoji}</span>}
                </div>
                <ModalHead title={r.name} onClose={() => setModal(null)} />
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16, alignItems: "center" }}>
                  <span style={pillStyle()}>{r.cuisine}</span>
                  <span style={pillStyle()}>{r.servings} servings</span>
                  <EffortBadge level={r.effort} />
                  <DietTags recipe={r} />
                </div>
                {r.protein !== null && (
                  <div style={{ display: "flex", gap: 20, padding: "14px 16px", background: c.accentBg, borderRadius: 10, marginBottom: 18 }}>
                    {[["protein", r.protein + "g"], ["fiber", r.fiber + "g"], ["calories", String(r.calories)]].map(([label, val]) => (
                      <div key={label} style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 20, fontWeight: 600, color: c.text }}>{val}</div>
                        <div style={{ fontSize: 11, color: c.textSec, textTransform: "uppercase", letterSpacing: "0.3px" }}>{label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {r.prepTip && (
                  <div style={{
                    padding: "8px 12px", background: c.warmBg, borderRadius: 8, marginBottom: 16,
                    fontSize: 12, color: c.warm, lineHeight: 1.4,
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <Utensils />
                    <span><strong>Prep tip:</strong> {r.prepTip}</span>
                  </div>
                )}

                <h4 style={{ fontSize: 13, fontWeight: 600, color: c.text, margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>Ingredients</h4>
                <ul style={{ margin: "0 0 16px", padding: "0 0 0 22px", listStyleType: "disc" }}>
                  {r.ingredients.map((ing, idx) => <li key={idx} style={{ fontSize: 14, color: c.text, marginBottom: 4, lineHeight: 1.5 }}>{ing}</li>)}
                </ul>

                {hasSteps && (() => {
                  let stepNum = 0;
                  return r.stepGroups.map((group, gIdx) => (
                    <div key={gIdx} style={{ marginBottom: 16 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, color: c.accent, margin: "16px 0 8px", textTransform: "uppercase", letterSpacing: "0.3px" }}>{group.label}</h4>
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {group.steps.map((step, idx) => {
                          stepNum++;
                          return (
                            <div key={idx} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                              <div style={{
                                width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                                background: c.accentBg, color: c.accent, display: "flex",
                                alignItems: "center", justifyContent: "center",
                                fontSize: 12, fontWeight: 600, marginTop: 1,
                              }}>
                                {stepNum}
                              </div>
                              <p style={{ fontSize: 13, lineHeight: 1.6, color: c.text, margin: 0 }}>{step}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ));
                })()}

                {r.source && (
                  <a href={r.source} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", fontSize: 13, color: c.textSec, marginBottom: 14, textDecoration: "underline", textUnderlineOffset: 3 }}>
                    View original recipe
                  </a>
                )}
                {r.notes && <p style={{ fontSize: 13, color: c.textTer, fontStyle: "italic", margin: "0 0 16px" }}>{r.notes}</p>}
              </div>

              <div style={{ flexShrink: 0, borderTop: `1px solid ${c.border}`, paddingTop: 14, background: c.bg }}>
                {hasSteps && (
                  <button
                    onClick={() => setWalkthrough({ recipeId: r.id, currentStep: 0 })}
                    style={{ ...btnStyle("primary"), width: "100%", justifyContent: "center", marginBottom: 14 }}
                  >
                    Start Cooking →
                  </button>
                )}

                <button
                  onClick={() => { rate(r.id, "disliked"); setModal(null); regen(); }}
                  style={{ background: "none", border: "none", padding: 0, fontSize: 12, color: c.textTer, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 2 }}
                >
                  Don't show me this recipe again
                </button>
              </div>
            </div>
          </Modal>
        );
      })()}

      {/* Swap dinner */}
      {modal?.type === "swapDinner" && (() => {
        const dayIdx = modal.data;
        const current = plan.days[dayIdx]?.dinner;
        const options = coreDinners.filter(r => ratings[r.id] !== "disliked" && r.id !== current?.id);
        return (
          <Modal onClose={() => setModal(null)}>
            <ModalHead title={`Swap ${plan.days[dayIdx].day} dinner`} onClose={() => setModal(null)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {options.map(r => (
                <button key={r.id} onClick={() => swapDinner(dayIdx, r)} style={{
                  background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
                  padding: "11px 14px", textAlign: "left", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
                      <span style={{ fontWeight: 500, color: c.text, fontSize: 14 }}>{r.name}</span>
                      <DietTags recipe={r} />
                    </span>
                    <EffortBadge level={r.effort} />
                  </div>
                  <div style={{ fontSize: 12, color: c.textSec }}>{r.cuisine} · {r.servings} servings · {r.protein}g protein</div>
                </button>
              ))}
            </div>
          </Modal>
        );
      })()}

      {/* Swap lunch */}
      {modal?.type === "swapLunch" && (() => {
        const dayIdx = modal.data;
        const current = plan.days[dayIdx]?.lunch;
        const options = lunchPool.filter(r => ratings[r.id] !== "disliked" && r.id !== current?.id);
        return (
          <Modal onClose={() => setModal(null)}>
            <ModalHead title={`Swap ${plan.days[dayIdx].day} lunch`} onClose={() => setModal(null)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {options.map(r => (
                <button key={r.id} onClick={() => swapLunch(dayIdx, r)} style={{
                  background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
                  padding: "11px 14px", textAlign: "left", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
                      <span style={{ fontWeight: 500, color: c.text, fontSize: 14 }}>{r.name}</span>
                      <DietTags recipe={r} />
                    </span>
                    <EffortBadge level={r.effort} />
                  </div>
                  <div style={{ fontSize: 12, color: c.textSec }}>{r.cuisine} · {r.protein}g protein</div>
                </button>
              ))}
            </div>
          </Modal>
        );
      })()}

      {/* Pick breakfast */}
      {modal?.type === "pickBreakfast" && (() => {
        const dayIdx = modal.data;
        return (
          <Modal onClose={() => setModal(null)}>
            <ModalHead title={`Add ${DAYS[dayIdx]} breakfast`} onClose={() => setModal(null)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {breakfastPool.map(r => (
                <button key={r.id} onClick={() => assignBreakfast(dayIdx, r)} style={{
                  background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
                  padding: "11px 14px", textAlign: "left", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
                      <span style={{ fontWeight: 500, color: c.text, fontSize: 14 }}>{r.name}</span>
                      <DietTags recipe={r} />
                    </span>
                    <EffortBadge level={r.effort} />
                  </div>
                  {r.protein !== null && <div style={{ fontSize: 12, color: c.textSec }}>{r.protein}g protein · {r.calories} cal</div>}
                </button>
              ))}
            </div>
          </Modal>
        );
      })()}

      {/* Set default breakfast */}
      {modal?.type === "setDefaultBreakfast" && (
        <Modal onClose={() => setModal(null)}>
          <ModalHead title="Set your go-to breakfast" sub="This auto-fills every day. You can still swap on individual days." onClose={() => setModal(null)} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {breakfastPool.map(r => (
              <button key={r.id} onClick={() => { setDefaultBreakfast(r); setBreakfasts({}); setModal(null); }} style={{
                background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
                padding: "11px 14px", textAlign: "left", cursor: "pointer",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
                    <span style={{ fontWeight: 500, color: c.text, fontSize: 14 }}>{r.name}</span>
                    <DietTags recipe={r} />
                  </span>
                  <EffortBadge level={r.effort} />
                </div>
                <div style={{ fontSize: 12, color: c.textSec }}>{r.protein}g protein · {r.calories} cal</div>
              </button>
            ))}
          </div>
        </Modal>
      )}

      {/* Too tired */}
      {modal?.type === "tired" && (() => {
        const dayIdx = modal.data;
        const dayName = plan?.days[dayIdx]?.day || DAYS[dayIdx];
        const swapTired = (recipe) => {
          if (!plan) return;
          const prev = plan.days[dayIdx];
          setUndo({ dayIdx, prevDinner: prev.dinner, prevType: prev.dinnerType, prevCookNum: prev.cookNum, swappedTo: recipe.name });
          const newPlan = { ...plan, days: plan.days.map(d => ({ ...d })) };
          newPlan.days[dayIdx] = { ...newPlan.days[dayIdx], dinner: recipe, dinnerType: "easy", cookNum: null };
          setPlan(newPlan); setModal(null); setChecked({});
          setTimeout(() => setUndo(u => u?.dayIdx === dayIdx ? null : u), 8000);
        };
        return (
          <Modal onClose={() => setModal(null)}>
            <ModalHead title="No worries." sub={`Swap ${dayName}'s dinner for something easy.`} onClose={() => setModal(null)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {lowEnergy.map(r => (
                <button key={r.id} onClick={() => swapTired(r)} style={{
                  background: c.card, border: `1px solid ${c.border}`, borderRadius: 10,
                  padding: "11px 14px", textAlign: "left", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
                      <span style={{ fontWeight: 500, color: c.text, fontSize: 14 }}>{r.name}</span>
                      <DietTags recipe={r} />
                    </span>
                    <EffortBadge level={r.effort} />
                  </div>
                  {r.protein !== null && <div style={{ fontSize: 12, color: c.textSec }}>{r.protein}g protein · {r.calories} cal</div>}
                </button>
              ))}
            </div>
          </Modal>
        );
      })()}

      {/* Confirm regen */}
      {confirmRegen && (
        <Modal onClose={() => setConfirmRegen(false)}>
          <ModalHead title="Start fresh?" onClose={() => setConfirmRegen(false)} />
          <p style={{ fontSize: 14, color: c.textSec, margin: "0 0 20px", lineHeight: 1.5 }}>
            This will clear your current plan, including any swaps, skips, and breakfast assignments. Your ratings will be kept.
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button onClick={() => setConfirmRegen(false)} style={btnStyle()}>Keep current plan</button>
            <button onClick={regen} style={btnStyle("danger")}><Refresh /> New plan</button>
          </div>
        </Modal>
      )}

      {/* Weekly Intake Form */}
      {showIntakeForm && (
        <Modal onClose={() => setShowIntakeForm(false)}>
          <ModalHead title="Let's plan your week" sub="Tell us a bit about what you're looking for" onClose={() => setShowIntakeForm(false)} />

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.3px" }}>
              How busy are you this week?
            </label>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["I have time", "Moderately busy", "Super busy"].map(opt => (
                <button
                  key={opt}
                  onClick={() => setWeeklyIntake(prev => ({ ...prev, busyness: opt }))}
                  style={{
                    padding: "12px 14px", borderRadius: 8,
                    border: weeklyIntake.busyness === opt ? `2px solid ${c.accent}` : `1px solid ${c.border}`,
                    background: weeklyIntake.busyness === opt ? c.accentBg : c.card,
                    color: c.text, fontSize: 13, fontWeight: 500, cursor: "pointer", textAlign: "left",
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.3px" }}>
              Any food preferences? (optional)
            </label>
            <p style={{ fontSize: 12, color: c.textTer, margin: "0 0 10px" }}>Select any and we'll make sure to include at least one.</p>
            <div style={{ fontSize: 11, color: c.textSec, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 8 }}>Cuisine</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {["American", "Mexican", "Mediterranean", "Greek", "Asian", "Italian"].map(cuisine => {
                const selected = weeklyIntake.cuisines.includes(cuisine);
                return (
                  <button
                    key={cuisine}
                    onClick={() => setWeeklyIntake(prev => ({
                      ...prev,
                      cuisines: selected
                        ? prev.cuisines.filter(c => c !== cuisine)
                        : [...prev.cuisines, cuisine],
                    }))}
                    style={{
                      padding: "8px 16px", borderRadius: 20,
                      border: selected ? `2px solid ${c.accent}` : `1px solid ${c.border}`,
                      background: selected ? c.accentBg : c.card,
                      color: selected ? c.accent : c.text,
                      fontSize: 13, fontWeight: selected ? 600 : 400, cursor: "pointer",
                    }}
                  >
                    {cuisine}
                  </button>
                );
              })}
            </div>
            <div style={{ fontSize: 11, color: c.textSec, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 8 }}>Dietary</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["High Protein", "Vegan", "Vegetarian"].map(pref => {
                const selected = weeklyIntake.dietary.includes(pref);
                return (
                  <button
                    key={pref}
                    onClick={() => setWeeklyIntake(prev => ({
                      ...prev,
                      dietary: selected
                        ? prev.dietary.filter(d => d !== pref)
                        : [...prev.dietary, pref],
                    }))}
                    style={{
                      padding: "8px 16px", borderRadius: 20,
                      border: selected ? `2px solid ${c.accent}` : `1px solid ${c.border}`,
                      background: selected ? c.accentBg : c.card,
                      color: selected ? c.accent : c.text,
                      fontSize: 13, fontWeight: selected ? 600 : 400, cursor: "pointer",
                    }}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => {
              setPlan(generatePlan(ratings, recentIds, skips, weeklyIntake));
              setShowIntakeForm(false);
            }}
            style={{ ...btnStyle("primary"), width: "100%", justifyContent: "center" }}
          >
            Got it, let's eat well ✓
          </button>
        </Modal>
      )}

      {/* Undo toast */}
      {undo && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: c.text, color: c.bg, borderRadius: 12, padding: "12px 20px",
          display: "flex", alignItems: "center", gap: 14, fontSize: 13, fontWeight: 500,
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)", zIndex: 200, maxWidth: 360,
        }}>
          <span>Swapped to {undo.swappedTo}</span>
          <button onClick={() => {
            if (!plan) return;
            const newPlan = { ...plan, days: plan.days.map(d => ({ ...d })) };
            newPlan.days[undo.dayIdx] = {
              ...newPlan.days[undo.dayIdx],
              dinner: undo.prevDinner,
              dinnerType: undo.prevType,
              cookNum: undo.prevCookNum,
            };
            setPlan(newPlan);
            setUndo(null);
          }} style={{
            background: "none", border: `1px solid rgba(255,255,255,0.3)`, color: c.bg,
            borderRadius: 8, padding: "4px 12px", cursor: "pointer", fontWeight: 600, fontSize: 13,
            whiteSpace: "nowrap",
          }}>
            Undo
          </button>
          <button onClick={() => setUndo(null)} style={{
            background: "none", border: "none", color: "rgba(255,255,255,0.5)",
            cursor: "pointer", fontSize: 16, padding: 0, lineHeight: 1,
          }}>×</button>
        </div>
      )}
    </div>
  );
}
