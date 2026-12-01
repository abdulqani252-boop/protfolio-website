const projects=[
{t:"LED-Ampel",s:"done",d:"Eine Ampel mit Rot, Gelb und Grün und einer Fussgängertaste. Nach dem Tastendruck wechselt die Ampel im richtigen Ablauf.",n:"Zeigt, wie Verkehrsampeln gesteuert werden. Hilft Fussgängern, sicher die Strasse zu überqueren.",p:"Arduino Uno, 3 LEDs, Taster, Widerstände",l:"digitale Ein- und Ausgänge, Timer, Vorwiderstände berechnen",v:""},
{t:"Temperaturanzeige",s:"done",d:"Misst Temperatur und Luftfeuchtigkeit und zeigt beides auf einem LCD an.",n:"Hilft zu Hause oder im Klassenzimmer zu sehen, wann gelüftet oder geheizt werden sollte.",p:"Arduino, DHT11, LCD-Display",l:"Sensoren auslesen, Bibliotheken, Display ansteuern",v:""},
{t:"Automatisches Nachtlicht",s:"done",d:"Ein Lichtsensor misst die Helligkeit. Wird es dunkel, geht die LED automatisch an.",n:"Spart Strom und hilft nachts, den Weg zu finden, zum Beispiel im Flur oder Kinderzimmer.",p:"Arduino, LDR, LED, Widerstände",l:"analoge Eingänge, Spannungsteiler, Schwellenwerte",v:""},
{t:"Servo mit Potentiometer",s:"done",d:"Der Servo-Motor folgt der Stellung eines Drehreglers.",n:"Das Grundprinzip für Roboterarme, Klappen und Lenkungen, die Menschen bei Arbeit und Alltag unterstützen.",p:"Arduino, Servo SG90, Potentiometer",l:"PWM, Servo-Steuerung, Werte umrechnen (map)",v:""},
{t:"WLAN-Wetterstation",s:"wip",d:"Der ESP32 misst Wetterdaten und zeigt sie auf einer Webseite im WLAN an.",n:"Zeigt Wetterdaten von überall im Haus auf dem Handy, ohne zusätzliche App.",p:"ESP32, BME280",l:"WLAN, Webserver, I2C",v:""},
{t:"Abstandsmesser",s:"wip",d:"Misst die Entfernung zu einem Objekt in Zentimetern und zeigt sie an.",n:"Das Prinzip hinter Einparksensoren und Füllstandsmessung.",p:"Arduino, HC-SR04, LCD",l:"Ultraschall, Zeitmessung",v:""},
{t:"Bewegungsmelder-Alarm",s:"wip",d:"Ein Alarmton ertönt, sobald eine Bewegung erkannt wird.",n:"Schützt Räume vor Einbruch und schaltet im Flur automatisch das Licht ein.",p:"Arduino, PIR-Sensor, Buzzer",l:"Sensorlogik, Entprellen",v:""},
{t:"WLAN-Relais (Smart Home)",s:"wip",d:"Eine Lampe wird über eine Webseite im WLAN ein- und ausgeschaltet.",n:"Hilft Menschen, die nicht aufstehen können, Geräte bequem zu bedienen.",p:"ESP32, Relaismodul",l:"Webserver, Relais, Sicherheit bei 230 V",v:""},
{t:"Einparkhilfe",s:"plan",d:"Der Piepton wird schneller, je näher ein Hindernis kommt.",n:"Verhindert Kratzer und Unfälle beim Einparken.",p:"Arduino, HC-SR04, Buzzer, LEDs",l:"Sensorwerte auswerten",v:""},
{t:"Schrittmotor-Steuerung",s:"plan",d:"Ein Schrittmotor dreht sich um einen genau eingestellten Winkel.",n:"Wird in 3D-Druckern, Kameras und Maschinen für exakte Bewegungen verwendet.",p:"Arduino, 28BYJ-48, ULN2003",l:"Motortreiber, Schritte berechnen",v:""},
{t:"IR-Fernbedienung",s:"plan",d:"LEDs und Relais werden mit einer Infrarot-Fernbedienung geschaltet.",n:"Zeigt, wie Fernbedienungen von Fernseher und Co. funktionieren.",p:"Arduino, IR-Empfänger, Fernbedienung",l:"Signale dekodieren",v:""},
{t:"Bluetooth-Steuerung",s:"plan",d:"LED oder Motor werden per Handy-App gesteuert.",n:"Macht Geräte per Smartphone bedienbar, ohne Kabel.",p:"ESP32 (Bluetooth), LED",l:"drahtlose Kommunikation",v:""},
{t:"Digitale Uhr",s:"plan",d:"Zeigt Uhrzeit und Datum auf einem Display, auch nach einem Stromausfall.",n:"Eine genaue Uhr für Schreibtisch oder Werkstatt.",p:"Arduino, RTC DS3231, LCD",l:"I2C-Bus, Echtzeituhr",v:""},
{t:"Pflanzen-Bewässerung",s:"plan",d:"Eine Pumpe startet automatisch, wenn die Erde zu trocken ist.",n:"Hält Pflanzen gesund, auch wenn man im Urlaub ist, und spart Wasser.",p:"Arduino, Feuchtesensor, Pumpe, Relais",l:"Regelung, Relais",v:""},
{t:"RFID-Türschloss",s:"plan",d:"Ein Servo öffnet das Schloss nur mit der richtigen Karte.",n:"Zeigt, wie Zugangssysteme in Firmen und Hotels funktionieren.",p:"Arduino, RC522, Servo",l:"SPI, Zugangskontrolle",v:""},
{t:"Hindernis-Auto",s:"plan",d:"Ein kleines Auto fährt selbstständig und weicht Hindernissen aus.",n:"Das Prinzip hinter Saugrobotern und autonomen Fahrzeugen.",p:"Arduino, Motor-Shield, Ultraschall",l:"Motoren und Sensorik",v:""},
{t:"Code-Schloss",s:"plan",d:"Die Tür öffnet sich erst nach Eingabe des richtigen PINs.",n:"Schützt Schränke, Räume und Werkzeug vor unbefugtem Zugriff.",p:"Arduino, 4x4-Tastatur, LCD, Servo",l:"Eingabe, Logik, Speicher",v:""}
];
// s: "done" = fertig, "wip" = in Arbeit, "plan" = geplant. Video: v:"videos/name.mp4" oder YouTube-Embed-Link.
const order={done:0,wip:1,plan:2},lbl={done:"Fertig",wip:"In Arbeit",plan:"Geplant"};
projects.sort((a,b)=>order[a.s]-order[b.s]);
const grid=document.getElementById("grid");
function mk(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function tg(s){return mk("span","tag "+s,lbl[s]);}
function render(f){
  grid.innerHTML="";
  projects.filter(x=>f==="all"||x.s===f).forEach(x=>{
    const c=mk("div","card click");c.tabIndex=0;c.setAttribute("role","button");
    const h=mk("h3","",x.t+" ");h.appendChild(tg(x.s));
    c.append(h,mk("p","",x.d),mk("div","more","Details ansehen →"));
    c.onclick=()=>openP(x);
    c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openP(x);}};
    grid.appendChild(c);
  });
}
function sec(title,txt){const d=mk("div","sec");d.append(mk("h4","",title),mk("p","",txt));return d;}
function video(x){
  const w=mk("div","vid");
  if(x.v){
    if(/youtube|youtu\.be|vimeo/.test(x.v)){const i=document.createElement("iframe");i.src=x.v;i.allowFullscreen=true;i.title=x.t;w.appendChild(i);}
    else{const v=document.createElement("video");v.src=x.v;v.controls=true;v.playsInline=true;w.appendChild(v);}
  }else{w.classList.add("empty");w.textContent=x.s==="done"?"Video folgt in Kürze":"Video folgt, sobald das Projekt fertig ist";}
  return w;
}
function openP(x){
  closeP();
  const o=mk("div","modal");o.id="modal";
  const b=mk("div","box");
  const cl=mk("button","close","✕");cl.setAttribute("aria-label","Schliessen");cl.onclick=closeP;
  const h=mk("h3","",x.t+" ");h.appendChild(tg(x.s));
  b.append(cl,h,video(x),sec("Beschreibung",x.d),sec("Wem hilft es? Wozu dient es?",x.n),sec("Bauteile",x.p),sec(x.s==="done"?"Was ich gelernt habe":"Lernziel",x.l));
  o.appendChild(b);o.onclick=e=>{if(e.target===o)closeP();};
  document.body.appendChild(o);document.body.style.overflow="hidden";
}
function closeP(){const m=document.getElementById("modal");if(m)m.remove();document.body.style.overflow="";}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeP();});
document.querySelectorAll("button.f").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("button.f").forEach(o=>o.classList.remove("on"));
  b.classList.add("on");render(b.dataset.f);
});
render("all");
const names=["home","about","zertifikate","kontakt"];
function route(){
  let h=location.hash.replace("#","");if(!names.includes(h))h="home";
  names.forEach(n=>{document.getElementById(n).classList.toggle("on",n===h)});
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));
}
window.addEventListener("hashchange",route);route();
