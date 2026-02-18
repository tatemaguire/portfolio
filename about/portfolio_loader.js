
function make_project_div(project) {
    let title = document.createElement("h2");
    title.innerHTML = project.title;

    let anchor = document.createElement("a");
    anchor.href = project.img_link;
    anchor.classList.add("no-highlight");

    let anchor_img = document.createElement("img");
    anchor_img.src = project.img_src;
    anchor_img.style = "width: 60%;";
    anchor.appendChild(anchor_img);

    let caption = document.createElement("p");
    caption.innerHTML = project.img_caption;
    caption.classList.add("caption-text");

    let description = document.createElement("p");
    description.innerHTML = project.description;

    let project_div = document.createElement("div");
    project_div.appendChild(title);
    project_div.appendChild(anchor);
    project_div.appendChild(caption);
    project_div.appendChild(description);

    return project_div;
}

async function load_portfolio_info() {
    let response = await fetch("./portfolio_info.json");
    let data = await response.json();

    const portfolio_section = document.getElementById("portfolio-section");
    
    for (let i = 0; i < data.length; i++) {
        let project_div = make_project_div(data[i]);
        portfolio_section.appendChild(project_div);
        
        if (i < data.length - 1) {
            // add separator
            let divider_line = document.createElement("div");
            divider_line.classList.add("divider-line");

            // portfolio_section.appendChild(document.createElement("br"));
            portfolio_section.appendChild(divider_line);
            portfolio_section.appendChild(document.createElement("br"));
        }
    }
}

load_portfolio_info();