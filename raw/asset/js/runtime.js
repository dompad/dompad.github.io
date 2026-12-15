window.onload = ()=>{
    window.boot = window.location.pathname + window.location.search + window.location.hash;
    
    window.dom = {
        body: document.body,
        boot: document.getElementById("boot")
    };
    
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

    //SHELL
    var html = ``;

    //WEBMANIFEST
    try {
        var json = await ajax('site.webmanifest');
        var manifest = JSON.parse(json);
        console.log(31, manifest);
        
        document.head.find('title').textContent = manifest.name;
        document.head.find('[name="apple-mobile-web-app-title"]').content = manifest.name;
        document.head.find('[name="apple-mobile-web-app-status-bar-style"]').content = manifest.theme_color;
        document.head.find('[name="application-name"]').content = manifest.name;
        document.head.find('[name="application-shortname"]').content = manifest.short_name;
        document.head.find('[name="msapplication-TileColor"]').content = manifest.theme_color;
        document.head.find('[name="theme-color"]').content = manifest.theme_color;
    } 
    catch (e) {
        console.log(41, e);
    }

    //SHELL
    html = await ajax('/raw/style/template.html');
    html.length > 0 ? dom.body.find('boot').insertAdjacentHTML('afterend', html) : null;
    var elems = $(document.body.querySelectorAll("*"));
    elems.push(document.body);
    var bodyCSS = framework.css.shell(elems);
    document.head.querySelector("#style-shell").replaceWith(bodyCSS);
    console.log(49, bodyCSS);

    //PAGES
    try {
        var pages = JSON.parse(await ajax("/raw/pages/pages.json"));
        console.log(66, 'pages.json', {pages});
        if (pages && pages.length > 0) {
            var main = dom.body.find('main');
            var p = 0;
            do {
                var row = pages[p];
                var tagName = 'page' + (row.pages ? 's' : '') + '-route';
                var sel = tagName + '[data-page="' + row.page + '"]';
                el = document.createElement(tagName);
                el.dataset.fetch = "/raw/pages" + row.slug.replaceAll("*", "_") + (rout.ed.dir(row.slug).length > 0 ? "/" : "") + "page.html";
                el.dataset.page = row.slug;
                if (row.main) {
                    main.insertAdjacentHTML('beforeend', el.outerHTML);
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
    
    //FETCH
    const fetching = 0 > 1 ? dom.body.all(':not(page):not(pages)[data-fetch]') : dom.body.all(':not([data-page])[data-fetch]');
    //console.log(fetching);
    if (fetching.length > 0) {
        var f = 0;
        do {
            //console.log(34, fetching[f]);
            if (fetching[f].innerHTML === "") {
                //alert(fetching[f].outerHTML);
                fetching[f].innerHTML = await ajax(fetching[f].dataset.fetch);
            }
            f++;
        } while (f < fetching.length);
    }   

    
    //EVENTS
    touch.ing = false;
    touch.events = {
        dbltap: on.touch.dbltap,
        drag: on.touch.drag,
        press: on.touch.press,
        tap: on.touch.tap
    };
    dom.body.addEventListener("pointerup", function(e) {
        if(e.button === 0) {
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
        touch.handler(e);
        console.log(e.type, e.composedPath());
    }, {
        passive: true
    });
    dom.body.addEventListener("touchmove", touch.handler, {
        passive: true
    });
    dom.body.addEventListener("touchcancel", touch.handler, false);
    dom.body.addEventListener("touchend", function(e) {
        //window.touch.ing = false;
        touch.handler(e);
        console.log(e.type, e.composedPath());
    });
    
    window.onpopstate = (event)=>{
        if (event.state) {
            console.log(event.state);
            var state = is.local(window.location.protocol) ? event.state.replace(/^#+/, '') : event.state;
            event.state.length > 0 ? event.state.router() : null;
        } else {
            if (document.location) {//console.log({place});
            }
        }
        //console.log(event, "location: " + document.location + ", state: " + JSON.stringify(state));
    }

    //ROUTE
    0 < 1 ? window.boot.router().then(function() {
        console.log("...Initialized", {
            iframe: is.iframe(window)
        }, {
            boot
        });
    }) : null;

    class Page extends HTMLElement {
        constructor() {
            super();
            this.attachShadow({
                mode: 'open'
            });
        }
    }
    customElements.define('page-route', Page);
}

window.framework = {};
framework.css = {};
framework.css.render = (host) => {
    var elems = $(host.lastElementChild.all("*"));
    elems.push(host.lastElementChild)
    var rules = [];
    console.log(431, {
        elems
    });
    elems.forEach(elem => {
        console.log(elem);
        if (elem.attributes && elem.attributes.length > 0) {
            console.log(`Element: <${elem.tagName.toLowerCase()}>`);
            for (let i = 0; i < elem.attributes.length; i++) {
                const attr = elem.attributes[i];
                //console.log(147, attr);
                if (attr.name.startsWith('css-')) {
                    var parts = attr.name.split('-');
                    if (parts[1].startsWith('dw')) {
                        var width = parts[1].split('dw')[1];
                        var property = parts.splice(2, parts.length - 1).join('-');
                        var value = attr.value;
                        //css-dw960px-display="none"
                        var rule = "@media screen and (max-width: " + width + ") { [" + attr.name + `='` + value + `']` + " { " + property + ": " + value + " } }";
                        console.log(542, 'media screen', {
                            css: property + ' - ' + value,
                            kv: `${attr.name} = "${attr.value}"`,
                            rule: rule,
                            width: width
                        });
                        rules.push(rule);
                    } else {
                        var property = attr.name.replace("css-", "");
                        var value = attr.value;
                        var rule = "[" + attr.name + `='` + value + `']` + " { " + property + ": " + value + " }";
                        console.log(551, 'css rule', {
                            css: property + ' - ' + value,
                            kv: `${attr.name} = "${attr.value}"`,
                            rule: rule
                        });
                        rules.push(rule);
                    }
                }
            }
        }
    }
    );
    let unique = rules.filter( (item, index) => rules.indexOf(item) === index);
    unique.sort( (a, b) => {
        const startsWithPlaceA = a.startsWith("@media screen");
        const startsWithPlaceB = b.startsWith("@media screen");
        if (startsWithPlaceA && !startsWithPlaceB) {
            return 1;
        }
        if (!startsWithPlaceA && startsWithPlaceB) {
            return -1;
        }
        return a.localeCompare(b);
    }
    );
    const sorted = sortCssWithMediaQueriesLast(unique);
    var stylesheet = sorted.join("\n");
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = stylesheet;
    0 > 1 ? console.log(163, {
        rules,
        stylesheet,
        unique,
        sorted
    }) : null;
    return style
    function sortCssWithMediaQueriesLast(cssRules) {
        if (!Array.isArray(cssRules)) {
            throw new TypeError("Input must be an array of CSS rule strings.");
        }
    
        // Helper: Extract numeric width from media query string
        const extractWidth = (rule) => {
            if (typeof rule !== "string")
                return 0;
            const match = rule.match(/min-width\s*:\s*(\d+)px/i) || rule.match(/max-width\s*:\s*(\d+)px/i);
            return match ? parseInt(match[1], 10) : 0;
        }
        ;
    
        // Separate regular CSS rules and media queries
        const regularRules = [];
        const mediaQueries = [];
    
        cssRules.forEach(rule => {
            if (typeof rule !== "string")
                return;
            // skip invalid entries
            if (/^@media/i.test(rule.trim())) {
                mediaQueries.push(rule);
            } else {
                regularRules.push(rule);
            }
        }
        );
    
        // Sort media queries by descending width
        mediaQueries.sort( (a, b) => extractWidth(b) - extractWidth(a));
    
        // Combine: regular rules first, then sorted media queries
        return [...regularRules, ...mediaQueries];
    }
}
framework.css.shell = (elems) => {
    var rules = [];
    console.log(262, {
        elems
    });
    elems.forEach(elem => {
        console.log(elem);
        if (elem.attributes && elem.attributes.length > 0) {
            console.log(`Element: <${elem.tagName.toLowerCase()}>`);
            for (let i = 0; i < elem.attributes.length; i++) {
                const attr = elem.attributes[i];
                //console.log(147, attr);
                if (attr.name.startsWith('css-')) {
                    var parts = attr.name.split('-');
                    if (parts[1].startsWith('dw')) {
                        var width = parts[1].split('dw')[1];
                        var property = parts.splice(2, parts.length - 1).join('-');
                        var value = attr.value;
                        //css-dw960px-display="none"
                        var rule = "@media screen and (max-width: " + width + ") { [" + attr.name + `='` + value + `']` + " { " + property + ": " + value + " } }";
                        console.log(542, 'media screen', {
                            css: property + ' - ' + value,
                            kv: `${attr.name} = "${attr.value}"`,
                            rule: rule,
                            width: width
                        });
                        rules.push(rule);
                    } else {
                        var property = attr.name.replace("css-", "");
                        var value = attr.value;
                        var rule = "[" + attr.name + `='` + value + `']` + " { " + property + ": " + value + " }";
                        console.log(551, 'css rule', {
                            css: property + ' - ' + value,
                            kv: `${attr.name} = "${attr.value}"`,
                            rule: rule
                        });
                        rules.push(rule);
                    }
                }
            }
        }
    }
    );
    let unique = rules.filter( (item, index) => rules.indexOf(item) === index);
    unique.sort( (a, b) => {
        const startsWithPlaceA = a.startsWith("@media screen");
        const startsWithPlaceB = b.startsWith("@media screen");
        if (startsWithPlaceA && !startsWithPlaceB) {
            return 1;
        }
        if (!startsWithPlaceA && startsWithPlaceB) {
            return -1;
        }
        return a.localeCompare(b);
    }
    );
    const sorted = sortCssWithMediaQueriesLast(unique);
    var stylesheet = sorted.join("\n");
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = stylesheet;
    0 > 1 ? console.log(163, {
        rules,
        stylesheet,
        unique,
        sorted
    }) : null;
    return style
    function sortCssWithMediaQueriesLast(cssRules) {
        if (!Array.isArray(cssRules)) {
            throw new TypeError("Input must be an array of CSS rule strings.");
        }
    
        // Helper: Extract numeric width from media query string
        const extractWidth = (rule) => {
            if (typeof rule !== "string")
                return 0;
            const match = rule.match(/min-width\s*:\s*(\d+)px/i) || rule.match(/max-width\s*:\s*(\d+)px/i);
            return match ? parseInt(match[1], 10) : 0;
        }
        ;
    
        // Separate regular CSS rules and media queries
        const regularRules = [];
        const mediaQueries = [];
    
        cssRules.forEach(rule => {
            if (typeof rule !== "string")
                return;
            // skip invalid entries
            if (/^@media/i.test(rule.trim())) {
                mediaQueries.push(rule);
            } else {
                regularRules.push(rule);
            }
        }
        );
    
        // Sort media queries by descending width
        mediaQueries.sort( (a, b) => extractWidth(b) - extractWidth(a));
    
        // Combine: regular rules first, then sorted media queries
        return [...regularRules, ...mediaQueries];
    }
}
