const parentDiv = document.getElementsByClassName("nav_buttons")[0];
const sliderBody = document.getElementsByClassName("slider_image")[0]
let index = 1;
const left = document.getElementById("left_arrow");
const right = document.getElementById("right_arrow");
const imageList = {
    "1fHtSCy40JmFXuiUYkvDvXeIXVYzKiWID1DVSKSej3ql05nZljksiTIvjep9UiiuRdfBxjTvPjLnTKTgo5NprXSg.jpg": "Hatsune Miku meme",
    "1744767323_new_donald%20quacksalot%20III.jpg": "Repo duck meme",
    "GZsKmjeaAAE6Z0i.png": "Osu truth."
};
const image = document.createElement("img")
image.setAttribute("id", `image`);
image.setAttribute("height", "500")
image.setAttribute("width", "500")
image.setAttribute("src", Object.keys(imageList)[0])
image.setAttribute("alt", Object.values(imageList)[0])
sliderBody.append(image)


for (let i=0; i<3; i++) {
    let button = document.createElement("button")
    button.setAttribute("id", `button${i+1}`);
    button.className = "nav-dot";
    if (i === 0) button.classList.add("active");
    button.textContent="■";
    button.addEventListener("click", () => {
        index = i+1;
        updateImage();
        updateActiveButton();
    })
    parentDiv.insertBefore(button, right);
}

function updateImage() {
    image.src = Object.keys(imageList)[index-1];
    image.alt = Object.values(imageList)[index-1];
}

function updateActiveButton() {
    document.querySelectorAll('.nav-dot').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`button${index}`).classList.add('active');
}

function rightArrow() {
    if (index === 3) {
        index = 1;
    }
    else {
        index += 1;
    }
    updateImage();
    updateActiveButton();
}

left.addEventListener("click", () => {
    if (index === 1) {
        index = 3;
    }
    else {
        index -= 1;
    }
    updateImage();
    updateActiveButton();
},)

right.addEventListener("click", rightArrow)

console.log("All started successfully")
setInterval(rightArrow, 5000)