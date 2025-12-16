//1
async function getJoke() {
    try {
        const res = await fetch('https://official-joke-api.appspot.com/random_joke')
        const joke = await res.json()
        console.log(`setup: ${joke.setup}`);
        console.log(`punchline: ${joke.punchline}`);
    } catch {
        console.log('Failed to load joke');
    }
}

// getJoke()

//2
async function getJokeType() {
    try {
        const res = await fetch('https://official-joke-api.appspot.com/random_joke')
        const joke = await res.json()
        const type = await joke.type.toUpperCase()
        console.log(`type: ${type}`);
        console.log(`setup: ${joke.setup}`);
        console.log(`punchline: ${joke.punchline}`);
    } catch {
        console.log('Failed to load joke');
    }
}

// getJokeType()

//3
async function getJokeLength() {
    try {
        const res = await fetch('https://official-joke-api.appspot.com/random_joke')
        const joke = await res.json()
        const setupLength = await joke.setup.length
        const punchlineLength = await joke.punchline.length
        console.log(`SETUP: ${setupLength} characters, PUNCHLINE: ${punchlineLength} characters`);
    } catch {
        console.log('Failed to load joke');
    }
}

// getJokeLength()

//4
async function checkJoke() {
    try {
        const res = await fetch('https://official-joke-api.appspot.com/random_joke')
        const joke = await res.json()
        if (joke.punchline.includes('?')){
            console.log(`Punchline contains a question`);
        }else{
            console.log(`No question`);
        }
    } catch {
        console.log('Failed to load joke');
    }
}

// checkJoke()


