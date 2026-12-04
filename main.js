if(window.innerWidth >= 500){
  document.body.innerHTML = "";
  let con = document.createElement("div");
  let icon = document.createElement("span");
  icon.innerHTML = "mobile_alert";
  icon.className = "material-symbols-outlined";
  let titAr = document.createElement("h3");
  titAr.textContent = "هذا الموقع مدعوم على الهواتف فقط حالياً!";
  let titEn = document.createElement("h3");
  titEn.textContent = "This website is currently supported on mobile phones only!";
  document.body.appendChild(con);
  con.appendChild(icon);
  con.appendChild(titAr);
  con.appendChild(titEn);
  document.body.style.height = "100vh";
  document.body.style.display = "flex";
  document.body.style.justifyContent = "center";
  document.body.style.alignItems = "center";
  con.style.display = "flex";
  con.style.flexDirection = "column";
  con.style.gap = "3rem";
  con.style.alignItems = "center";
  titAr.style.direction = "rtl";
  icon.style.fontSize = "3rem";
  icon.style.color = "#08A9F4";
  console.error("The website is not compatible with the device!");
}
console.log("Are you trying to discover the project or find out the project's code?");
console.log("You can contact me on WhatsApp.");
// page divs
let home = document.getElementById("home");
let node = document.getElementById("node");
let video = document.getElementById("video");
let about = document.getElementById("about");
// const loading page//
const loadingScreen = document.getElementById("loadingScreen");
// let mood page
let page;
// button divs
let btnHome = document.getElementById("iHome");
let btnNode = document.getElementById("iNode");
let btnVideo = document.getElementById("iVideo");
let btnAbout = document.getElementById("iAbout");
// buttonS to Header
let btnLogo = document.getElementsByClassName("container-logo")[0];
let moodScreen = document.getElementById("screenMood");
let btnLang = document.getElementById("lang");;
// variable is text and container
  // text let
    //text navbar
    let textHome = btnHome.querySelectorAll("span")[1];
    let textNode = btnNode.querySelectorAll("span")[1];
    let textVideo = btnVideo.querySelectorAll("span")[1];
    let textAbout = btnAbout.querySelectorAll("span")[1];
    //text home
    let titleHome = home.querySelector("h2");
    let titleSec = document.getElementById("section").querySelector("h3");
    let textSec = titleSec.nextElementSibling;
    let btnHomeIsVideo = document.getElementById("btnVideo");
    let btnHomeIsNode = document.getElementById("btnNode");
    let titCompany = document.getElementsByClassName("company")[0].querySelector("h3");
    //text Node
    const conArticle = document.getElementsByClassName("conArticle")[0];
    let logoChn = document.getElementById("logoChn");
    //text Video
    let titChn = document.getElementById("titChn");
    let pChn = document.getElementById("pChn");
    let vidNew = document.getElementById("vidNew");
    let vidAll = document.getElementById("vidAll");
    //text About
    let aboutMe = document.getElementById("aboutMe");
    let aboutAddress = document.getElementById("aboutAddress");
    let aboutP = document.getElementById("aboutP");
    let aboutTitPre = document.getElementById("aboutTitPre");
    let titNewsPre = document.getElementById("titNewsPre");
    let txtNewsPre = document.getElementById("txtNewsPre");
    let titReviewPre = document.getElementById("titReviewPre");
    let txtReviewPre = document.getElementById("txtReviewPre");
    let titExplainPre = document. getElementById("titExplainPre");
    let txtExplainPre = document.getElementById("textExplainPre");
    // con cootion
    let cootion = document.getElementsByClassName("cootion")[0];
    let conTextCootion = document.getElementsByClassName(".conTextCootion")[0];
    //text cootion
    let titCootion = document.getElementById("titCootion");
    let quCootion = document.getElementById("quCootion");
    let pCootion = document.getElementById("pCootion");
    let ftrCootion = document.querySelector(".conFtrCootion p");
    //btn cootion
    let btnSmsCootion = document.getElementById("btnSmsCootion");
    let btnMailCootion = document.getElementById("btnMailCootion");
    // end tex  t let////
  // container let
  // btn let
  let h2Logo = document.getElementById("h2Logo");
    // btn node
    let inpSearch = document.getElementById("inpSearch");
    let imgEventPar = document.querySelector(".imgEvent");
    let imgEvent = imgEventPar.children[0].children[0];
    // btn video
    let btnToChanel = document.getElementById("btnVisit");
    let btnToSubscrip = document.getElementById("btnSubscrip");
  // end let btns
  // colors let
  let backColor = "#ffffff";
  let textColor = "#000000";
