//First day of NYT connections puzzle game
const firstPuzzleDate = new Date('2023-06-12')
const oneDayInMs = 24*60*60*1000

function randomDate(){
const yesterday = new Date(Date.now() - oneDayInMs)
const range = yesterday.getTime() - firstPuzzleDate.getTime()
const randomTimeStamp = firstPuzzleDate.getTime() + Math.random() * range

//ISO string is required by the API
return new Date(randomTimeStamp).toISOString().split('T')[0]
}

export async function getRandomPuzzle() {
  const date = randomDate()
  const response = await fetch(`https://www.nytimes.com/svc/connections/v2/${date}.json`)
  const data = await response.json()
  if (data.status !== 'OK') throw new Error(`No puzzle for ${date}`)
  return { date, categories: data.categories }
}