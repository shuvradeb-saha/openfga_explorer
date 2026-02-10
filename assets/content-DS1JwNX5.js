(function(){console.log("OpenFGA Explorer content script loaded");chrome.runtime.onMessage.addListener((e,n,t)=>(e.action==="getPageInfo"&&t({title:document.title,url:window.location.href}),!0));
})()