// متغيرات المقالات
let artBlog = document.getElementById("artBlog");
let currentArticleButton = null;
let isArticleOpen = false;
// local storage is settings
// =================================
// ALQHMASI SETTINGS
// =================================
let settings = {
  mood: "light",
  lang: "ar",
  page: "home"
};
try {
  let savedSettings = localStorage.getItem("alqhmasiSettings");
  if (savedSettings !== null) {
    let parsedSettings = JSON.parse(savedSettings);
    // Validate saved values
    if (parsedSettings.mood === "light" ||
        parsedSettings.mood === "dark") {
      settings.mood = parsedSettings.mood;
    }
    if (parsedSettings.lang === "ar" ||
        parsedSettings.lang === "en") {
      settings.lang = parsedSettings.lang;
    }
    if (["home", "node", "video", "about"].includes(parsedSettings.page)) {
      settings.page = parsedSettings.page;
    }
  }
} catch (error) {
  console.error("Settings loading error:", error);
}
// =================================
//function mood local
function saveSettings() {
  localStorage.setItem("alqhmasiSettings", JSON.stringify(settings));
}
  // end localStorage Settings
  // loading page let
  function windowMood() {
    var windowCon = document.createElement("div");
    windowCon.classList.add("windowM");
    document.body.appendChild(windowCon);
    if(mood === "light"){
      if(lang === "AR"){
        windowCon.textContent = "تم تفعيل الوضع المضيئ 🌝";
      }else {
        windowCon.textContent = "Light mode enabled 🌝";
      }
      windowCon.classList.remove("dark");
      windowCon.classList.add("light");
      setTimeout(function() {
        windowCon.classList.add("windowMdrag");
      }, 100);
      setTimeout(function() {
        windowCon.classList.add("windowMremove");
      } ,800);
    }else{
      if (lang === "AR") {
        windowCon.textContent = "تم تفعيل الوضع المظلم 🌚";
      }else {
        windowCon.textContent = "Dark mode enabled 🌚";
      }
      windowCon.classList.remove("light");
      windowCon.classList.add("dark");
      setTimeout(function() {
        windowCon.classList.add("windowMdrag");
      }, 100);
      setTimeout(function() {
        windowCon.classList.add("windowMremove");
      } ,800);
    }
  }
      // end variable is text and con///
// logic mood screen (dark // light)
    // functionS is dark/light.
      // function dark
      function darkMood() {
        document.body.classList.add("dark-mode");
        let icon = moodScreen.querySelector("span");
        icon.innerHTML = "mode_night";
        icon.className = "material-symbols-outlined";
        document.body.style.backgroundColor = "#101D32";
        let btns = [moodScreen, btnLang, h2Logo];
        for(let i = 0; i < btns.length; i++){
          btns[i].style.cssText = `
          background-color: #000000;
          color: #ffffff;
          `;
        }
        backColor = "#000000";
        textColor = "#ffffff";
        // home dark
        home.querySelector("h2").style.color = textColor;
        let section = document.getElementById("section");
        section.style.backgroundColor = backColor;
        section.querySelector("p").style.color = textColor;
        document.getElementById("btnVideo").style.backgroundColor = "#101D32";
        document.getElementById("btnVideo").style.color = textColor;
        document.getElementById("company").style.backgroundColor = backColor;
        document.getElementById("company").querySelector("h3").style.color = textColor;
        btnHomeIsNode.style.color = backColor;
          // end home dark///
        //node dark
        inpSearch.style.backgroundColor = "#000";
        inpSearch.style.color = "#fff";
        let style = document.createElement("style");
        style.innerHTML = `
          .search #inpSearch::placeholder {
            color: #ffffff75;
          }
          
          .conArticle .article {
            background-color: #000;
            color: #fff;
          }
        `;
        document.head.appendChild(style);
          //end node dark////
        //video dark
        document.getElementsByClassName("titleChn")[0].style.color = "#fff";
        document.getElementById("btnVisit").style.color = "#000";
        document.querySelector("#vidNew").style.color = "#fff";
        logoChn.src = "https://i.ibb.co/fzzzH1LP/file-000000009d3c820a87bbe0d163a89c17.png";
          //end video dark////
        //about dark
        document.getElementById("aboutMe").style.backgroundColor = "#000";
        style.innerHTML += `
        #aboutAddress, #aboutP {
          color: #fff;
        }
        .aboutPresent .aboutPreCont {
          background-color: #000;
          color: #fff;
        }
        .aboutPresent .aboutPreCont #aboutConTape .aboutTape {
          background-color: #101D32;
        }
        `;
          //end video dark////
      }
      // end dark function
      // function light
      function lightMood() {
        document.body.classList.remove("dark-mode");
        let icon = moodScreen.querySelector("span");
        icon.innerHTML = "sunny";
        icon.className = "material-symbols-outlined";
        document.body.style.backgroundColor = "#F3F6FA";
        let btns = [moodScreen, btnLang, h2Logo];
        for(let i = 0; i < btns.length; i++){
          btns[i].style.cssText = `
          background-color: #ffffff;
          color: #000000;
          `;
        }
        backColor = "#ffffff";
        textColor = "#000000";
        //light home
        home.querySelector("h2").style.color = textColor;
        let section = document.getElementById("section");
        section.style.backgroundColor = backColor;
        section.querySelector("p").style.color = textColor;
        document.getElementById("btnVideo").style.backgroundColor = backColor;
        document.getElementById("btnVideo").style.color = textColor;
        document.getElementById("company").style.backgroundColor = backColor;
        document.getElementById("company").querySelector("h3").style.color = textColor;
        btnHomeIsNode.style.color = backColor;
          //end light home/////
        //node light
        inpSearch.style.backgroundColor = "#fff";
        inpSearch.style.color = "#000";
        let style = document.createElement("style");
        style.innerHTML = `
          .search #inpSearch::placeholder {
            color: #00000055;
          }
          .conArticle .article {
            background-color: #fff;
            color: #000;
          }
        `;
        document.head.appendChild(style);
          //end node light////
        //video light
        document.getElementsByClassName("titleChn")[0].style.color = "#000";
        document.getElementById("btnVisit").style.color = "#fff";
        document.querySelector("#vidNew").style.color = "#000";
        logoChn.src = "https://i.ibb.co/3mxpxZ7R/file-000000001668820ab2af82fbc2729d4d.png";
          //end video light////
        //about light
        document.getElementById("aboutMe").style.backgroundColor = "#fff";
        style.innerHTML += `
        #aboutAddress, #aboutP {
          color: #000;
        }
        .aboutPresent .aboutPreCont {
          background-color: #fff;
          color: #000;
        }
        .aboutPresent .aboutPreCont #aboutConTape .aboutTape {
          background-color: #F3F6FA;
        }
        `;
          //end about light////
      }
      // end light function/////
        // end functionS mood////
