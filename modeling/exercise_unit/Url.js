// @ts-check

// BEGIN (write your solution here)
class Url {
  constructor(url) {
    this.url = url
  }
  getScheme() {
    const [scheme] = this.url.split("://")
    return scheme
  }
  getHostName() {
    const [, restOfUrl] = this.url.split("://")
    const [hostAndQuery] = restOfUrl.split("?");
    const [hostAndPort] = hostAndQuery.split("/");
    const [hostname] = hostAndPort.split(":")
    return hostname
  }
  getQueryParams() {
    const result = {}
    const [, queryParamsString] = this.url.split("?")
    const params = queryParamsString.split("&")
    for (const param of params) {
      const [key, value] = param.split("=")
      result[key] = value
    }
    console.log(result);
    return result
  }
  getQueryParam(key, defaultValue = null) {
    const queryStart = this.url.indexOf('?')
    if (this.url.indexOf(key) === -1 || queryStart === -1) {
      return defaultValue
    }

    const queryString = this.url.slice(queryStart + 1)
    const params = queryString.split("&")
    for (const param of params) {
      const [paramKey, paramValue] = param.split("=")
      if (paramKey === key) {
        return paramValue
      }
    }
  }
  equals(newUrl) {
    return this.url === newUrl.url
  }
}

export default Url
// END


// teacher
export default class Url {
  constructor(url) {
    this.url = new URL(url)
    this.url.scheme = this.url.protocol.slice(0, -1)
    this.url.queryParams = Object.fromEntries(this.url.searchParams)
  }

  getScheme() {
    return this.url.scheme
  }

  getHostName() {
    return this.url.hostname
  }

  getQueryParams() {
    return this.url.queryParams
  }

  getQueryParam(key, defaultValue = null) {
    return this.url.searchParams.get(key) ?? defaultValue
  }

  toString() {
    return this.url.toString()
  }

  equals(url) {
    return (this.toString() === url.toString())
  }
}