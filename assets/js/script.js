const callAPI = "https://rickandmortyapi.com/api/character"

fetch('https://rickandmortyapi.com/api/character', {
    method: 'GET'
})
    .then(response => response.json())
    .then(function (json) {


        let container = document.querySelector('.container_cards')

        json.results.map(function (results) {
            container.innerHTML += '<div class="card mb-4 shadow-sm"> <img class="card-img-top" src=' + results.image + '>' +
                '<br>' + '<span>Nome: ' + results.name + '</span> ' +
                '<span>Status: ' + results.status + '</span>' +
                '<span>Localização: ' + results.location.name + '</span><br></div>'
        })

    })

    