let mood = settings.mood;
moodScreen.onclick = function () {
  if(mood === "light"){
    darkMood();
    cootionDark();
    mood = "dark";
  }else {
    lightMood();
    cootionLight();
    mood = "light";
  }
  settings.mood = mood;
  saveSettings();
  if(isArticleOpen && currentArticleButton){
    artBlog.innerHTML = "";
    currentArticleButton.click();
  }else if(page == "home"){
    clickHome();
  }else if(page == "node"){
    clickNode();
  }else if(page == "video"){
    clickVideo();
  }else if(page == "about"){
    clickAbout();
  }
  windowMood();
};
//end mood dark/light ////
//logic language mood
  // lang EN
  function langEn() {
    btnLang.innerHTML = "En";
    // navbar En
    let ulist = btnHome.parentElement;
    ulist.style.flexDirection = "row";
    textHome.innerHTML = "Home";
    textNode.innerHTML = "Blog";
    textVideo.innerHTML = "Channel";
    textAbout.innerHTML = "About";
    // end navbar En
    // home En
    titleHome.innerHTML = "The phone world in your hands";
    titleSec.innerHTML = "Discover, Tech World";
    titleSec.style.direction = "ltr";
    titleSec.style.textAlign = "left";
    textSec.innerHTML = "Discover the latest smartphone news, and explore reviews, comparisons, and technical guides—all presented in a clear and simple style.";
    textSec.style.direction = "ltr";
    textSec.style.textAlign = "left";
    btnHomeIsNode.innerHTML = "Blog";
    btnHomeIsVideo.innerHTML = "Channel";
    titCompany.innerHTML = "Phone companies";
    // end home En///
    // node En
    inpSearch.placeholder = "Write to search for an article";
    let style = document.createElement("style");
    style.textContent = `
    .search {
  padding: 30px;
  position: relative;
}
.search #inpSearch {
  width: 100%;
  height: 45px;
  border: none;
  outline: none;
  border-radius: 20px;
  direction: ltr;
  padding: 0 50px 0 15px;
  font-size: 17px;
  font-weight: 400;
}
.search span {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 85%;
  font-size: 25px;
  color: #08A9F4;
}
    `;
    document.head.appendChild(style);
    // end node En///
    // video En
    pChn.innerHTML = "Phones & Tech at Your Fingertips";
    vidNew.innerHTML = "Latest Videos";
    vidAll.innerHTML = "View All >";
    vidAll.parentElement.style.flexDirection = "row";
    btnToChanel.innerHTML = "Visit";
    btnToSubscrip.innerHTML = "Subscribe";
    btnToSubscrip.parentElement.style.flexDirection = "row-reverse";
    // end video En///
    // about En
    aboutMe.innerHTML = "About Me";
    aboutAddress.innerHTML = "Technology is closer";
    aboutAddress.style.borderRight = "none";
    aboutAddress.style.borderLeft = "3px solid #08A9F4";
    aboutAddress.style.paddingRight = "0";
    aboutAddress.style.paddingLeft = "3px";
    aboutAddress.style.direction = "ltr";
    aboutP.innerHTML = "A smartphone-focused tech platform offering clear, accessible tech knowledge.";
    aboutP.style.direction = "ltr";
    aboutP.style.textAlign = "left";
    aboutTitPre.innerHTML = "What do I offer?";
    aboutTitPre.style.textAlign = "left";
    aboutTitPre.style.direction = "ltr";
    titNewsPre.innerHTML = "Tech News";
    txtNewsPre.innerHTML = "The latest developments in the world of technology";
    titReviewPre.innerHTML = "Reviews and Comparisons";
    txtReviewPre.innerHTML = "Learn about the devices and the differences between them";
    titExplainPre.innerHTML = "Technical Explanations";
    txtExplainPre.innerHTML = "Information and explanations in a simplified format";
    let tapes = document.querySelectorAll(".aboutTape");
    let texts = [titNewsPre, txtNewsPre, titReviewPre, txtReviewPre, titExplainPre, txtExplainPre];
    for (let i = 0; i < tapes.length; i++) {
      tapes[i].style.flexDirection = "row";
    }
    texts.forEach((text) => {
      text.style.direction = "ltr";
    });
    // end about En///
  }
  // end lang En///
  // lang AR
  function langAr() {
    btnLang.innerHTML = "Ar";
    // navbar Ar
    let ulist = btnHome.parentElement;
    ulist.style.flexDirection = "row-reverse";
    textHome.innerHTML = "الرئيسية";
    textNode.innerHTML = "المدونة";
    textVideo.innerHTML = "القناة";
    textAbout.innerHTML = "نبذة";
    // end navbar Ar
    // home Ar
    titleHome.innerHTML = "عالم الهواتف بين يديك";
    titleSec.innerHTML = "أكتشف, عالم التقنية";
    titleSec.style.direction = "rtl";
    titleSec.style.textAlign = "right";
    textSec.innerHTML = "أكتشف أحدث أخبار الهواتف الذكية واطلع على المراجعات والمقارنات والشروحات التقنية بأسلوب واضح ومبسط.";
    textSec.style.direction = "rtl";
    textSec.style.textAlign = "right";
    btnHomeIsNode.innerHTML = "المدونة";
    btnHomeIsVideo.innerHTML = "القناة";
    titCompany.innerHTML = "شركات الهواتف";
    // end home Ar///
    // node Ar
    inpSearch.placeholder = "أكتب للبحث عن مقال";
    let style = document.createElement("style");
    style.textContent = `
    .search {
  padding: 30px;
  position: relative;
}
.search #inpSearch {
  width: 100%;
  height: 45px;
  border: none;
  outline: none;
  border-radius: 20px;
  direction: rtl;
  padding: 0 15px;
  font-size: 17px;
  font-weight: 400;
}
.search span {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 45px;
  font-size: 25px;
  color: #08A9F4;
}
    `;
    document.head.appendChild(style);
    // end node Ar///
    // video Ar
    pChn.innerHTML = "عالم الهواتف والتقنية بين يديك";
    vidNew.innerHTML = "أحدث الفيديوهات";
    vidAll.innerHTML = "< عرض الكل";
    vidAll.parentElement.style.flexDirection = "row-reverse";
    btnToChanel.innerHTML = "زيارة القناة";
    btnToSubscrip.innerHTML = "أشترك الأن";
    btnToSubscrip.parentElement.style.flexDirection = "row";
    // end video Ar///
    // about Ar
    aboutMe.innerHTML = "نبذة عني"
    aboutAddress.innerHTML = "التقنية أقرب إليك مما تتخيل";
    aboutAddress.style.borderRight = "3px solid #08A9F4";
    aboutAddress.style.borderLeft = "none";
    aboutAddress.style.paddingRight = "3px";
    aboutAddress.style.paddingLeft = "0";
    aboutAddress.style.direction = "rtl";
    aboutP.innerHTML = "منصة تقنية تهتم بعالم الهواتف الذكية وتقدم المعرفة التقنية بأسلوب واضح ومبسط.";
    aboutP.style.direction = "rtl";
    aboutP.style.textAlign = "right";
    aboutTitPre.innerHTML = "ماذا أقدم؟";
    aboutTitPre.style.textAlign = "right";
    aboutTitPre.style.direction = "rtl";
    titNewsPre.innerHTML = "الأخبار التفنية";
    txtNewsPre.innerHTML = "آخر المستجدات في عالم التقنية";
    titReviewPre.innerHTML = "المراجعات والمقارنات";
    txtReviewPre.innerHTML = "تعرف على الأجهزة والفروقات بينها";
    titExplainPre.innerHTML = "الشروحات التقنية";
    txtExplainPre.innerHTML = "معلومات وشروحات بشكل مبسط";
    let tapes = document.querySelectorAll(".aboutTape");
    let texts = [titNewsPre, txtNewsPre, titReviewPre, txtReviewPre, titExplainPre, txtExplainPre];
    for(let i = 0; i < tapes.length; i++){
      tapes[i].style.flexDirection = "row-reverse";
    }
    for(let i = 0; i < texts.length; i++){
      texts[i].style.direction = "rtl";
    }
    // end about Ar///
  }
  // end lang Ar///
  // on lang for ar/en
  let lang = settings.lang.toUpperCase();
  btnLang.onclick = function() {
    if(lang === "AR"){
      langEn();
      cootionEn();
      lang = "EN";
    }else {
      langAr();
      cootionAr();
      lang = "AR";
    }
    settings.lang = lang.toLowerCase();
    saveSettings();
    conArticle.innerHTML = "";
    loadArticles();
    if(isArticleOpen && currentArticleButton){
      artBlog.innerHTML = "";
      currentArticleButton.click();
    }
  };
