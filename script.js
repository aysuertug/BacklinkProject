const modal = document.getElementById("modal");
const modalShow = document.getElementById("show-modal");
const modalClose = document.getElementById("close-modal");
const websiteName = document.getElementById("website-name");
const backlinkForm = document.getElementById("backlink-form");
const modalUrl = document.getElementById("modal-url");
const backlinksContainer = document.getElementById("backlinks-container");

let backlinks = [];

function showModal() {
    modal.classList.add("show-modal");
    websiteName.focus();
}

function validate(nameValue, urlValue) {
    const expression = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/g;
    const regex = new RegExp(expression);

    if (!nameValue || !urlValue) {
        alert("Please fill in the required fields!");
        return false;
    }

    if (!urlValue.match(regex)) {
        alert("Please enter valid website address!!");
        return false;
    }

    const backlink = {
        name: nameValue,
        url: urlValue,
    }
    backlinks.push(backlink);
    localStorage.setItem("backlinks", JSON.stringify(backlinks));
    fetchBacklinks();
    backlinkForm.reset();
    websiteName.focus();
}

function deleteBacklinks(url){
    backlinks.forEach((backlink,i)=>{
        if(backlink.url === url){
            backlinks.splice(i,1);
        }
       localStorage.setItem("backlinks", JSON.stringify(backlinks));
       modal.classList.remove("modal");
        fetchBacklinks();
        
    })
}


function buildBacklinks() {
    backlinksContainer.textContent = '';
    backlinks.forEach((backlink) => {
        const { name, url } = backlink;
        const item = document.createElement("div");
        item.classList.add("item");
        const closeIcon = document.createElement("i");
        closeIcon.classList.add("fas","fa-times");
        closeIcon.setAttribute("onclick",`deleteBacklinks('${url}')`);


        const linkInfo = document.createElement("div");
        linkInfo.classList.add('name');

        const link = document.createElement("a");
        link.setAttribute("href",`${url}`);
        link.setAttribute("target","_blank");
        link.textContent = name ;

        linkInfo.appendChild(link);
        item.append(closeIcon,linkInfo);
        backlinksContainer.appendChild(item);

    })
}

function fetchBacklinks() {
    if (localStorage.getItem('backlinks')) {
        backlinks = JSON.parse(localStorage.getItem('backlinks'));
    }
    buildBacklinks();
}


function storeBacklink(e) {
    e.preventDefault();
    const nameValue = websiteName.value;
    let urlValue = modalUrl.value;
    if (!urlValue.includes("https://") && !urlValue.includes("http://")) {
        urlValue = `https://${urlValue}`;
    }
    console.log(nameValue, urlValue);
    if (!validate(nameValue, urlValue)) {
        return false;
    }
    return true;
}




modalShow.addEventListener('click', showModal);
modalClose.addEventListener('click', () => {
    modal.classList.remove('show-modal');
})
backlinkForm.addEventListener('submit', storeBacklink);

fetchBacklinks();