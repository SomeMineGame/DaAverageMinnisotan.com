function loadChannelData(name) {
    fetch('https://development.' + document.location.hostname.replace('development.', '') + '/' + name + '.json', {cache: "no-cache"})
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok.");
            }
            return response.json();
        })
        .then(jsonData => {
            document.getElementById(name + "channelicon").src = jsonData["Channel"]["snippet"]["thumbnails"]["high"]["url"];
            document.getElementById(name + "channelname").innerText = jsonData["Channel"]["snippet"]["title"];
            document.getElementById(name + "channeldescription").innerText = jsonData["Channel"]["snippet"]["description"];
            document.getElementById(name + "subs").innerText = jsonData["Channel"]["statistics"]["subscriberCount"];
            document.getElementById(name + "views").innerText = jsonData["Channel"]["statistics"]["viewCount"];
            document.getElementById(name + "VideoURL").setAttribute("onclick", "window.open('https://youtube.com/watch?v=" + jsonData["Upload"]["resourceId"]["videoId"]+ "', '_blank');");
            document.getElementById(name + "VideoThumbnail").src = jsonData["Upload"]["thumbnails"]["high"]["url"];
            document.getElementById(name + "VideoTitle").innerText = jsonData["Upload"]["title"];
            document.getElementById(name + "TrailerURL").setAttribute("onclick", "window.open('https://youtube.com/watch?v=" + jsonData["Channel"]['brandingSettings']['channel']['unsubscribedTrailer']+ "', '_blank');");
            document.getElementById(name + "TrailerThumbnail").src = jsonData["Trailer"]["thumbnails"]["high"]["url"];
            document.getElementById(name + "TrailerTitle").innerText = jsonData["Trailer"]["title"];
        })
        .catch(error => {
            console.error('There was an error getting the data json file:', error);
    })
}

loadChannelData("majinkle");
loadChannelData("minnisotan");