window.addEventListener("mercury.ready", (e) => console.log("mercury.ready event caught."));

function customDemo() {
    console.log("mercury.ready(customDemo) called.");
    const demobox = document.querySelector('.my-js-demo');
    if (demobox != null) {
        console.info(".my-js-demo element found");
        demobox.addEventListener("mouseover", function(event){
            demobox.style.backgroundColor = "lightpink";
            alert("hi");
        });
        demobox.addEventListener("mouseout", function(event){
            demobox.style.backgroundColor = "lavender";
        });
    } else {
        console.info(".my-js-demo element NOT found");
    }
}

mercury.ready(customDemo);