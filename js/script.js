window.onload = () => {
  let h = new Date().getHours();
  document.getElementById("img").src = h <= 17 ? "assets/sun_hdv.jpg" : "assets/moon2.jpg";
};
function showImg(){ document.getElementById("img").style.display="block"; }
function hideImg(){ document.getElementById("img").style.display="none"; }
function incFont(){ let t=document.getElementById("title"); t.style.fontSize=(parseInt(t.style.fontSize||28)+2)+"px"; }
function decFont(){ let t=document.getElementById("title"); t.style.fontSize=(parseInt(t.style.fontSize||28)-2)+"px"; }
