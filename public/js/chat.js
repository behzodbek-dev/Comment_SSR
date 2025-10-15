if(!(window.localStorage.getItem("token"))){
    window.location.href = "/";
};


const jsCommentTemp = document.querySelector(".js-comment-temp").content;
const jsCommetsList = document.querySelector(".js-comments-box");
const jsCommentForm = document.querySelector(".js-comment-form");
const jsCommentInp = jsCommentForm.querySelector(".js-com-inp");
const jsCommentBtn = jsCommentForm.querySelector(".js-com-btn");

const RenderData = (data) => {
    jsCommetsList.innerHTML = "";
    const docFrag = document.createDocumentFragment();
    data.forEach(item => {
        const jsCommentClone = jsCommentTemp.cloneNode(true);
        jsCommentClone.querySelector(".js-com-mes").textContent = item.message;
        jsCommentClone.querySelector(".js-com-data").textContent = String(new Date(item.date)).slice(0, 25);
        docFrag.append(jsCommentClone);
    });
    jsCommetsList.append(docFrag);
};

async function GetData() {
    try {
        const req = await fetch("http://localhost:4000/api/comments/get", {
            method: "GET",
            headers: {
                "Content-type": "application/json",
                token: window.localStorage.getItem("token")
            }
        });
        const res = await req.json();
        RenderData(res.data);
    } catch (error) {
        alert(error.message);  
        return error;
    };
};
GetData();


jsCommentForm.addEventListener("submit", async (evt) => {
    evt.preventDefault();
    if(jsCommentInp.value.trim().length == 0) return alert("Comment should be at least 1 character long");
    const comment = {
        message: jsCommentInp.value.trim()
    };
    try {
        const req = await fetch("http://localhost:4000/api/comments/create", {
            method: "POST",
            headers: {
                "Content-type": "application/json",
                token: window.localStorage.getItem("token")
            },
            body: JSON.stringify(comment)
        });
        const res = await req.json();
        if(res.status != 201) throw new Error(res.message);
        GetData();
        jsCommentInp.value = "";
    } catch (error) {
        alert(error.message);
        return error;  
    };
});