const url = new URL('play.html', location.href)
url.search = location.search
location.replace(url.href)
