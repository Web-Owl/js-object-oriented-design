const normalize = (coll) => {
  const result = {}
  for (const item of coll) {
    const {name, country} = item
    const normalizedName = name.trim().toLowerCase()
    const normalizedCountry = country.trim().toLowerCase()
    if (!Object.hasOwn(result, normalizedCountry)) {
      result[normalizedCountry] = []
    }
    if (result[normalizedCountry].indexOf(normalizedName) === -1) {
      result[normalizedCountry].push(normalizedName)
      result[normalizedCountry].sort()
    }
  }
  return result
}

export { normalize }

// teacher
export default data => data
  .map(({ name, country }) => ({ city: name.toLowerCase(), country: country.toLowerCase() }))
  .map(({ city, country }) => ({ city: city.trim(), country: country.trim() }))
  .map(({ city, country }) => [country, city])
  .sort() // sort countries and cities
  .reduce((acc, [country, city]) => {
    const citiesAcc = acc[country] ?? []
    const cities = citiesAcc.concat(city)
    const uniqueCities = new Set(cities)
    return { ...acc, [country]: [...uniqueCities] }
  }, {})