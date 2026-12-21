import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";var t,n,r,i,a,o,s,c;function l(){return(l=e((()=>{t=JSON.stringify({greeting:`Hello, World!`,farewell:`See you tomorrow`,items:{cart:`Your cart is empty`}},null,2),n=`<?xml version="1.0" encoding="UTF-8"?>
<xliff xmlns="urn:oasis:names:tc:xliff:document:2.2" version="2.2" srcLang="en" trgLang="fr">
  <file id="app.json" original="app.json">
    <unit id="greeting">
      <segment>
        <source>Hello, World!</source>
      </segment>
    </unit>
    <unit id="farewell">
      <segment>
        <source>See you tomorrow</source>
      </segment>
    </unit>
    <unit id="cart.empty">
      <segment>
        <source>Your cart is empty</source>
      </segment>
    </unit>
  </file>
</xliff>
`,r=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Welcome</title>
  </head>
  <body>
    <h1>Welcome aboard</h1>
    <p>Thanks for trying <strong>kapi</strong>. Edit this file and run a command.</p>
    <a href="/docs">Read the documentation</a>
  </body>
</html>
`,i=`# Project Title

Thanks for trying **kapi**. This README is a sample Markdown document.

## Getting started

- Install the CLI
- Run \`kapi inspect --stats README.md\`
- See the extracted segments

Read more in the [documentation](https://neokapi.github.io).
`,a=`# Application strings
app.title = Welcome aboard
app.greeting = Hello, World!
app.farewell = See you tomorrow
cart.empty = Your cart is empty
`,o=`<?xml version="1.0" encoding="utf-8"?>
<resources>
  <string name="app_name">Welcome aboard</string>
  <string name="greeting">Hello, World!</string>
  <string name="farewell">See you tomorrow</string>
  <string name="cart_empty">Your cart is empty</string>
</resources>
`,s=JSON.stringify({sourceLanguage:`en`,strings:{greeting:{localizations:{en:{stringUnit:{state:`translated`,value:`Hello, World!`}}}},farewell:{localizations:{en:{stringUnit:{state:`translated`,value:`See you tomorrow`}}}},"cart.empty":{localizations:{en:{stringUnit:{state:`translated`,value:`Your cart is empty`}}}}},version:`1.0`},null,2),c={"messages.json":{name:`messages.json`,content:t},"app.xliff":{name:`app.xliff`,content:n},"page.html":{name:`page.html`,content:r},"README.md":{name:`README.md`,content:i},"app.properties":{name:`app.properties`,content:a},"strings.xml":{name:`strings.xml`,content:o},"Localizable.xcstrings":{name:`Localizable.xcstrings`,content:s}},Object.keys(c)})))()}function u(e){let t=function(e){return c[e]}(e);if(!t)throw Error(`unknown fixture: ${e}`);return{path:t.name,content:t.content}}function d(e){let t=e.map(([e,t])=>({id:`mem:en-fr:${e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}`,hintSrcLang:`en`,variants:{en:[{text:e}],fr:[{text:t}]},created:g,updated:g})).sort((e,t)=>e.id<t.id?-1:+(e.id>t.id));return JSON.stringify({schemaVersion:`1.0`,kind:`kapi-memory`,entries:t},null,2)+`
`}function f(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function p(e){return`version: v1
name: demo
defaults:
  source_language: en
  target_languages: [fr]
collections:
  - path: ${e.content}
    format: ${e.format}
    target: "${e.target}"
flows:
  translate:
    steps:
      - tool: recycle
  recycle-record:
    steps:
      - tool: recycle
        config:
          fill_target: false
`}function m(e){return C.find(t=>t.id===e)??C[0]}var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{l(),u(`messages.json`),u(`page.html`),u(`app.xliff`),u(`messages.json`),h=new TextEncoder,g=`2026-01-01T00:00:00Z`,_=`{
  "greeting": "Welcome to Acme",
  "cta": "Sign up today",
  "farewell": "Talk soon"
}
`,v=d([[`Welcome to Acme`,`Bienvenue chez Acme`],[`Sign up today`,`Inscrivez-vous aujourd'hui`],[`Talk soon`,`À bientôt`]]),y=d([[`Welcome to Acme`,`Bienvenue chez Acme`],[`Your account is ready.`,`Votre compte est prêt.`],[`Sign in to continue`,`Connectez-vous pour continuer`]]),b=d([[`Total revenue`,`Chiffre d'affaires total`],[`Net profit`,`Bénéfice net`]]),x=`UEsDBBQAAAAIAOm6xFzmdcR+0gAAAIsBAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbH2QvVLDMAzHX8XnlasVGBh6SToAKzD0BXSOkvjw11luad++Sls6cIVR+n/8ZLebQ/BqT4Vdip1+NI3e9O32mImVKJE7Pdea1wBsZwrIJmWKooypBKwylgky2i+cCJ6a5hlsipViXdWlQ/ftK42481W9HWR9oRTyrNXLxbiwOo05e2exig77OPyirK4EI8mzh2eX+UEMGu4SFuVvwDX3Ic8ubiD1iaW+YxAXfKcywJDsLkjS/F9z5840js7SLb+05ZIsMbs4BW9uSkAXf+6H83f3J1BLAwQUAAAACADpusRcXzOVUpUAAAAHAQAACwAAAF9yZWxzLy5yZWxzjc87DsIwDAbgq0Q+QJ0yMKCmXVi6Ii4QJW5T0TzkhNftycBAEQOjf//6LHfDw6/iRpyXGBS0jYSh70606lKD7JaURW2ErMCVkg6I2TjyOjcxUaibKbLXpY48Y9LmomfCnZR75E8DtqYYrQIebQvi/Ez0jx2naTF0jObqKZQfJ74aVdY8U1Fwj2zRvuOmsoB9h5sX+xdQSwMEFAAAAAgA6brEXO2a4OirAAAAIQEAABEAAAB3b3JkL2RvY3VtZW50LnhtbIWPSwrCMBCGrxJygKa6cFH6wDO4EJcxHdtAMxMmibW3NxFEEMHNN8zz/6cdHm4Rd+BgCTu5q2o59O3ajGSSA4witzE0ayfnGH2jVDAzOB0q8oC5dyN2OuaUJ7USj57JQAgWJ7eofV0flNMWZTl5pXEr0RdwQezPsBhyICKJo3HQqlIs5Bf99/yFEgttDKVszQbBoMet+rt2shMKi0XGEEaL6ZeUentUn//7J1BLAQIUAxQAAAAIAOm6xFzmdcR+0gAAAIsBAAATAAAAAAAAAAAAAACAAQAAAABbQ29udGVudF9UeXBlc10ueG1sUEsBAhQDFAAAAAgA6brEXF8zlVKVAAAABwEAAAsAAAAAAAAAAAAAAIABAwEAAF9yZWxzLy5yZWxzUEsBAhQDFAAAAAgA6brEXO2a4OirAAAAIQEAABEAAAAAAAAAAAAAAIABwQEAAHdvcmQvZG9jdW1lbnQueG1sUEsFBgAAAAADAAMAuQAAAJsCAAAAAA==`,S=`UEsDBBQAAAAIAOm6xFz8PpA29gAAAJMCAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbK2SzU7DMBCEXyXytaqdcuCAkvRQuAISvMDibBIr/pN3W8Lb46QFIVTopSfLntn5xpar7eRsccBEJvhabGQptk31+hGRiqx4qsXAHO+UIj2gA5Ihos9KF5IDztvUqwh6hB7VTVneKh08o+c1zxmiqe6xg73l4mHKx0dKQkui2B2NM6sWEKM1Gjjr6uDbX5T1iSDz5OKhwURaZYNQZwmz8jfgNPeUr51Mi8UzJH4El11qsuo9pPEthFH+H3KmZeg6o7ENeu/yiKSYEFoaENlZuazSgfGry/zFTGpZNlcu8p1/oQcNkLB94WR8T1d/jB/ZXz3U8u2aT1BLAwQUAAAACADpusRcS4OjOpYAAAAFAQAACwAAAF9yZWxzLy5yZWxzjc89DsIwDAXgq0Q+QN0yMKCmXVi6Ii4QUvdHbeLICVBuT0aKGBj9/PRZrtvNrepBEmf2GqqihLapL7SalIM4zSGq3PBRw5RSOCFGO5EzseBAPm8GFmdSHmXEYOxiRsJDWR5RPg3Ym6rrNUjXV6Cur0D/2DwMs6Uz27sjn36c+Gpk2chIScO24pNluTEvRUYBmxp3DzZvUEsDBBQAAAAIAOm6xFwXWxzGoAAAAPkAAAAPAAAAeGwvd29ya2Jvb2sueG1sjY87EoMwDESv4tEBMKRIwRjTpKHOCRwQsQf8Gcn5HD8OhD6VVtrRk1b1b7+KJxK7GDpoqhp6rV6RlluMiyhm4A5szqmVkkeL3nAVE4bizJG8yaWlu+REaCa2iNmv8lTXZ+mNC7ATWvqHEefZjXiJ48NjyDuEcDW5vMbWJQattgv8qyIYjx1cv7oBsc2GqaQAQa0rgoapAamVPNbkkUx/AFBLAwQUAAAACADpusRc+WWlcK4AAACTAQAAGgAAAHhsL19yZWxzL3dvcmtib29rLnhtbC5yZWxzrZA7DoMwDIavEuUAGBg6VASWLl3bXiACkyAgiez0dftGlfpAYujQyfJv6/MnV81tnsQFiQfvlCyyXDZ1dcBJxxSwHQKLtOFYSRtj2AJwa3HWnPmALk16T7OOqSUDQbejNghlnm+AvhlyyRT7Tknad4UUp3vAX9i+74cWd749z+jiygm4ehrZIsYE1WQwKvmOGJ6lyBJVwrpM+U8ZtpqwO0YanOGP0CJ+ycDi3fUDUEsDBBQAAAAIAOm6xFxVvrsbigAAALMAAAAUAAAAeGwvc2hhcmVkU3RyaW5ncy54bWxFzkEOwiAQBdCrEA7QqV24MEAX7l31AqROhaQMyAyNxxdjjMv/3+J/M7/Srg6sHDNZfRpGPTvDLKr3xFYHkXIB4DVg8jzkgtRlyzV56bE+gEtFf+eAKGmHaRzPkHwkrdbcSKyetGoUnw2vv9wHojPilix+VxUPpIYGxBn4wBdvKKrUvEX5C/Rj7g1QSwMEFAAAAAgA6brEXOnrcAOPAAAA3wAAABgAAAB4bC93b3Jrc2hlZXRzL3NoZWV0MS54bWxdjkEKwyAQRa8iHiBjsuiiqKHQi4i1NTRqmBHT43eahYQuBub//4Y/ev6kVbSAtJRs5DgoOVu9F3xTDKEKTjMZGWvdrgDkY0iOhrKFzMmzYHKVJb6ANgzucRylFSalLpDckqXVh3d31VmNZRfILez633IbpahGEutmlYZmNXge5jo8dXg6weMfDKcW6O/bL1BLAQIUAxQAAAAIAOm6xFz8PpA29gAAAJMCAAATAAAAAAAAAAAAAACAAQAAAABbQ29udGVudF9UeXBlc10ueG1sUEsBAhQDFAAAAAgA6brEXEuDozqWAAAABQEAAAsAAAAAAAAAAAAAAIABJwEAAF9yZWxzLy5yZWxzUEsBAhQDFAAAAAgA6brEXBdbHMagAAAA+QAAAA8AAAAAAAAAAAAAAIAB5gEAAHhsL3dvcmtib29rLnhtbFBLAQIUAxQAAAAIAOm6xFz5ZaVwrgAAAJMBAAAaAAAAAAAAAAAAAACAAbMCAAB4bC9fcmVscy93b3JrYm9vay54bWwucmVsc1BLAQIUAxQAAAAIAOm6xFxVvrsbigAAALMAAAAUAAAAAAAAAAAAAACAAZkDAAB4bC9zaGFyZWRTdHJpbmdzLnhtbFBLAQIUAxQAAAAIAOm6xFzp63ADjwAAAN8AAAAYAAAAAAAAAAAAAACAAVUEAAB4bC93b3Jrc2hlZXRzL3NoZWV0MS54bWxQSwUGAAAAAAYABgCHAQAAGgUAAAAA`,p({content:`messages.json`,format:`json`,target:`out/{lang}/messages.json`}),p({content:`welcome.docx`,format:`openxml`,target:`out/{lang}/welcome.docx`}),C=[{id:`json`,label:`JSON catalog`,filename:`messages.json`,kind:`text · JSON`,bytes:()=>h.encode(_),binary:!1,memory:v},{id:`docx`,label:`Word document`,filename:`welcome.docx`,kind:`binary · OOXML (.docx)`,bytes:()=>f(x),binary:!0,memory:y},{id:`xlsx`,label:`Excel sheet`,filename:`report.xlsx`,kind:`binary · OOXML (.xlsx)`,bytes:()=>f(S),binary:!0,memory:b}],w=`{
  "greeting": "Welcome to Acme",
  "cta": "Sign up today",
  "theme": "Pick your favorite color",
  "farewell": "Talk soon"
}
`,T=[{id:`json`,label:`messages.json`,filename:`messages.json`,kind:`text · JSON catalog`,binary:!1,bytes:()=>h.encode(w)},{id:`docx`,label:`welcome.docx`,filename:`welcome.docx`,kind:`binary · Word (.docx)`,binary:!0,bytes:()=>f(x)}]})))()}export{l as a,m as i,C as n,E as r,T as t};