// end logic language mood////
// logic navbar
function clickHome() {
  isArticleOpen = false;
  btnHome.style.cssText = `
  transform: translateY(-10px);
  color: ${textColor};
  background-color: ${backColor};
  border-radius: 50%;
  `;
  btnNode.style.cssText = ``;
  btnVideo.style.cssText = ``;
  btnAbout.style.cssText = ``;
  node.style.display = "none";
  video.style.display = "none";
  about.style.display = "none";
  artBlog.style.display = "none";
  home.style.display = "block";
  page = "home";
  settings.page = page;
  saveSettings();
}
btnHome.onclick = function() {
  clickHome();
  window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
      });
}
function clickNode() {
  isArticleOpen = false;
  btnNode.style.cssText = `
  transform: translateY(-10px);
  color: ${textColor};
  background-color: ${backColor};
  border-radius: 50%;
  `;
  btnHome.style.cssText = ``;
  btnVideo.style.cssText = ``;
  btnAbout.style.cssText = ``;
  home.style.display = "none";
  video.style.display = "none";
  about.style.display = "none";
  artBlog.style.display = "none";
  node.style.display = "block";
  page = "node";
  settings.page = page;
  saveSettings();
}
btnNode.onclick = function() {
  clickNode();
  window.scrollTo({
  top: 0,
  left: 0,
  behavior: "instant"
});
}
function clickVideo() {
  isArticleOpen = false;
  btnVideo.style.cssText = `
  transform: translateY(-10px);
  color: ${textColor};
  background-color: ${backColor};
  border-radius: 50%;
  `;
  btnHome.style.cssText = ``;
  btnNode.style.cssText = ``;
  btnAbout.style.cssText = ``;
  home.style.display = "none";
  node.style.display = "none";
  about.style.display = "none";
  artBlog.style.display = "none";
  video.style.display = "block";
  page = "video";
  settings.page = page;
  saveSettings();
}
btnVideo.onclick = function() {
  clickVideo();
  window.scrollTo({
  top: 0,
  left: 0,
  behavior: "instant"
});
}
function clickAbout() {
  isArticleOpen = false;
  btnAbout.style.cssText = `
  transform: translateY(-10px);
  color: ${textColor};
  background-color: ${backColor};
  border-radius: 50%;
  `;
  btnHome.style.cssText = ``;
  btnNode.style.cssText = ``;
  btnVideo.style.cssText = ``;
  home.style.display = "none";
  node.style.display = "none";
  video.style.display = "none";
  artBlog.style.display = "none";
  about.style.display = "block";
  page = "about";
  settings.page = page;
  saveSettings();
}
btnAbout.onclick = function() {
  clickAbout();
  window.scrollTo({
  top: 0,
  left: 0,
  behavior: "instant"
});
}
btnLogo.onclick = () => {
  btnHome.click();
};
btnHomeIsNode.onclick = function() {
  btnNode.click();
};
btnHomeIsVideo.onclick = function() {
  btnVideo.click();
}
// logic btns Video
let btnsVideo = [btnToChanel, vidAll];
function locationBtn() {
  location.assign("https://youtube.com/@alghmasigaming-x4?si=B21lxf690bRbIneS");
}
for(let btnssVideo of btnsVideo){
  btnssVideo.onclick = function() {
    locationBtn();
  };
}
btnToSubscrip.onclick = function() {
  location.assign("https://www.youtube.com/@alghmasigaming-x4?sub_confirmation=1");
};
  //logic is creat a conVideo
  let sourceS = [
    "https://www.youtube.com/embed/v0t1IYUoBi8",
    "https://www.youtube.com/embed/UMvfRI4uIEc",
    "https://www.youtube.com/embed/05F7TuY9Fps",
    "https://www.youtube.com/embed/XgPDIo0p4oQ",
    "https://youtube.com/embed/KbdRR8P_Seo",
    "https://youtube.com/embed/4JNInGOs09U",
    "https://youtube.com/embed/Is0vdtHdB5I",
    "https://youtube.com/embed/47HBB1V998s",
    "https://www.youtube.com/embed/1le7c5jsnS0",
    "https://www.youtube.com/embed/tr0Ssv3KHm8",
    "https://www.youtube.com/embed/u78oWZ9jHR0",
    "https://www.youtube.com/embed/NG3LkxD0y1E",
    "https://www.youtube.com/embed/4xGgB-_tJ-8",
    "https://www.youtube.com/embed/kLpXqe6q9SU"
  ];
  let imgS = [
  "https://img.youtube.com/vi/v0t1IYUoBi8/mqdefault.jpg",
  "https://img.youtube.com/vi/UMvfRI4uIEc/mqdefault.jpg",
  "https://img.youtube.com/vi/05F7TuY9Fps/mqdefault.jpg",
  "https://img.youtube.com/vi/XgPDIo0p4oQ/mqdefault.jpg",
  "https://img.youtube.com/vi/KbdRR8P_Seo/mqdefault.jpg",
  "https://img.youtube.com/vi/4JNInGOs09U/mqdefault.jpg",
  "https://img.youtube.com/vi/Is0vdtHdB5I/mqdefault.jpg",
  "https://img.youtube.com/vi/47HBB1V998s/mqdefault.jpg",
  "https://img.youtube.com/vi/1le7c5jsnS0/mqdefault.jpg",
  "https://img.youtube.com/vi/tr0Ssv3KHm8/mqdefault.jpg",
  "https://img.youtube.com/vi/u78oWZ9jHR0/mqdefault.jpg",
  "https://img.youtube.com/vi/NG3LkxD0y1E/mqdefault.jpg",
  "https://img.youtube.com/vi/4xGgB-_tJ-8/mqdefault.jpg",
  "https://img.youtube.com/vi/kLpXqe6q9SU/mqdefault.jpg"
];
  for(let i = 0; i < sourceS.length; i++){
    let conVideoDiv = document.createElement("div");
    let conVideoIMG = document.createElement("img");
    conVideoDiv.className = "conVideo";
    conVideoDiv.appendChild(conVideoIMG);
    conVideoIMG.src = imgS[i];
    
    conVideoIMG.onclick = () => {
      location.href = sourceS[i];
    };
    document.getElementsByClassName("videoList")[0].appendChild(conVideoDiv);
    //conVideoDiv.style.display = "none";
  };
