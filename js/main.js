var meal_image=document.getElementById("meal_image")
var rating=document.getElementById("rating")
var reviews=document.getElementById("reviews")
var prep_time=document.getElementById("prep_time")
var cook_time=document.getElementById("cook_time")
var Servings=document.getElementById("Servings")
var level=document.getElementById("level")
var area=document.getElementById("area")
var meal_name=document.getElementById("meal_name")
var meal_description=document.getElementById("meal_description")
var meal_ingredients=document.getElementById("pills-ingredients")
var meal_instructions=document.getElementById("pills-instructions")
var meal_Calories=document.getElementById("meal_Calories")
var meal_Protein=document.getElementById("meal_Protein")
var meal_Carbohydrates=document.getElementById("meal_Carbohydrates")
var meal_Fat=document.getElementById("meal_Fat")
var meal_Fiber=document.getElementById("meal_Fiber")
var meal_Sodium=document.getElementById("meal_Sodium")
var meal_tips=document.getElementById("pills-tips")
var ingredients_box;
var instructions_box;
var tips_box;
var index;
var btn=document.getElementById("btn")
var danger=document.getElementById("danger")


var meals=[
    {
        meal_image:"images/Chicken-Stir-Fry.jfif",
        meal_rating:4.5,
        meal_reviews:324,
        meal_prep_time:15,
        meal_cook_time:15,
        meal_Servings:4,
        meal_level:"Easy",
        meal_area:"Asian",
        meal_name:"Chicken Stir-Fry",
        meal_description:"Quick and healthy stir-fry with colorful vegetables",
        meal_ingredients:["500g chicken breast, sliced",
            "bell peppers, sliced",
            "broccoli head, florets",
            "carrots, julienned",
            "tablespoons soy sauce",
            "tablespoons oyster sauce",
            "tablespoon sesame oil",
            "cloves garlic, minced",
            "Fresh ginger, grated"
        ],
        meal_instructions:["Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles."
        ],
        meal_inbody:{
            Calories:320,
            Protein:34,
            Carbohydrates:18,
            fat:12,
            fiber:5,
            sodium:840
        },
        meal_chef_tips:["Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch"
        ]
    },
    {
        meal_image:"images/Pad-Thai.jfif",
        meal_rating:4.8,
        meal_reviews:445,
        meal_prep_time:20,
        meal_cook_time:15,
        meal_Servings:2,
        meal_level:"Intermediate",
        meal_area:"Asian",
        meal_name:"Pad Thai",
        meal_description:"Popular Thai stir-fried noodles with shrimp and peanuts",
        meal_ingredients:["200g rice noodles",
            "200g shrimp, peeled",
            "2 eggs",
            "3 tablespoons tamarind paste",
            "2 tablespoons fish sauce",
            "1 tablespoon palm sugar",
            "Bean sprouts",
            "Crushed peanuts",
            "Lime wedges and cilantro"
        ],
        meal_instructions:["Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
            "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
            "Heat wok over high heat. Scramble eggs and set aside.",
            "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
            "Add scrambled eggs and bean sprouts. Toss everything together."
        ],
        meal_inbody:{
            Calories:540,
            Protein:32,
            Carbohydrates:62,
            fat:16,
            fiber:4,
            sodium:1120
        },
        meal_chef_tips:["Don't oversoak noodles or they'll be mushy",
            "Cook on high heat for authentic wok flavor",
            "Balance sweet, sour, and salty flavors",
            "Prepare all ingredients before starting to cook"
        ]
    },
    {
        meal_image:"images/burgur.jfif",
        meal_rating:4.6,
        meal_reviews:421,
        meal_prep_time:15,
        meal_cook_time:20,
        meal_Servings:4,
        meal_level:"Easy",
        meal_area:"American",
        meal_name:"Classic Beef Burger",
        meal_description:"Juicy homemade burger with all the fixings",
        meal_ingredients:["500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        meal_instructions:["Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        meal_inbody:{
            Calories:650,
            Protein:38,
            Carbohydrates:42,
            fat:35,
            fiber:2,
            sodium:920
        },
        meal_chef_tips:["Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },
    {
        meal_image:"images/Beef-Tacos.jfif",
        meal_rating:4.6,
        meal_reviews:278,
        meal_prep_time:15,
        meal_cook_time:20,
        meal_Servings:4,
        meal_level:"Easy",
        meal_area:"American",
        meal_name:"Beef Tacos",
        meal_description:"Flavorful Mexican tacos with seasoned ground beef",
        meal_ingredients:["500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        meal_instructions:["Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        meal_inbody:{
            Calories:420,
            Protein:26,
            Carbohydrates:32,
            fat:20,
            fiber:4,
            sodium:780
        },
        meal_chef_tips:["Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
        ]
    },
    {
        meal_image:"images/BBQ-Pulled-Pork.jfif",
        meal_rating:4.7,
        meal_reviews:412,
        meal_prep_time:15,
        meal_cook_time:240,
        meal_Servings:4,
        meal_level:"Easy",
        meal_area:"American",
        meal_name:"BBQ Pulled Pork",
        meal_description:"Slow-cooked tender pork in smoky barbecue sauce",
        meal_ingredients:["1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ],
        meal_instructions:["Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top."
        ],
        meal_inbody:{
            Calories:620,
            Protein:48,
            Carbohydrates:52,
            fat:22,
            fiber:3,
            sodium:1180
        },
        meal_chef_tips:["Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months"
        ]
    },
    {
        meal_image:"images/Vegetable-Curry.jfif",
        meal_rating:4.6,
        meal_reviews:289,
        meal_prep_time:20,
        meal_cook_time:30,
        meal_Servings:4,
        meal_level:"Easy",
        meal_area:"Asian",
        meal_name:"Vegetable Curry",
        meal_description:"Hearty vegetarian curry with coconut milk",
        meal_ingredients:["2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ],
        meal_instructions:["Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread."
        ],
        meal_inbody:{
            Calories:380,
            Protein:14,
            Carbohydrates:48,
            fat:16,
            fiber:12,
            sodium:480
        },
        meal_chef_tips:["Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired"
        ]
    },
    {
        meal_image:"images/Lasagna-Bolognese.jfif",
        meal_rating:4.9,
        meal_reviews:478,
        meal_prep_time:30,
        meal_cook_time:90,
        meal_Servings:4,
        meal_level:"Intermediate",
        meal_area:"Italian",
        meal_name:"Lasagna Bolognese",
        meal_description:"Layered Italian pasta with rich meat sauce and béchamel",
        meal_ingredients:["12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil"
        ],
        meal_instructions:["Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
        ],
        meal_inbody:{
            Calories:680,
            Protein:42,
            Carbohydrates:58,
            fat:28,
            fiber:6,
            sodium:920
        },
        meal_chef_tips:["Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
        ]
    }
]

function chooseRandom() {
    index = Math.floor(Math.random() * 7);
}
function ingredients_insert(arr,index){
    ingredients_box=""
    for(var i=0;i<arr[index].meal_ingredients.length;i++){
        ingredients_box+=`
            <div class=" text-dark mb-2 d-flex gap-3 align-items-md-center"> 
            <span class="li_num_circle">${i+1}</span> 
            <span>${arr[index].meal_ingredients[i]}</span>
            </div>
        `
    }
}
function instructions_insert(arr,index){
    instructions_box="";
    for(var i=0;i<arr[index].meal_instructions.length;i++){
        instructions_box+=`
            <div class=" mb-2 d-flex gap-3 align-items-md-center"> 
                <span class="li_num_square">${i+1}</span> 
                <span>${arr[index].meal_instructions[i]}</span>
            </div>
        `
    }
}
function tips_insert(arr,index){
    tips_box="";
    for(var i=0;i<arr[index].meal_chef_tips.length;i++){
        tips_box+=`
            <div class="mb-3 d-flex gap-2 align-items-center px-2 py-4 border-start border-4 border-warning rounded-4">
                <span><i class="fa-solid fa-circle-check text_main"></i></span>
                <p class="mb-0">${arr[index].meal_chef_tips[i]}</p>
            </div>
        `
    }
}
function display(index){
    meal_image.setAttribute("src",meals[index].meal_image);
    rating.innerHTML=meals[index].meal_rating;
    reviews.innerHTML=`(${meals[index].meal_reviews} reviews)`;
    prep_time.innerHTML=`${meals[index].meal_prep_time} min`;
    cook_time.innerHTML=`${meals[index].meal_cook_time} min`;
    Servings.innerHTML=`${meals[index].meal_Servings} people`;
    level.innerHTML=meals[index].meal_level;
    area.innerHTML=meals[index].meal_area;
    meal_name.innerHTML=meals[index].meal_name;
    meal_description.innerHTML=meals[index].meal_description;
    ingredients_insert(meals,index)
    meal_ingredients.innerHTML=ingredients_box
    instructions_insert(meals,index)
    meal_instructions.innerHTML=instructions_box
    meal_Calories.innerHTML=`${meals[index].meal_inbody.Calories} kcal`;
    meal_Protein.innerHTML=`${meals[index].meal_inbody.Protein} g`;
    meal_Carbohydrates.innerHTML=`${meals[index].meal_inbody.Carbohydrates} g`;
    meal_Fat.innerHTML=`${meals[index].meal_inbody.fat} g`;
    meal_Fiber.innerHTML=`${meals[index].meal_inbody.fiber} g`;
    meal_Sodium.innerHTML=`${meals[index].meal_inbody.sodium} mg`;
    tips_insert(meals,index)
    meal_tips.innerHTML=tips_box;
    if(meals[index].meal_prep_time+meals[index].meal_cook_time>=45){
        danger.classList.replace("d-none","d-flex")
    }else{
        danger.classList.replace("d-flex","d-none")
    }
}

btn.addEventListener("click",function(){
    chooseRandom()
    localStorage.setItem("index",index)
    console.log(Number(localStorage.getItem("index")))
    display(Number(localStorage.getItem("index")))
})
if(localStorage.getItem("index")){
    display(Number(localStorage.getItem("index")))
}else{
    display(0)
}


