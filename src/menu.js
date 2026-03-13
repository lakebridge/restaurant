export default function loadMenu() {
    
    const menu = document.querySelector("#content");
    menu.textContent = "";

    const heading = document.createElement("h1");
    heading.textContent = "Menu";

    const intro = document.createElement("p");
    intro.textContent =
    "Simple food, done properly. Fresh ingredients, bold flavors, no unnecessary complications.";

    const menuSections = [
        
    {
      title: "Starters",
      items: [
        {
          name: "Roasted Tomato Soup",
          description: "Slow-roasted tomatoes, garlic, basil, and a touch of cream.",
          price: "$8",
        },
        {
          name: "Crispy Calamari",
          description: "Lightly fried calamari served with lemon aioli.",
          price: "$11",
        },
      ],
    },
    
    {
      title: "Main Courses",
      items: [
        {
          name: "Grilled Ribeye",
          description: "12 oz ribeye, herb butter, roasted potatoes, seasonal vegetables.",
          price: "$28",
        },
        {
          name: "Truffle Pasta",
          description: "Fresh pasta, wild mushrooms, parmesan, black truffle sauce.",
          price: "$19",
        },
        {
          name: "Classic Cheeseburger",
          description: "Beef patty, cheddar, lettuce, tomato, house sauce, fries.",
          price: "$16",
        },
      ],
    },
    {
      title: "Desserts",
      items: [
        {
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with a molten center and vanilla ice cream.",
          price: "$9",
        },
        {
          name: "Tiramisu",
          description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa.",
          price: "$8",
        },
      ],
    },
    {
      title: "Drinks",
      items: [
        {
          name: "Fresh Lemonade",
          description: "Freshly squeezed lemons, mint, and sparkling water.",
          price: "$5",
        },
        {
          name: "House Coffee",
          description: "Rich, balanced coffee served hot.",
          price: "$4",
        },
      ],
    },
  ];

  menu.appendChild(heading);
  menu.appendChild(intro);

  menuSections.forEach((section) => {
    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = section.title;
    menu.appendChild(sectionTitle);

    section.items.forEach((item) => {
      const itemCard = document.createElement("div");

      const itemName = document.createElement("h3");
      itemName.textContent = `${item.name} - ${item.price}`;

      const itemDescription = document.createElement("p");
      itemDescription.textContent = item.description;

      itemCard.appendChild(itemName);
      itemCard.appendChild(itemDescription);
      menu.appendChild(itemCard);
    });
  });
  
}
