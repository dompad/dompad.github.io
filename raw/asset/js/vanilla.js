Array.prototype.remove = function(name) {
    var that = this;
    var vals = Object.values(that);
    if (vals.length > 0) {
        for (var i = vals.length; i--; ) {
            this[i].remove();
        }
    } else {
        that[0] ? that[0].remove() : null;
    }
    return that;
}
;
Array.prototype.addClass = function(name) {
    var that = this;
    var vals = Object.values(that);
    if (vals.length > 0) {
        for (var i = vals.length; i--; ) {
            this[i].classList.add(name);
        }
    } else {
        that[0] ? that[0].classList.add(name) : null;
    }
    return that;
}

Array.prototype.has = function(that) {
    return that.every(v => this.includes(v));
}

Array.prototype.removeClass = function(name) {
    var that = this;
    var vals = Object.values(that);
    if (vals.length > 0) {
        for (var i = vals.length; i--; ) {
            this[i].classList.remove(name);
        }
    } else {
        that[0] ? that[0].classList.add(name) : null;
    }
    return that;
}
;
Array.prototype.attr = function(attr, name) {
    var that = this;
    if (that.length > 1) {
        var i = 0;
        do {
            var it = this[i];
            it ? it.setAttribute(attr, name) : null;
            i++;
        } while (i < that.length)
    } else {
        that[0] ? that[0].setAttribute(attr, name) : null;
    }
    return that;
}
Array.prototype.removeAttr = function(name) {
    var that = this;
    if (that.length > 1) {
        for (var i = that.length; i--; ) {
            var it = this[i];
            it ? it.removeAttribute(name) : null;
        }
    } else {
        that[0] ? that[0].removeAttribute(name) : null;
    }
    return that;
}
Array.prototype.html = function(html) {
    var that = [];
    var vals = Object.values(this);
    if (vals.length > 0) {
        for (var i = vals.length; i--; ) {
            var val = vals[i];
            if (typeof html === 'string') {
                that[i] = this[i].innerHTML = html;
            } else {
                that[i] = this[i].innerHTML;
            }
        }
    }
    return that;
}
Array.prototype.remove = function(name) {
    var that = this;
    if (that.length > 0) {
        for (var i = that.length; i--; ) {
            var it = this[i];
            it.remove();
        }
    }
    return that;
}
Array.prototype.removeAttribute = function(name) {
    var that = this;
    if (that.length > 1) {
        for (var i = that.length; i--; ) {
            var it = this[i];
            it ? it.removeAttribute(name) : null;
        }
    } else {
        that[0] ? that[0].removeAttribute(name) : null;
    }
    return that;
}

Element.prototype.ownerWindow = function() {
    var element = this;
    var doc = this.ownerDocument;
    var win = doc.defaultView || doc.parentWindow;
    return win;
}
Element.prototype.textual = function() {
    var n = 0
      , a = [];
    var html = "";
    var els = this.all('*');
    if (els.length > 0) {
        do {
            var el = els[n];
            var tagName = el.tagName.toLowerCase();
            var selectors = 'div, iframe, p, picture, video';
            if (['div', 'hr', 'iframe', 'p', 'picture', 'video'].includes(tagName) && !el.find(selectors)) {
                a.push(el);
                html += el.outerHTML;
            } else {
                el = null;
            }
            n++;
        } while (n < els.length - 1)
    }
    //console.log(a);
    return html;
}

Array.prototype.siblings = function(name) {
    var i = 0
      , elems = []
      , that = this[i];
    elems.forEach.call(that.parentNode.children, function(a, b, c) {
        if (a !== that) {
            elems[i] = a;
            i++;
        }
    });
    return elems;
}
Array.prototype.text = function(html) {
    var that = [];
    var vals = Object.values(this);
    if (vals.length > 0) {
        for (var i = vals.length; i--; ) {
            var val = vals[i]
            if (html && html.length > 0) {
                that[i] = this[i].textContent = html;
            } else {
                that[i] = this[i].textContent;
            }
        }
    }
    return that;
}
Array.prototype.toggleClass = function(name) {
    var that = this;
    if (that.length > 1) {
        for (var i = that.length; i--; ) {
            var it = this[i];
            it.hasClass(name) ? it.classList.remove(name) : it.classList.add(name);
        }
    } else {
        that[0].hasClass(name) ? that[0].classList.remove(name) : that[0].classList.add(name);
    }
    return that;
}