// end logic btns Video///
if(mood === "dark"){
  darkMood();
}else{
  lightMood();
}
if(lang === "EN"){
  langEn();
}else {
  langAr();
}
if(settings.page === "home"){
  clickHome();
}else if(settings.page === "node"){
  clickNode();
}else if(settings.page === "video"){
  clickVideo();
}else if(settings.page === "about"){
  clickAbout();
}
// loading page edit
if(mood === "light"){
  loadingScreen.style.backgroundColor = "#fff";
  loadingScreen.children[1].style.color = "#000";
}else {
  loadingScreen.style.backgroundColor = "#000";
  loadingScreen.children[1].style.color = "#fff";
}
if(lang === "AR"){
  loadingScreen.children[1].textContent = "يرجى الأنتظار...";
  loadingScreen.children[1].style.direction = "rtl";
}else {
  loadingScreen.children[1].textContent = "Please wait...";
}
window.addEventListener("load", function() {
  setTimeout(function() {
    document.getElementById("loadingScreen").remove();
  } , 2000);
});
  //end loading page edit
  // imgEvent function
  function imageEvent() {
    imgEventPar;
    let images = [
  "https://unboxinggeeks.com/wp-content/uploads/2026/07/%D9%87%D8%A7%D8%AA%D9%81-xiaomi-18-pro-max-%D9%8A%D8%B8%D9%87%D8%B1-%D8%A8%D8%A3%D8%AD%D8%AF%D8%AB-%D8%A7%D9%84%D8%AA%D8%B3%D8%B1%D9%8A%D8%A8%D8%A7%D8%AA-%D8%A8%D8%A8%D8%B9%D8%B6-%D8%A7%D9%84%D8%AA%D8%B1%D9%82%D9%8A%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D9%81%D8%A7%D8%AC%D8%A6%D8%A9.jpg",
  "https://cdn.mobilecity.vn/mobilecity-vn/images/2026/10/red-magic-12-pro-plus-ra-mat-15-10-2026-camera.jpg",
  "https://m-cdn.phonearena.com/images/article/102319-wide-two_1200/The-best-camera-phones-in-2026.jpg",
  "https://c76c7bbc41.mjedge.net/wp-content/uploads/tc/2026/08/Google-Pixel-11-Pro-XL.jpg",
  "https://images.gizbot.com/webp/img/2026/09/snapdragon-8-elite-gen-6-extreme-66351790129984.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQesxxOUhZrp7jW0Ai4OeAHVT-7bmU2XcsmnYLSCXkwuCWkI_RGX8MdI1U&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQagw6f9S5wCtLqI1BiY7JLped2IFfXkVtYd3PHQ3cx261ybSMz5UBbXBg&s=10"
];
    imgEvent.src = images[0];
    let i = 0;
    setInterval(function() {
      imgEvent.src = images[i];
      i++;
      if(i == images.length){
        i = 0;
      }
    }, 3000);
    
  }
  imageEvent();
    // end imgEvent function
