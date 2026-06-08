// QUERRY SELECTORS
const $container = document.querySelector("body");
const $searshForm = document.querySelector("#pokemon-searsh-form");
const $datalist = document.querySelector("#pokemon-searsh-list");
const $inputValueForm = document.querySelector("#form-searsh-value");

const $Pname = document.querySelector("#pokemon-name");
const $Ppreview = document.querySelector("#pokemon-preview");
const $Ptype = document.querySelector("#pokemon-type");
const $Phealth = document.querySelector("#pokemon-hp");

// MEMORY
const APIurl = "https://pokeapi.co/api/v2";

// CODE
document.addEventListener("DOMContentLoaded", async () => {
	const response = await fetch(APIurl + "/pokemon?limit=151");
	const DATA = await response.json();

	console.log(DATA);

	for (let i = 0; i < DATA.length; i++) {
		const option = document.createElement("option");

		option.value = DATA.result[i].name;

		$datalist.appendChild(option);
	}
});

$searshForm.addEventListener("submit", async (e) => {
	e.preventDefault();

	const response = await fetch(APIurl + "/pokemon/" + $inputValueForm.value);
	const DATA = await response.json();

	console.log(DATA);

	/*
	    $Phealth.textContent = "HP: " + DATA.
	    $Pname.textContent = DATA.
	    $Ppreview.textContent = DATA.
	    $Ptype.textContent = DATA.
    */
});