Element.prototype.display = function(display) {
    this.ariaHidden = (display === true || display === false) ? display : this.ariaHidden === "true" ? false : true;
    return this;
}
Element.prototype.find = function(elem) {
    return this.querySelector(elem);
}

Element.prototype.all = function(elem) {
    return this.querySelectorAll(elem);
}
;
Element.prototype.hasClass = function(n) {
    return new RegExp(' ' + n + ' ').test(' ' + this.className + ' ');
}
;
Element.prototype.index = function() {
    var whl = this;
    [].forEach.call(whl.parentNode.children, (a, b, c) => (a === whl) ? whl = b : null);
    return whl;
}
;
function objectExists(obj, where) {
    var data = obj;
    var keys = Object.keys(obj);
    var bool = false;
    if (keys.length > 0) {
        var values = Object.values(obj);
        var k = 0;
        do {
            var key = keys[k]
            var value = values[k];
            var hasKey = data.hasOwnProperty(obj);
            var hasVal = data[key].includes(value);
            bool = hasKey && hasVal;
            if (bool === false) {
                k = keys.length;
            }
            k++;
        } while (k < keys.length);
    }
    return bool;
}
String.prototype.capitalize = function() {
    const str = this.valueOf();
    return (str.charAt(0).toUpperCase() + str.slice(1));
}
String.prototype.contains = function(pattern) {
    var value = false
      , p = 0;
    do {
        value === false ? value = this.toString().includes(pattern[p]) : null;
        p++;
    } while (p < pattern.length);
    return value;
}
String.prototype.stringExists = function(arr) {
    var bool = false;
    var text = this.valueOf();
    if (arr.length > 0) {
        var a = 0;
        do {
            //console.log(233, bool, arr[a]);
            bool = text.indexOf(arr[a]) > -1 ? arr[a] : null;
            bool === null ? null : a = arr.length;
            a++;
        } while (a < arr.length);
    }
    return bool;
}
String.prototype.trim = function(ing, str) {
    if (ing === 0) {
        str = this.toString().replace(/^\/+/g, '');
    } else if (ing === 1) {
        str = this.toString().replace(/\/$/, '');
    } else {
        str = this.toString().replace(/\/$/, '').replace(/^\/+/g, '');
    }
    return str;
}
String.prototype.camelCase = String.prototype.toCamelCase = function() {
    var string = this.toString();
    var camel = string.replace(/-([a-z])/g, function(g) {
        return g[1].toUpperCase();
    });
    return camel;
}
String.prototype.camelPhynate = String.prototype.camelPhenate = function() {
    var string = this.toString();
    var replace = string.replace(/[A-Z]/g, m => "-" + m.toLowerCase());
    return replace;
}
String.prototype.cssValue = function() {
    const v = this.toString();
    var match = v.match(/^([-.\d]+(?:\.\d+)?)(.*)$/);
    if (typeof v === 'string' && v !== "" && match) {
        return {
            'number': match[1].trim(),
            'unit': match[2].trim()
        }
    } else {
        return {
            'number': v,
            'unit': null
        }
    }
}
String.prototype.pend = {
    app: str => {
        alert("App: " + str);
        return str;
    }
    ,
    pre: str => {
        alert("Pre: " + str);
        return str;
    }
}

String.prototype.rfo = function(searchstr) {
    var str = this.toString();
    var index = str.indexOf(searchstr);
    if (index === -1) {
        return str;
    }
    return str.slice(0, index) + str.slice(index + searchstr.length);
}