// أعداد كامل للمقالات من خلال الجلب من ملف JSON
async function loadArticles() {
  let appJson = await fetch("app.json");
  let dateJson = await appJson.json();
  dateJson.articles.forEach(function(article){
    if(!article.id && !article.src && !article.date && !article.type && !article.title){
      console.error("أحد الكائنات أو خصائص الكائنات فارغ في ملف المقالات، يرجى التأكد منه والمحاولة مرة أخرى");
      return;
    }
    let card = document.createElement("div");
    let imgCon = document.createElement("div");
    let img = document.createElement("img");
    let status = document.createElement("div");
    let date = document.createElement("p");
    let type = document.createElement("p");
    let dot = document.createElement("span");
    let title = document.createElement("div");
    let buttonCon = document.createElement("div");
    let button = document.createElement("button");
    // add class name
    card.className = "article";
    imgCon.className = "imgArt";
    status.className = "sta";
    date.className = "date";
    type.className = "type";
    title.className = "artTitle";
    buttonCon.className = "artConButton";
    button.id = article.id;
    // add date
    img.src = article.src;
    img.alt = article.title;
    date.textContent = article.date;
    dot.textContent = "• ";
    if(lang == "AR"){
      type.textContent = article.typeAr;
      title.textContent = article.titleAr;
      type.style.direction = "rtl";
      title.style.direction = "rtl";
      button.innerHTML = "أكمل المزيد »";
      button.style.direction = 'rtl';
      status.style.flexDirection = "row";
      buttonCon.style.justifyContent = "start";
    }else{
      type.textContent = article.typeEn;
      title.textContent = article.titleEn;
      type.style.direction = "ltr";
      title.style.direction = "ltr";
      button.innerHTML = "more >";
      button.style.direction = 'ltr';
      status.style.flexDirection = "row-reverse";
      buttonCon.style.justifyContent = "end";
    }
    // ترتيب العناصر داخل العناصر
    imgCon.appendChild(img);
    status.appendChild(date);
    status.appendChild(type);
    type.appendChild(dot);
    buttonCon.appendChild(button);
    card.appendChild(imgCon);
    card.appendChild(status);
    card.appendChild(title);
    card.appendChild(buttonCon);
    // إضافة البطاقة إلى حاوية البطاقات
    conArticle.appendChild(card);
    button.onclick = function() {
      isArticleOpen = true;
      currentArticleButton = button;
      // إخفاء الصفحات الأخرى
      home.style.display = "none";
      node.style.display = "none";
      video.style.display = "none";
      about.style.display = "none";
      // إظهار المقال
      artBlog.style.display = "block";
      // حذف محتوى المقال السابق
      artBlog.innerHTML = "";
      let imaginaryBlog = document.createElement("div");
      let hr1 = document.createElement("hr");
      let conImgBlog = document.createElement("div");
      let conImgBlogIMG = document.createElement("img");//date
      let sta = document.createElement("div");
      let dateART = document.createElement("p");//date
      let typeART = document.createElement("p");//date
      let artTitle = document.createElement("div");//date
      let hr2 = document.createElement("hr");
      let conTextBlog = document.createElement("div");
      let txtDisgBlLET;
      let txtPerfoBlLET;
      let txtBetterBlLET;
      let txtInfoBlLET;
      let typeLET;
      let titleLET;
      let titTxtBlDisg;
      let titTxtBlPerfo;
      let titTxtBlBetter;
      let titTxtBlInfo;
      if(lang == "AR"){
        txtDisgBlLET = article.txtDisgBlAr;
        txtPerfoBlLET = article.txtPerfoBlAr;
        txtBetterBlLET = article.txtBetterBlAr;
        txtInfoBlLET = article.txtInfoBlAr;
        typeLET = article.typeAr;
        titleLET = article.titleAr;
        titTxtBlDisg = "التصميم والشاشة";
        titTxtBlPerfo = "المعالج الأداء";
        titTxtBlBetter = "التبريد والبطارية";
        titTxtBlInfo = "الخلاصة";
        // style
        sta.style.flexDirection = "row";
        typeART.style.flexDirection = "row-reverse";
        artTitle.style.direction = "rtl";
        conTextBlog.style.direction = "rtl";
      }else {
        txtDisgBlLET = article.txtDisgBlEn;
        txtPerfoBlLET = article.txtPerfoBlEn;
        txtBetterBlLET = article.txtBetterBlEn;
        txtInfoBlLET = article.txtInfoBlEn;
        typeLET = article.typeEn;
        titleLET = article.titleEn;
        titTxtBlDisg = "Design and Display";
        titTxtBlPerfo = "Processor and Performance";
        titTxtBlBetter = "Cooling and Battery";
        titTxtBlInfo = "Conclusion";
        // style
        sta.style.flexDirection = "row-reverse";
        typeART.style.flexDirection = "row";
        artTitle.style.direction = "ltr";
        conTextBlog.style.direction = "ltr";
      }
      conTextBlog.innerHTML = `
      <div class="conTxtBl">
          <h4 class="titTxtBl">${titTxtBlDisg}</h4>
          <p id="txtDisgBl">
            ${txtDisgBlLET}
          </p>
        </div>
        <div class="conTxtBl">
          <h4 class="titTxtBl">${titTxtBlPerfo}</h4>
          <p id="txtPerfoBl">
            ${txtPerfoBlLET}
          </p>
        </div>
        <div class="conTxtBl">
          <h4 class="titTxtBl">${titTxtBlBetter}</h4>
          <p id="txtBetterBl">
            ${txtBetterBlLET}
          </p>
        </div>
        <div class="conTxtBl">
          <h4 class="titTxtBl">${titTxtBlInfo}</h4>
          <p id="txtInfoBl">
            ${txtInfoBlLET}
          </p>
        </div>
      `;
      let adsArtBlog = document.createElement("div");
      let adsArtBlogIMG = document.createElement("img");
      let imaginaryBlog2 = document.createElement("div");
      // add className to element
      imaginaryBlog.className = "imaginary";
      conImgBlog.className = "conImgBlog";
      sta.className = "sta";
      dateART.className = "date";
      typeART.className = "type";
      artTitle.className = "artTitle";
      conTextBlog.className = "conTextBlog";
      adsArtBlog.className = "adsArtBlog";
      imaginaryBlog2.className = "Imaginary";
      // add element to container
      artBlog.appendChild(imaginaryBlog);
      artBlog.appendChild(hr1);
      artBlog.appendChild(conImgBlog);
      conImgBlog.appendChild(conImgBlogIMG);
      artBlog.appendChild(sta);
      sta.appendChild(dateART);
      sta.appendChild(typeART);
      artBlog.appendChild(artTitle);
      artBlog.appendChild(hr2);
      artBlog.appendChild(conTextBlog);
      artBlog.appendChild(adsArtBlog);
      adsArtBlog.appendChild(adsArtBlogIMG);
      artBlog.appendChild(imaginaryBlog2);
      // add textContent AR/EN
      conImgBlogIMG.src = article.src;
      dateART.textContent = article.date;
      typeART.innerHTML = typeLET + "<span>• </span>";
      if (article.imgAds) {
        adsArtBlogIMG.src = article.imgAds;
      } else {
        let colorAdsBlog;
        if(mood == "dark"){
          colorAdsBlog = "#000";
        }else {
          colorAdsBlog = "#fff";
        }
        adsArtBlog.style.backgroundColor = colorAdsBlog;
        if(lang == "AR"){
          adsArtBlog.textContent = `
          مساحة أعلانية فارغة
          يمكنك الحصول عليها عبر التواصل معنا
          `;
          adsArtBlog.style.direction = "rtl";
          adsArtBlog.style.textAlign = "center";
        }else{
          adsArtBlog.textContent = `
          Available advertising space—contact us to secure it.
          `;
          adsArtBlog.style.direction = "ltr";
          adsArtBlog.style.textAlign = "center";
        }
      }
      artTitle.textContent = titleLET;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
      });
      adsArtBlogIMG.onclick = () => {
        location.href = article.toAds;
      };
    };
  });
}
loadArticles();
// search logic
inpSearch.addEventListener("input", function(){
  let searchValue = inpSearch.value.trim().toLowerCase();
  let articles = conArticle.querySelectorAll(".article");
  articles.forEach(function(article){
    let articleText = article.textContent.toLowerCase();
    if(articleText.includes(searchValue)){
      article.style.display = "";
    }else{
      article.style.display = "none";
    }
  });
});
// ar logic a cootion in page about
function cootionAr() {
  titCootion.textContent = "لنتعاون معآ";
  quCootion.textContent = "هل لديك مشروع أو فرصة تعاون؟";
  pCootion.textContent = "يسعدني التواصل معك بشأن الإعلانات، والشراكات، والخدمات والاستفسارات. لا تتردد في مراسلتي!";
  btnSmsCootion.children[1].textContent = "تواصل عبر واتساب";
  btnMailCootion.children[1].textContent = "تواصل عبر البريد الإلكتروني";
  ftrCootion.textContent = "ALQHMASI PHONE · مرحباً بك دائماً";
  btnSmsCootion.style.flexDirection = "row";
  btnMailCootion.style.flexDirection = "row";
  cootion.style.direction = "rtl";
}
// en logic a cootion in page about
function cootionEn() {
  titCootion.textContent = "Let's cooperate";
  quCootion.textContent = "Do you have a project or an opportunity for collaboration?";
  pCootion.textContent = "I would be happy to hear from you regarding advertisements, partnerships, services, or any other inquiries. Please feel free to reach out!";
  btnSmsCootion.children[1].textContent = "Connect via WhatsApp";
  btnMailCootion.children[1].textContent = "Connect via email";
  ftrCootion.textContent = "ALQHMASI PHONE · You are always welcome";
  btnSmsCootion.style.flexDirection = "row-reverse";
  btnMailCootion.style.flexDirection = "row-reverse";
  cootion.style.direction = "ltr";
}
// light logic a cootion
function cootionLight() {
  cootion.style.backgroundColor = "#fff";
  cootion.style.color = "#000";
  btnSmsCootion.style.color = "#fff";
  btnMailCootion.style.color = "#000";
}
// dark logic a cootion
function cootionDark() {
  cootion.style.backgroundColor = "#000";
  cootion.style.color = "#fff";
  btnSmsCootion.style.color = "#000";
  btnMailCootion.style.color = "#fff";
}
// if logic a cootion
if(mood == "light"){
  cootionLight();
}else{
  cootionDark();
}
if(lang == "AR"){
  cootionAr();
}else{
  cootionEn();
}
// on click logic a cootion
btnSmsCootion.onclick = () => {
  window.location.href = "https://wa.me/218910445291?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D8%B9%D8%A7%D9%88%D9%86%2F%D8%AE%D8%AF%D9%85%D8%A9%20%D9%85%D9%86%D9%83.";
};
// on click logic a cootion
btnMailCootion.onclick = () => {
  location.href = "mailto:frjalqhmasy@gmail.com";
};