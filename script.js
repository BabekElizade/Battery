function func(){
    navigator.getBattery().then(function(battery){
        let level = battery.level * 100;
        document.getElementById("per").innerHTML = level+"%";

        let check = battery.charging
        let cls1 = document.querySelector(".charging-check i")
        if(check){
            cls1.style.color = "green"
        }else{
            cls1.style.color = "transparent"
        }


        let cls = document.querySelector(".battery-liquid");
        cls.style.height = level+"%";
        if(level >= 80){
            cls.style.backgroundColor = "rgba(41, 220, 11, 0.7)"; // Yaşıl
        } else if(level >= 60){
            cls.style.backgroundColor = "rgba(255, 223, 0, 0.7)"; // Sarı
        } else if(level >= 30){
            cls.style.backgroundColor = "rgba(255, 140, 0, 0.7)"; // Narıncı
        } else {
            cls.style.backgroundColor = "rgba(255, 0, 0, 0.7)"; // Qırmızı
        }

    })
}

window.onload = function(){
    func();
    setInterval(func)
}