window.all = function(str) {
    return document.querySelectorAll(str);
}
window.beautify = {
    html: function(html) {
        var tab = '\t';
        var result = '';
        var indent = '';

        html.split(/>\s*</).forEach(function(element) {
            if (element.match(/^\/\w/)) {
                indent = indent.substring(tab.length);
            }

            result += indent + '<' + element + '>\r\n';

            if (element.match(/^<?\w[^>]*[^\/]$/) && !element.startsWith("input")) {
                indent += tab;
            }
        });

        return result.substring(1, result.length - 3);
    }
}
window.byId = s => {
    return document.getElementById(s);
}
window.getBlobURL = (code, type) => {
    return URL.createObjectURL(new Blob([code],{
        type
    }));
}
window.blob = (code, type) => {
    return URL.createObjectURL(new Blob([code],{
        type
    }));
}
window.nd = () => {
    return new Date;
}
window.ranger = {
    getSelectionHTML: function() {
        var userSelection;
        if (window.getSelection) {
            // W3C Ranges
            userSelection = window.getSelection();
            // Get the range:
            if (userSelection.getRangeAt)
                var range = userSelection.getRangeAt(0);
            else {
                var range = document.createRange();
                range.setStart(userSelection.anchorNode, userSelection.anchorOffset);
                range.setEnd(userSelection.focusNode, userSelection.focusOffset);
            }
            // And the HTML:
            var clonedSelection = range.cloneContents();
            var div = document.createElement('div');
            div.appendChild(clonedSelection);
            return div.innerHTML;
        } else if (document.selection) {
            // Explorer selection, return the HTML
            userSelection = document.selection.createRange();
            return userSelection.htmlText;
        } else {
            return '';
        }
    }
}
window.s = (ar, a, b) => {
    return ar === 1 ? a : b;
}
window.$ = e => {
    var obj = e;
    //console.log(334, obj, typeof obj);
    if (typeof obj === 'object') {
        var s_repr = Object.prototype.toString.call(obj);
        var NodeList = /^\[object NodeList\]$/.test(s_repr);
        var HTMLCollection = /^\[object HTMLCollection\]$/.test(s_repr);
        if (NodeList) {
            obj = Array.from(obj);
            //console.log('Object NodeList');
        } else if (HTMLCollection) {
            obj = Array.from(obj);
        } else {
            if (Element.prototype.isPrototypeOf(obj)) {
                obj = [obj];
                //console.log('Object Element');
            } else {
                obj = obj;
                //console.log('Object Other', obj, {nl: NodeList});
            }
        }
    } else if (typeof obj === 'string') {
        var body = window.document.body;
        var selectors = obj.split(',');
        obj = window.document.querySelectorAll(obj);
        if (obj.length === 0) {
            obj = [];
        } else {
            obj = Array.from(obj);
        }
    } else {
        obj = null;
    }
    return obj;
}
window.tld = () => window.location.hostname.split('.')[window.location.hostname.split('.').length - 1];
window.domain = () => window.location.hostname.split('.')[window.location.hostname.split('.').length - 2];
window.is = {
    alphaNumeric(str) {
        let regex = /^[a-zA-Z0-9]+$/;
        return regex.test(str);
    },
    email: (email) => {
        return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)
    }
    ,
    hex: (color) => {
        var reg = /^#([0-9a-f]{3}){1,2}$/i;
        return reg.test(color);
    }
    ,
    iframe: (win) => (win.self !== win.top),
    ip: /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(window.location.host.split(':')[0]),
    json: str => {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }
    ,
    local: href => href.contains(['127.0.0.1', 'about:', 'blob:', 'file:', 'localhost', 'tld']),
    mobile: () => {
        return ['iPad Simulator', 'iPhone Simulator', 'iPod Simulator', 'iPad', 'iPhone', 'iPod'].includes(navigator.platform) || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
    }
    ,
    touch: () => {
        return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));
    }
    ,
    absoluteURI: str => {
        return new RegExp('^(?:[a-z]+:)?//','i').test(str)
    }
};
function ajax(url, settings) {
    var dir = window.location.href.split(url);
    if (!RegExp('^(?:[a-z]+:)?//', 'i').test(url)) {
        if (window.hub) {
            url = base.href + (base.href.endsWith('/') && url.startsWith('/') ? url.slice(1) : url);
        }
    }
    return new Promise( (resolve, reject) => {
        var req;
        var data = {};
        //console.log(url, settings);
        if (settings) {
            if (settings.dataType) {
                data = {
                    method: settings.dataType,
                    body: (settings.data ? settings.data : null)
                };
                settings.dataType === "OPTIONS" ? data.credentials = 'include' : null;
            } else {
                req = url;
            }
            settings.cache ? data.cache = settings.cache : null;
            settings.headers ? data.headers = settings.headers : null;
            settings.signal ? data.signal = signal : null;
        } else {
            req = url;
        }
        fetch(url, data).then(async (response) => {
            if (!response.ok) {
                return response.text().then(text => {
                    var statusText = JSON.parse(text);
                    var data = {
                        code: response.status,
                        message: statusText
                    };
                    var text = JSON.stringify(data);
                    throw new Error(text);
                }
                )
            }
            return response.text();
        }
        ).then(response => {
            const isJSON = is.json(response);
            const data = isJSON ? JSON.parse(response) : response;
            resolve(response);
        }
        ).then(response => resolve(response)).catch(error => {
            console.log('vanilla.js ajax.fetch catch', error.message);
            const isJSON = is.json(error.message);
            var message = isJSON ? JSON.parse(error.message) : error.message;
            reject(message);
        }
        );
    }
    );
}

