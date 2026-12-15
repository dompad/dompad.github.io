window.onload = ()=>{
    window.dom = {
        body: document.body,
        boot: document.getElementById("boot")
    };

    window.global = window.globals;
    dom.body.dataset.load = "ing";

    init();
}

async function init() {
    console.log("Initializing...", {
        iframe: is.iframe(window)
    }, {
        head: window.document.head.outerHTML
    });
    window.eruda && is.mobile() ? eruda.init() : null;

    window.loaded = is.iframe(window);

    //SHELL
    var html = ``;
    const owner = window.parent.route.GOT[1];
    const repo = window.parent.route.GOT[2];
    const branch = 'main';
    const path = '/raw/style/template.html';
    const resource = '/' + owner + '/' + repo + '/' + branch + path;
    try {
        console.log(44, 'index.init.template', {
            owner,
            path,
            repo
        }, resource);
        html = await github.raw.git(resource);
        var doc = new DOMParser().parseFromString(html, 'text/html');

        var header = doc.body.find('body > header');
        header.removeAttribute("focus");
        $(header.all('[focus]')).removeAttr("focus");
        if (header) {
            var shadow = dom.body.find('body > header .host').attachShadow({mode: 'open'});

            const reset = document.createElement("link");
            reset.setAttribute("rel", "stylesheet");
            reset.setAttribute("href", "/raw/asset/css/reset.css");
                
            const cssgg = document.createElement("link");
            cssgg.setAttribute("rel", "stylesheet");
            cssgg.setAttribute("href", "/raw/asset/css/gg.css");

            const build = document.createElement("link");
            build.setAttribute("rel", "stylesheet");
            build.setAttribute("href", "/raw/asset/css/builder.css");
            
            dom.body.find('body > header .host').setAttribute('shadow', true);
            shadow.innerHTML = header.outerHTML;
            shadow.prepend(window.parent.framework.css.render(shadow));
            shadow.prepend(build);
            shadow.prepend(cssgg);
            shadow.prepend(reset);
            shadow.lastElementChild.addEventListener("pointerup", (event) => {
                if(event.button === 0) {
                    window.parent.controller.builder.tap(event.target, shadow.lastElementChild);
                }
            });
            $(shadow.lastElementChild.all('img[data-src]')).forEach(async(img, i) => {
                if(img.dataset.src.startsWith("https:")) {
                    var blob = img.dataset.src;
                } else {
                    var blob = await github.raw.path("/" + owner + "/" + repo + "/main" + img.dataset.src);
                    blob = blob ? "data:" + getMimeTypeFromPath(img.dataset.src) + ";base64," + blob.content : null;
                }
                img.src = blob;
            })
        }

        var footer = doc.body.find('body > footer');
        footer.removeAttribute("focus");
        $(footer.all('[focus]')).removeAttr("focus");
        if (footer) {
            var shadow = dom.body.find('body > footer .host').attachShadow({mode: 'open'});

            const reset = document.createElement("link");
            reset.setAttribute("rel", "stylesheet");
            reset.setAttribute("href", "/raw/asset/css/reset.css");
                
            const cssgg = document.createElement("link");
            cssgg.setAttribute("rel", "stylesheet");
            cssgg.setAttribute("href", "/raw/asset/css/gg.css");

            const build = document.createElement("link");
            build.setAttribute("rel", "stylesheet");
            build.setAttribute("href", "/raw/asset/css/builder.css");
            
            dom.body.find('body > footer .host').setAttribute('shadow', true);
            shadow.innerHTML = footer.outerHTML;
            shadow.prepend(window.parent.framework.css.render(shadow));
            shadow.prepend(build);
            shadow.prepend(cssgg);
            shadow.prepend(reset);
            shadow.lastElementChild.addEventListener("pointerup", (event) => {
                if(event.button === 0) {
                    window.parent.controller.builder.tap(event.target, shadow.lastElementChild);
                }
            });
            $(shadow.lastElementChild.all('img[data-src]')).forEach(async(img, i) => {
                if(img.dataset.src.startsWith("https:")) {
                    var blob = img.dataset.src;
                } else {
                    var blob = await github.raw.path("/" + owner + "/" + repo + "/main" + img.dataset.src);
                    blob = blob ? "data:" + getMimeTypeFromPath(img.dataset.src) + ";base64," + blob.content : null;
                }
                img.src = blob;
            })
        }

        0 > 1 ? console.log(48, {
            doc,
            html
        }, {
            header,
            footer
        }) : null;
            
    }
    catch (e) {
        var doc = document;
        console.log(89, {e});
        if (0 > 1 && e.code === 404) {
            var confirm = await window.parent.modal.confirm({
                title: "Missing Shell",
                body: "Would you like to generate a template file.",
            }, ["Yes", "No"]);
            if(confirm) {
                window.parent.String.prototype.router.call("/dashboard/:get/build");
            } else {
                alert("Creating shell...");
            }
        }
    }
    console.log(43, "index.js init", {
        branch,
        html,
        owner,
        path,
        repo
    });


    //PAGES
    try {
        var pages = await github.raw.git('/' + owner + '/' + repo + '/' + branch + "/raw/pages/pages.json");
        console.log(66, 'pages.json', pages);
        if (pages && pages.length > 0) {
            var main = dom.body.find('main');
            var p = 0;
            do {
                var row = pages[p];
                var tagName = 'page' + (row.pages ? 's' : '');
                var sel = tagName + '[data-page="' + row.page + '"]';
                el = doc.createElement(tagName);
                el.dataset.fetch = "raw/pages" + row.slug.replaceAll("*", "_") + (rout.ed.dir(row.slug).length > 0 ? "/" : "") + "page.html";
                el.dataset.page = row.slug;
                if (row.main) {
                    main.find('template').insertAdjacentHTML('beforebegin', el.outerHTML);
                } else {
                    main.insertAdjacentHTML('beforebegin', el.outerHTML);
                }
                p++;
            } while (p < pages.length);
        }
    } 
    catch (e) {
        console.log(72, e);
    }
    
        
    //ROUTE
    var go = false;
    //alert('Loading page...');
    window.boot.router().then(function() {
        
    })
    .catch(async(e) => {
        
        //alert("Page not loaded");
        console.log('Page not loaded', {e});
        if(e.code === 404) {
            //alert(e.code);           
        }
        
    });

    

    //EVENTS
    touch.ing = false;
    touch.events = {
        dbltap: on.touch.dbltap,
        drag: on.touch.drag,
        press: on.touch.press,
        tap: on.touch.tap
    };
    dom.body.addEventListener("pointerup", function(e) {
        if(event.button === 0) {
            if (window.touch.ing === false) {
                on.touch.tap(e, e.composedPath()[0]);
                //console.log(e.type,window.touch.ing);
            } else {
                window.touch.ing = false;
                //console.log(e.type,window.touch.ing);
            }
        }
    });
    dom.body.addEventListener("touchstart", function(e) {
        window.touch.ing = true;
        touch.handler(event);
        //console.log(e.type);
    }, {
        passive: true
    });
    dom.body.addEventListener("touchmove", touch.handler, {
        passive: true
    });
    dom.body.addEventListener("touchcancel", touch.handler, false);
    dom.body.addEventListener("touchend", function(e) {
        //window.touch.ing = false;
        touch.handler(event);
        //console.log(e.type);
    });

    window.addEventListener("resize", window.on.resize)

    //DATABASE
    var cache = window.cache = {
        feed: {
            dashboard: {
                index: true
            }
        },
        repository: null
    };
    if (localStorage.githubAccessToken) {
        try {
            window.owner = await github.user.get();
        } catch (e) {}
    }

    
    console.log("...Initialized", {
        iframe: is.iframe(window)
    }, {
        boot
    });
}
