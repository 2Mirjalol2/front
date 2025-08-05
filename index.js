const $ = document
const bomdodHtml = document.querySelector("#bomdod"),
      peshinHtml = $.querySelector("#peshin"),
      asrHtml = $.querySelector("#asr"),
      shomHtml = $.querySelector("#shom"),
      huftonHtml = $.querySelector("#hufton"),
      Select = $.querySelector("#select"),
      city = $.querySelector("#city"),
      clockHtml = $.querySelector("#clock") 

      

const renderNamozTime = (region = "Toshkent") => {
    fetch(`https://islomapi.uz/api/present/day?region=${region}`)
    .then((res) => res.json())
    .then(({ times }) => {
        const { tong_saharlik, peshin, asr, shom_iftor, hufton } = times;
        bomdodHtml.innerHTML = tong_saharlik;
        peshinHtml.innerHTML = peshin;
        asrHtml.innerHTML = asr;
        shomHtml.innerHTML = shom_iftor;
        huftonHtml.innerHTML = hufton;
    })
}


Select.addEventListener("change", (e) => {
    renderNamozTime(e.target.value)
    city.innerHTML = e.target.options[e.target.selectedIndex].text;
})


renderNamozTime();


const updateClock = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    clockHtml.innerHTML = `${hours}:${minutes}:${seconds}`;
};


updateClock();
setInterval(updateClock, 1000);