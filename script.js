const card = document.getElementById('pokemonCard')

async function getPokemon(name){
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    if(!response.ok){
        throw new Error("Pokemon not found")
    }
    const data = await response.json()
    return data
}

async function fetchData(){
    const input = document.getElementById("textBox").value.toLowerCase()
    card.innerHTML= ''

    if (!input) {
        card.innerHTML = `<p class="error-text">Please enter a Pokémon</p>`
        return
    }

    try {
        document.querySelector('.loader').style.display = 'block'
        const data = await getPokemon(input)
        document.querySelector('.loader').style.display = 'none'
        card.style.display = 'flex'

        const img = document.createElement('img')
        img.src = data.sprites.front_default
        img.classList.add('pokemon-img')
        card.appendChild(img)

        const h2 = document.createElement('h2')
        const name = data.name.charAt(0).toUpperCase() + data.name.slice(1)
        h2.textContent = name
        h2.classList.add('gradient-text')
        card.appendChild(h2)

        const type = document.createElement('p')
        const types = data.types.map(t => t.type.name)
        type.textContent = types.join(", ")
        type.classList.add('type')
        card.appendChild(type)

        createStatBars(data.stats)

    } catch (error) {
        document.querySelector('.loader').style.display = 'none'
        card.innerHTML = `<p class="error-text">Search not found</p>`
    }
}

function createStatBars(stats){
    stats.forEach(stat => {
        const statDiv = document.createElement('div')
        statDiv.classList.add('stat')

        const name = document.createElement('span')
        name.classList.add('stat-name')
        name.textContent = stat.stat.name.toUpperCase()
        statDiv.appendChild(name)

        const barBg = document.createElement('div')
        barBg.classList.add('stat-bar-bg')
        statDiv.appendChild(barBg)

        const bar = document.createElement('div')
        bar.classList.add('stat-bar')
        const value = Math.min(stat.base_stat, 100)
        bar.dataset.value = value
        barBg.appendChild(bar)

        card.appendChild(statDiv)

        setTimeout(() => {
            bar.style.width = `${value}%`
            if(stat.stat.name === "hp") bar.style.background = "#22c55e"
            if(stat.stat.name === "attack") bar.style.background = "#ef4444"
            if(stat.stat.name === "defense") bar.style.background = "#facc15"
            if(stat.stat.name === "special-attack") bar.style.background = "#8b5cf6"
            if(stat.stat.name === "special-defense") bar.style.background = "#3b82f6"
            if(stat.stat.name === "speed") bar.style.background = "#f97316"
        }, 100)
    })
}