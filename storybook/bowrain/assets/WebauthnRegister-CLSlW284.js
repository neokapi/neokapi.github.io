import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DpsXWuNP.js";import{t as n}from"./react-D_lY8FQD.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{r as i,t as a}from"./runtime-DV-aikmF.js";import{t as o}from"./label-C__BUZfP.js";import{t as s}from"./button-DbB3gZmL.js";import{a as c,i as l,n as u,t as d}from"./card-Dfkpifhu.js";import{n as f,t as p}from"./useInsertScriptTags-BAWbFqv-.js";import{n as m}from"./waitForElementMountedOnDom-DCZ_7wMb.js";function h(){let e=navigator.userAgent,t=`Browser`,n=`Device`;return e.includes(`Chrome`)&&!e.includes(`Edg`)?t=`Chrome`:e.includes(`Edg`)?t=`Edge`:e.includes(`Safari`)&&!e.includes(`Chrome`)?t=`Safari`:e.includes(`Firefox`)&&(t=`Firefox`),e.includes(`Mac OS`)?n=`macOS`:e.includes(`Windows`)?n=`Windows`:e.includes(`Linux`)&&!e.includes(`Android`)?n=`Linux`:e.includes(`Android`)?n=`Android`:(e.includes(`iPhone`)||e.includes(`iPad`))&&(n=`iOS`),`${t} on ${n}`}function g(e){let{authButtonId:t,kcContext:n,i18n:r}=e,{url:i,challenge:a,userid:o,username:s,signatureAlgorithms:c,rpEntityName:l,rpId:u,attestationConveyancePreference:d,authenticatorAttachment:p,requireResidentKey:g,residentKey:v,userVerificationRequirement:y,createTimeout:b,excludeCredentialIds:x}=n,{isFetchingTranslations:S}=r,C=h(),{insertScriptTags:w}=f({componentOrHookName:`WebauthnRegisterAutoLabel`,scriptTags:[{type:`module`,textContent:()=>`
          import { registerByWebAuthn } from "${i.resourcesPath}/js/webauthnRegister.js";

          const AUTO_LABEL = ${JSON.stringify(C)};

          const registerButton = document.getElementById('${t}');
          registerButton.addEventListener("click", function() {
            const originalPrompt = window.prompt;
            window.prompt = function() { return AUTO_LABEL; };

            const restorePrompt = function() { window.prompt = originalPrompt; };
            // registerByWebAuthn submits the form on success and never resolves;
            // on failure the button remains clickable, so restore after a tick.
            setTimeout(restorePrompt, 30000);

            const input = {
              challenge : '${a}',
              userid : '${o}',
              username : '${s}',
              signatureAlgorithms : ${JSON.stringify(c)},
              rpEntityName : ${JSON.stringify(l)},
              rpId : ${JSON.stringify(u)},
              attestationConveyancePreference : ${JSON.stringify(d)},
              authenticatorAttachment : ${JSON.stringify(p)},
              requireResidentKey : ${JSON.stringify(g)},
              residentKey : ${JSON.stringify(v)},
              userVerificationRequirement : ${JSON.stringify(y)},
              createTimeout : ${b},
              excludeCredentialIds : ${JSON.stringify(x)},
              initLabel : AUTO_LABEL,
              initLabelPrompt : '',
              errmsg : 'Your browser does not support passkeys.'
            };
            registerByWebAuthn(input);
          });
        `}]});_.useEffect(()=>{S||(async()=>{await m({elementId:t}),w()})()},[S])}var _;function v(){return(v=e((()=>{_=n(),p()})))()}function y(e){let{kcContext:t,i18n:n}=e,{url:r,isSetRetry:i,isAppInitiatedAction:f}=t,{msg:p,msgStr:m}=n,h=`authenticateWebAuthnButton`;return g({authButtonId:h,kcContext:t,i18n:n}),x.jsxs(`div`,{className:`w-full max-w-md px-4`,children:[x.jsx(`div`,{className:`flex justify-center mb-8`,children:x.jsx(b,{})}),x.jsxs(d,{children:[x.jsxs(c,{className:`text-center space-y-1 pb-2`,children:[x.jsx(`h1`,{className:`text-2xl font-semibold tracking-tight`,children:p(`webauthn-registration-title`)}),x.jsx(`p`,{className:`text-sm text-muted-foreground`,children:a(`jOq0M0wbeud`,`Touch your security key or use your device biometrics to register a passkey.`)})]}),x.jsxs(u,{className:`space-y-4`,children:[x.jsxs(`form`,{id:`register`,action:r.loginAction,method:`post`,children:[x.jsx(`input`,{type:`hidden`,id:`clientDataJSON`,name:`clientDataJSON`}),x.jsx(`input`,{type:`hidden`,id:`attestationObject`,name:`attestationObject`}),x.jsx(`input`,{type:`hidden`,id:`publicKeyCredentialId`,name:`publicKeyCredentialId`}),x.jsx(`input`,{type:`hidden`,id:`authenticatorLabel`,name:`authenticatorLabel`}),x.jsx(`input`,{type:`hidden`,id:`transports`,name:`transports`}),x.jsx(`input`,{type:`hidden`,id:`authenticatorAttachment`,name:`authenticatorAttachment`}),x.jsx(`input`,{type:`hidden`,id:`error`,name:`error`}),x.jsxs(`div`,{className:`flex items-center gap-2`,children:[x.jsx(`input`,{type:`checkbox`,id:`logout-sessions`,name:`logout-sessions`,value:`on`,defaultChecked:!0,className:`h-4 w-4 rounded border-border`}),x.jsx(o,{htmlFor:`logout-sessions`,className:`text-sm font-normal`,children:p(`logoutOtherSessions`)})]})]}),x.jsx(s,{id:h,type:`button`,className:`w-full`,children:m(`doRegisterSecurityKey`)}),!i&&f&&x.jsx(`form`,{action:r.loginAction,method:`post`,children:x.jsx(s,{type:`submit`,variant:`secondary`,className:`w-full`,name:`cancel-aia`,value:`true`,children:m(`doCancel`)})})]}),x.jsx(l,{})]})]})}function b(){return x.jsx(`img`,{src:S,width:`48`,height:`48`,alt:a(`8MaWhBBOAfX`,`Bowrain`),className:`rounded-xl`})}var x,S;function C(){return(C=e((()=>{i(),x=r(),t(),v(),S=`/storybook/bowrain/logo.png`})))()}C();export{y as default};