function ago(iso) {
    if (!iso) return "";
    var d = (Date.now() - new Date(iso).getTime()) / 1000;
    if (d < 3600) return Math.max(1, Math.round(d / 60)) + " min ago";
    if (d < 86400) return Math.round(d / 3600) + " h ago";
    if (d < 86400 * 60) return Math.round(d / 86400) + " d ago";
    return new Date(iso).toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

function beautify(html) {

    console.log(html);
    var tab = '\t';
    var result = '';
    var indent = '';

    html.split(/>\s*</).forEach(function(element) {
        console.log(element);
        if (element.match(/^\/\w/)) {
            indent = indent.substring(tab.length);
        }

        result += indent + '<' + element + '>\r\n';

        if (element.match(/^<?\w[^>]*[^\/]$/) && !element.startsWith("input")) {
            indent += tab;
        }
    });

    return result.substring(1, result.length - 3);
}

function convert(svg, options) {
    return new Promise( (resolve, reject) => {
        img = new Image(),
        serializer = new XMLSerializer(),
        svgStr = serializer.serializeToString(svg);

        img.src = 'data:image/svg+xml;base64,' + window.btoa(svgStr);
        img.onload = function() {
            //context.drawImage(resizedImageObj, 30, 10, 200, 150);
            var canvas = document.createElement("canvas");

            if (options.size) {
                var width = options.size.width;
                var height = options.size.height;

                //var vb = svg.getAttribute('viewBox').split(' ');
                //var width = vb[vb.length - 2];
                //var height = vb[vb.length - 1];
            } else {
                var vb = svg.getAttribute('viewBox').split(' ');
                var width = parseInt(vb[vb.length - 2]);
                var height = parseInt(vb[vb.length - 1]);
            }

            canvas.width = width;
            canvas.height = height;
            canvas.getContext("2d").drawImage(img, 0, 0, width, height);

            var imgURL = canvas.toDataURL(options.mimeType);
            resolve(imgURL);
            //return imgURL;
        }
    }
    )
}

function extFromURI(dataUrl) {
    if (!dataUrl.startsWith('data:')) return null;
    
    let mimeType = dataUrl.split(';')[0]; // e.g., "data:image/png"
    let type = mimeType.replace('data:', '').split('/')[1];
    
    const mimeToExt = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'application/pdf': 'pdf',
    'text/plain': 'txt'
    };
    
    return mimeToExt[type] || type;
}

function getExt(url) {
    const urlObj = new URL(url, 'https://example.com');
    return urlObj.pathname.split('.').pop();
}

function getMimeTypeFromPath(path) {
  const ext = path.split('.').pop().toLowerCase();

  const mimeTypes = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    webp: 'image/webp',
    svg: 'image/svg+xml',
    bmp: 'image/bmp',
    ico: 'image/x-icon',
    tif: 'image/tiff',
    tiff: 'image/tiff'
  };

  return mimeTypes[ext] || 'application/octet-stream';
}

function fullscreen(elem) {
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        /* Safari */
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        /* IE11 */
        elem.msRequestFullscreen();
    }
}

function compareObjects(a, b) {
    return JSON.stringify(a.sort( (a, b) => (a.slug > b.slug) ? 1 : ((b.slug > a.slug) ? -1 : 0))) === JSON.stringify(b.sort( (a, b) => (a.slug > b.slug) ? 1 : ((b.slug > a.slug) ? -1 : 0)))
}

function toQueryString(obj) {
    let getPairs = (obj, keys=[]) => Object.entries(obj).reduce( (pairs, [key,value]) => {
        if (typeof value === 'object')
            pairs.push(...getPairs(value, [...keys, key]));
        else
            pairs.push([[...keys, key], value]);
        return pairs;
    }
    , []);
    let x = getPairs(obj).map( ([[key0,...keysRest],value]) => `${key0}${keysRest.map(a => `[${a}]`).join('')}=${value}`).join('&');
    console.log(x);
    return x;
}
function truth(obj) {
    for (var o in obj)
        if (!obj[o])
            return false;

    return true;
}

