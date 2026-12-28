const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname,'../js/script.js'),'utf8');
const recommend = new Function(script.slice(script.indexOf('const normalizeGate='),script.indexOf('function productLinks('))+'\nreturn PSRecommend;')();
const scenarios = [
  [
    [
      "Klizna kapija 3 m 200 kg sa wifi"
    ],
    "Nice Road 400",
    "BiDi-WiFi"
  ],
  [
    [
      "Klizna kapija",
      "Širina prolaza?",
      "6 m",
      "Dužina krila?",
      "5 m",
      "Masa?",
      "500 kg",
      "Koliko puta?",
      "10 dnevno"
    ],
    "Podaci se ne slažu",
    null,
    false
  ],
  [
    [
      "Klizna kapija 7 m 500 kg 10 puta dnevno"
    ],
    "FAAC 741 C"
  ],
  [
    [
      "Klizna kapija 4 m 400 kg WiFi"
    ],
    // Robo 600 + BiDi-WiFi is a confirmed compatible alternative, with reserve over 400 kg.
    "Nice Robo 600",
    "BiDi-WiFi"
  ],
  [
    [
      "Klizna kapija 7 m 1000 kg"
    ],
    "FAAC 844 C"
  ],
  [
    [
      "Klizna kapija 5 m 300 kg industrijska 50 puta na sat"
    ],
    "FAAC C720"
  ],
  [
    [
      "Klizna kapija 12 m 600 kg intenzivno"
    ],
    "FAAC C721"
  ],
  [
    [
      "Klizna kapija 20 m 2000 kg trofazno"
    ],
    "FAAC 884 MC 3PH"
  ],
  [
    [
      "Klizna kapija 3 m 200 kg zapinje"
    ],
    "pozovite servisera",
    null,
    false
  ],
  [
    [
      "Klizna kapija 3 m"
    ],
    "masa",
    null,
    false
  ],
  [
    [
      "Klizna kapija 3m 200kg",
      "Preporučujem Nice Road 400",
      "Želim Wi-Fi"
    ],
    "BiDi-WiFi"
  ],
  [
    [
      "Двокрилна капија, 2 m по крилу 150 kg по крилу"
    ],
    "Nice TOO3024"
  ],
  [
    [
      "Dvokrilna kapija 2 m po krilu 200kg po krilu širok stub"
    ],
    "FAAC 392 C"
  ],
  [
    [
      "Dvokrilna kapija 2.5 m po krilu 200 kg po krilu sa Wi-Fi"
    ],
    "Nice Toona TO4024",
    "BiDi-WiFi"
  ],
  [
    [
      "Krilna kapija 4 m po krilu 200 kg po krilu"
    ],
    "Nice Toona TO5024"
  ],
  [
    [
      "Krilna kapija 6m po krilu 600kg po krilu"
    ],
    "proračun",
    null,
    false
  ],
  [
    [
      "Rampa za parking prolaz 4m 300 vozila dnevno"
    ],
    "FAAC B614"
  ],
  [
    [
      "Rampa 7m 150 vozila dnevno"
    ],
    "FAAC B680H"
  ],
  [
    [
      "Parking rampa 8.2m"
    ],
    "Nice L9BAR"
  ],
  [
    [
      "Rampa 10 m"
    ],
    "dva kraka",
    null,
    false
  ],
  [
    [
      "Garažna sekciona vrata 2.5 x 2.2 m"
    ],
    "Nice Spido 600"
  ],
  [
    [
      "Garažna vrata 3 x 2.5 m sa Wi-Fi"
    ],
    "Nice Spider 800W"
  ],
  [
    [
      "Garažna vrata 4 x 3.5 m 100 ciklusa dnevno"
    ],
    "Nice Spider 1200BLW"
  ],
  [
    [
      "Garažna rolo vrata 3 x 2.5 m"
    ],
    "rolo",
    null,
    false
  ],
  [
    [
      "Klizna kapija 3m 200kg",
      "Odgovor",
      "Motor ne radi"
    ],
    null
  ],
  [
    [
      "Klizna kapija 3m 200kg",
      "Odgovor",
      "Parking rampa 4m"
    ],
    "FAAC B614"
  ]
];
for (const [history, expected, second, ready] of scenarios) {
 const r = recommend(history);
 if (expected === null) assert.equal(r,null,history.join(' | '));
 else {assert.ok(r?.odgovor.includes(expected),history.join(' | ')); if(second)assert.ok(r.odgovor.includes(second)); if(ready!==undefined)assert.equal(r.ready,ready); for(const [,url] of r.links)assert.ok(fs.existsSync(path.join(__dirname,'..',url)),url);}
}
console.log(scenarios.length+' chatbot scenarios passed');

const guard = new Function(script.slice(script.indexOf('const normalizeGate='),script.indexOf('function PSRecommend('))+'\nreturn serviceReply;')();
for(const text of ['Kapija sama kreće','Рампа не стаје','Kapija udara','Motor dimi','Kapija ne reaguje na prepreku']){
 const r=guard(text);assert.match(r.odgovor,/Obustavite korišćenje/);assert.equal(r.ready,false);
}
for(const text of ['Motor ne radi','Kako da resetujem centralu?','Како да премостим сензор?']){
 const r=guard(text);assert.equal(r.links[0][1],'dijagnostika-kapije.html');assert.equal(r.ready,false);
}
assert.equal(guard('Klizna kapija 3 m 200 kg sa WiFi'),null);
console.log('PASS service guard');
