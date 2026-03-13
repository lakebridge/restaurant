export default function loadAbout() {
  const content = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "About Us";

  const story = document.createElement("p");
  story.textContent =
    "Founded with one simple idea: make food that feels honest. No tricks, no noise, just a place where people can sit down, eat well, and enjoy the moment.";

  const mission = document.createElement("p");
  mission.textContent =
    "We focus on fresh ingredients, a warm atmosphere, and dishes that people genuinely want to come back for.";

  const hoursHeading = document.createElement("h2");
  hoursHeading.textContent = "Opening Hours";

  const hoursList = document.createElement("ul");

  const hours = [
    "Monday - Thursday: 12:00 PM - 10:00 PM",
    "Friday - Saturday: 12:00 PM - 11:30 PM",
    "Sunday: 12:00 PM - 9:00 PM",
  ];

  hours.forEach((hour) => {
    const listItem = document.createElement("li");
    listItem.textContent = hour;
    hoursList.appendChild(listItem);
  });

  const locationHeading = document.createElement("h2");
  locationHeading.textContent = "Location";

  const location = document.createElement("p");
  location.textContent = "123 Flavor Street, Downtown, Food City";

  content.appendChild(heading);
  content.appendChild(story);
  content.appendChild(mission);
  content.appendChild(hoursHeading);
  content.appendChild(hoursList);
  content.appendChild(locationHeading);
  content.appendChild(location);
}