function download(file) {
    var download = file.download;
    var href = file.href;
    var a = document.createElement("a");
    a.href = href;
    a.download = download;
    a.click();
}
function formatBytes(bytes, decimals=2) {
    if (!+bytes)
        return '0 Bytes'
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

function getMime(ext) {
    var extToMimes = {
        'htm': 'text/html',
        'html': 'text/html',
        'jpg': 'image/jpg',
        'jpeg': 'image/jpeg',
        'png': 'image/png',
        'svg': 'image/svg+xml'
    }
    if (extToMimes.hasOwnProperty(ext)) {
        return extToMimes[ext];
    }
    return false;
}
function lazyLoad(images, vp) {
    if (images.length > 0) {
        var doc = images[0].ownerDocument;
        var win = doc.defaultView;
        var lazyImages = [].slice.call(images);
        var intObs = "IntersectionObserver" in win && "IntersectionObserverEntry" in win && "intersectionRatio" in win.IntersectionObserverEntry.prototype;
        if (intObs) {
            let lazyImageObserver = new IntersectionObserver(async function(entries, observer) {
                entries.forEach(async function(entry) {
                    if (entry.isIntersecting) {
                        let lazyImage = entry.target;
                        var img = lazyImage.find('[data-src]');
                        var src = img.dataset.src;
                        var href = src;
                        if (is.iframe(window)) {
                            if (!src.includes("://")) {
                                var user = await github.user.get();
                                var c = await github.repos.contents({
                                    owner: user.login,
                                    path: "/" + src,
                                    repo: win.parent.GET[1]
                                }, {});
                                var b = await github.database.blobs({
                                    owner: user.login,
                                    repo: win.parent.GET[1],
                                    sha: c.sha
                                });
                                console.log(390, {
                                    b,
                                    c
                                });
                                var b64 = b.content;

                                var arr = c.name.split('.');
                                const ext = arr[arr.length - 1];
                                var mime = getMime(ext);

                                var href = "data:" + mime + ";base64," + b64;
                                console.log(391, {
                                    href
                                });
                            }
                        }
                        lazyImage.removeAttribute('[data-src]');
                        lazyImageObserver.unobserve(lazyImage);
                        img.src = href;
                    }
                });
            }
            );
            lazyImages.forEach(function(lazyImage) {
                lazyImageObserver.observe(lazyImage.parentNode);
            });
        }
    }
}
function isFunction(functionToCheck) {
    return functionToCheck && {}.toString.call(functionToCheck) === '[object Function]';
}
function getPath(links) {
    var link = ``;
    link += (links[f].link.includes('https:') ? `` : (window.location.protocol === "file:" ? `.` : ``));
    link += links[f].link;
    return link;
}

window.colors = {

    contrast: color => {

        var r, g, b, hsp;
        if (color.trim().toLowerCase() === "transparent") {
            return "#000000";
        }

        if (color.match(/^rgb/)) {
            color = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/);
            r = color[1];
            g = color[2];
            b = color[3];
        } else {
            color = +("0x" + color.slice(1).replace(color.length < 5 && /./g, '$&$&'));
            r = color >> 16;
            g = color >> 8 & 255;
            b = color & 255;
        }

        hsp = Math.sqrt(0.299 * (r * r) + 0.587 * (g * g) + 0.114 * (b * b));

        if (hsp > 127.5) {
            return '#000000';
        } else {
            return '#ffffff';
        }

    }
    ,

    fg: backgroundColor => {
        // Convert HEX to RGB
        if (backgroundColor.trim().toLowerCase() === "transparent") {
            return "#000000";
        }
        
        if (backgroundColor.startsWith("#")) {
            let hex = backgroundColor.slice(1);

            if (hex.length === 3) {
                hex = hex.split("").map(c => c + c).join("");
            }

            const value = parseInt(hex, 16);

            backgroundColor = {
                r: (value >> 16) & 255,
                g: (value >> 8) & 255,
                b: value & 255
            };
        }

        // Calculate relative luminance
        const channels = ["r", "g", "b"].map(key => {
            const value = backgroundColor[key] / 255;

            return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
        }
        );

        const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];

        return luminance > 0.179 ? "#000000" : "#ffffff";
    }
    ,

    random: () => {
        return Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    }

}

function printer(elem, obj) {
    var el = document.createElement('print');
    el.innerHTML = elem.innerHTML;
    document.body.append(el)
    window.print();
    document.body.find('print').remove();
    return true;
}

window.nodb = {
    check: {
        value: (json, obj, row) => {
            var hasMatch = false;
            var name = obj.name;
            var value = obj.value;

            for (var index = 0; index < json.length; ++index) {

                var a = json[index];

                if (a[name] == value) {
                    hasMatch = index;
                    break;
                }
            }

            if (hasMatch) {
                json[index] = row;
            } else {
                json.push(row);
            }
            console.log(541, json);

            return json
        }
    }
}
