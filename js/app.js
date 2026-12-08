(() => {
  const basicButton = document.querySelector("#basicSelect");
  const basicOptions = document.querySelector("#basicOptions");
  const basicValue = document.querySelector("#basicValue");
  const basicIcon = document.querySelector("#basicIcon");
  const premiumSelector = document.querySelector("#premiumSelector");
  const activeSlider = document.querySelector("#activeSlider");
  const premiumOptions = [...document.querySelectorAll(".premium-option")];
  const premiumDropdownButton = document.querySelector("#premiumDropdownButton");
  const premiumDropdown = document.querySelector("#premiumDropdown");
  const premiumDropdownText = document.querySelector("#premiumDropdownText");
  const premiumDropdownIcon = document.querySelector("#premiumDropdownIcon");
  let selectedValue = "private";

  const icons = {private:"▣",public:"◎"};
  const labels = {private:"Private",public:"Public"};

  function setBasicValue(value) {
    basicValue.textContent = labels[value];
    basicIcon.textContent = icons[value];
    basicButton.setAttribute("aria-expanded","false");
    basicOptions.hidden = true;
  }
  basicButton.addEventListener("click", () => {
    const open = basicButton.getAttribute("aria-expanded") !== "true";
    basicButton.setAttribute("aria-expanded",String(open));
    basicOptions.hidden = !open;
  });
  basicOptions.addEventListener("click",event=>{
    const option=event.target.closest("[data-value]");
    if(!option)return;
    setBasicValue(option.dataset.value);
  });

  function setSelectedValue(value, animate=true) {
    selectedValue = value;
    activeSlider.classList.toggle("public",value==="public");
    if(animate){
      activeSlider.classList.remove("moving");
      void activeSlider.offsetWidth;
      activeSlider.classList.add("moving");
    }
    premiumOptions.forEach(option=>{
      const active=option.dataset.value===value;
      option.classList.toggle("selected",active);
      option.setAttribute("aria-pressed",String(active));
    });
    premiumDropdownText.textContent=labels[value];
    premiumDropdownIcon.textContent=icons[value];
    premiumDropdown.setAttribute("aria-hidden","true");
    premiumDropdownButton.setAttribute("aria-expanded","false");
    premiumDropdown.hidden=true;
  }
  premiumSelector.addEventListener("click",event=>{
    const option=event.target.closest(".premium-option");
    if(option)setSelectedValue(option.dataset.value);
  });
  premiumDropdownButton.addEventListener("click",()=>{
    const open=premiumDropdownButton.getAttribute("aria-expanded")!=="true";
    premiumDropdownButton.setAttribute("aria-expanded",String(open));
    premiumDropdown.hidden=!open;
  });
  premiumDropdown.addEventListener("click",event=>{
    const option=event.target.closest("[data-value]");
    if(option)setSelectedValue(option.dataset.value);
  });
  document.addEventListener("click",event=>{
    if(!event.target.closest(".basic-select-wrap")){
      basicOptions.hidden=true;
      basicButton.setAttribute("aria-expanded","false");
    }
    if(!event.target.closest(".premium-dropdown-wrap")){
      premiumDropdown.hidden=true;
      premiumDropdownButton.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){
      basicOptions.hidden=true;
      basicButton.setAttribute("aria-expanded","false");
      premiumDropdown.hidden=true;
      premiumDropdownButton.setAttribute("aria-expanded","false");
    }
  });
  setSelectedValue("private",false);
})();