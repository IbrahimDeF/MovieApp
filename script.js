// let main variables
let input = document.querySelector("input");
let search = document.querySelector("#searchBtn");
let result = document.querySelector("#movieContainer");

let apiKey = "407abe784d6495b443228f4b980f5ea4";

search.addEventListener("click", checkData);

function checkData() {
  if (input.value !== "") {
    let api = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${input.value}&language=en-US&page=1`;
    // let api = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`;
    fetch(api)
      .then((respose) => respose.json())
      .then((data) => {
        showData(data);
        return data;
      });
  }
}

function showData(data) {
  result.innerHTML = "";
  let aboutmovie = data.results;
  aboutmovie.forEach((ele) => {
    if (ele.poster_path != null) {
      // create element
      let card = document.createElement("div");
      let img = document.createElement("img");
      let h3 = document.createElement("h3");
      let vote = document.createElement("div");
      let relese = document.createElement("p");
      let describe = document.createElement("p");

      // add  attr
      card.className = "movie-card";
      img.src = `https://image.tmdb.org/t/p/w500${ele.poster_path}`;
      h3.innerHTML = `Name: ${ele.title}`;
      vote.className = "vote";
      relese.innerHTML = `Release: ${ele.release_date}`;
      relese.className = "release";
      let rating = Math.round(ele.vote_average);
      vote.innerHTML = `Vote: ${rating}`;
      describe.innerHTML = `Describe: ${ele.overview || "Not Found"}`;
      describe.className = "describe";

      if (rating >= 7) {
        vote.classList.add("high");
      } else if (rating >= 5) {
        vote.classList.add("medium");
      } else {
        vote.classList.add("low");
      }

      // append ele
      result.appendChild(card);
      card.appendChild(img);
      card.appendChild(h3);
      card.appendChild(vote);
      card.appendChild(relese);
      card.appendChild(describe);
    }
  });
}

window.onload = showPop;

function showPop() {
  //   let api = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${input.value}&language=en-US&page=1`;
  let api = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`;
  fetch(api)
    .then((respose) => respose.json())
    .then((data) => {
      dd(data);
      return data;
    });
}

function dd(data) {
  let aboutmovie = data.results;
  aboutmovie.forEach((ele) => {
    if (ele.poster_path != null) {
      // create element
      let card = document.createElement("div");
      let img = document.createElement("img");
      let h3 = document.createElement("h3");
      let vote = document.createElement("div");
      let relese = document.createElement("p");
      let describe = document.createElement("p");

      // add  attr
      card.className = "movie-card";
      img.src = `https://image.tmdb.org/t/p/w500${ele.poster_path}`;
      h3.innerHTML = `Name: ${ele.title}`;
      vote.className = "vote";
      relese.innerHTML = `Release: ${ele.release_date}`;
      relese.className = "release";
      let rating = Math.round(ele.vote_average);
      vote.innerHTML = `Vote: ${rating}`;
      describe.innerHTML = `Describe: ${ele.overview}`;
      describe.className = "describe";

      if (rating >= 7) {
        vote.classList.add("high");
      } else if (rating >= 5) {
        vote.classList.add("medium");
      } else {
        vote.classList.add("low");
      }
      console.log(rating);

      // append ele
      result.appendChild(card);
      card.appendChild(img);
      card.appendChild(h3);
      card.appendChild(vote);
      card.appendChild(relese);
      card.appendChild(describe);
    }
  });
}
