// Script optimizado para Ares
print("\x0309[🐺 ᴅᴇᴠ]\x0314 " + scriptName() + " | ᴠ1.0.0 | ʟᴏᴀᴅᴇᴅ");

var lastGuid = "dns";

// Constantes
const EMOJI_MAP = {
    MX: ["🌮", "🌵", "🦅"],
    US: "🗽", BR: "🕺", AR: "🧉", CO: "☕",
    CL: "🍇", PE: "🦙", VE: ["🎶", "🦜", "🌄"],
    EC: "🦜", UY: "🐄", PA: "🚢", FR: "🥖",
    IT: "🍕", ES: "🍷", DE: "🍺", JP: "🎌",
    KR: "🎮", CN: "🐉", IN: "🕌"
};

const EMOJIS_NAVIDAD = ["🎄", "🤶", "🎁", "🎀", "🔔", "🦌🛷", "🧝", "🍪🥛", "🧑‍🎄", "⛄❄️", "☃️", "🌟🐪"];

const SMALL_CAPS = {
    a:'ᴀ', b:'ʙ', c:'ᴄ', d:'ᴅ', e:'ᴇ', f:'ꜰ', g:'ɢ', h:'ʜ',
    i:'ɪ', j:'ᴊ', k:'ᴋ', l:'ʟ', m:'ᴍ', n:'ɴ', o:'ᴏ', p:'ᴘ',
    q:'ǫ', r:'ʀ', s:'s', t:'ᴛ', u:'ᴜ', v:'ᴠ', w:'ᴡ', x:'x',
    y:'ʏ', z:'ᴢ'
};

const SMALL_NUMBERS = {
    '0':'⁰', '1':'¹', '2':'²', '3':'³', '4':'⁴',
    '5':'⁵', '6':'⁶', '7':'⁷', '8':'⁸', '9':'⁹'
};

// Función principal
function onJoinCheck(u) {
    if (lastGuid === u.guid) return true;
    
    lastGuid = u.guid;
    obtenerDatosGeolocalizacion(u.externalIp, u.id, u.name);
    return true;
}

// Obtener datos de geolocalización
function obtenerDatosGeolocalizacion(ip, userId, userName) {
    var req = new HttpRequest();
    req.utf = true;
    req.src = "http://ip-api.com/json/" + ip;
    
    req.oncomplete = function() {
        try {
            var data = JSON.parse(this.page);
            // Delay manual con loop
            var inicio = new Date().getTime();
            while (new Date().getTime() - inicio < 500) {
                // Espera 500ms
            }
            mostrarInfo(data.countryCode.toUpperCase(), data.country, data.city, data.region, userId, userName);
        } catch(e) {
            console.error("Error al parsear geolocalización:", e);
        }
    };
    
    req.download();
}

// Mostrar información al usuario
function mostrarInfo(code, pais, ciudad, region, userId, userName) {
    var emojiFlag = getEmojiFlag(code);
    var emojiPais = getEmoji(EMOJI_MAP[code], "🌎");
    var paisUnicode = toSmallCaps(pais);
    var ciudadUnicode = toSmallCaps(ciudad);
    var idSmall = toSmallNumbers(userId);
    var desdeText = toSmallCaps("desde");
    var ubicacion = emojiFlag + " " + paisUnicode;
    
    // Mensajes aleatorios estilo lounge
    


var mensajes = ["⛩️ \x0323𒉭 \x03\x0315𑣲\x0341|\x0301"+userName+"\x0323.  \x03¡\x0345ᨰꫀᥣᥴ᥆ꩇꫀ  ᥲ \x03𝓐𝓷𝓲𝓶𝓮\x0325⁴²⁰ \x0323!\x0341『\x0323零\x0341』 \x06\x032\x0323¡\x06\x0345\x032\x0345H\x06\x06a\x06s c\x06ruzado las puertas de un \x06n\x06uevo ὕꪀi𝑣️ꫀrꢺ꩜\x06\x06\x03\x06 \x0323!\x03\x06 \x0315𑣲\x0341|\x06\x0301\x06"+idSmall+"\x06\x0323.\x0341 \x06`🍥` " + "\x0315" + emojiFlag ];

    
    var mensajeAleatorio = mensajes[Math.floor(Math.random() * mensajes.length)];
    
    Users.local(function(i) {
        if (i.version.indexOf("Ares") === 0) {
            // Cliente Ares clásico: HTML simplificado
            i.sendHTML(
                "<font color='black'>" + "ʙɪᴇɴᴠᴇɴɪᴅᴏ" + " <font color='green'>" + userName + "</font> " + desdeText + " " +
                "<img src='http://sbotbanderas.42web.io/" + code + ".png' height='16' width='16'/> " +
                "<font color='green'>" + paisUnicode + "</font> │ " +
                "sɪéɴᴛᴇᴛᴇ ᴇɴ ᴄᴀsᴀ │ ɴº: <font color='green'>" + idSmall + "</font></font>"
            );
        } else {
            // Otros clientes: mensaje aleatorio
            print(i, mensajeAleatorio);
        }
    });
}

// Obtener clima
function obtenerClima(ciudad, callback) {
    var req = new HttpRequest();
    req.utf = true;
    req.src = "https://wttr.in/" + encodeURIComponent(ciudad) + "?format=%t+%C&m";
    
    req.oncomplete = function() {
        try {
            var partes = this.page.trim().split(" ");
            var temp = partes[0].replace(/[+F]/g, "").trim();
            
            if (!temp.includes("°C")) temp += "°C";
            
            var desc = partes.slice(1).join(" ") || "Desconocido";
            var emoji = getClimaEmoji(desc);
            
            callback(temp, emoji);
        } catch(e) {
            callback("N/A °C", "🌡️");
        }
    };
    
    req.onerror = function() {
        callback("N/A °C", "🌐");
    };
    
    req.download();
}

// Utilidades
function toSmallCaps(text) {
    return text.toLowerCase().split("").map(function(c) {
        return SMALL_CAPS[c] || c;
    }).join("");
}

function toSmallNumbers(num) {
    return String(num).split("").map(function(c) {
        return SMALL_NUMBERS[c] || c;
    }).join("");
}

function getEmojiFlag(code) {
    return code.replace(/./g, function(c) {
        return String.fromCodePoint(0x1F1E6 - 65 + c.charCodeAt(0));
    });
}

function getEmoji(emoji, fallback) {
    return Array.isArray(emoji) ? getRandomEmoji(emoji) : (emoji || fallback);
}

function getRandomEmoji(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}