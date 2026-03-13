export default function loadHome() {

    const home = document.querySelector('#content');
    home.textContent = "";

    const wrapper = document.createElement("div");
    wrapper.classList.add("home");

    const header = document.createElement("h1");
    // header.classList.add("header");
    header.textContent = "Welcome to lakeBridge Restaurant" ;

    const img = document.createElement("img");
    img.src = "https://atcorfu.com/wp-content/uploads/2021/10/kaizer-bridge-restaurant-1170x400.jpg";
    img.alt = "restaurant's interior";
    img.classList.add("hero");

    const text = document.createElement("p");
    text.textContent = (
    "The best restaurant ever, only joy and great food. Would become a realiity someday soon"
    );

    wrapper.append(header, img, text);
    home.append(wrapper);

}