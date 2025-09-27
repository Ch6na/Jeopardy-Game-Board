const NUM_CATEGORIES = 6;
const NUM_QUESTIONS_PER_CAT = 5; 


//categories is the main data structure for the app; it looks like this:

class clueArray {
  const(id, title, clues) {
    this.id = id; //this: This keyword refers to the current object instance. It allows you to access or modify properties and methods belonging to that specific object.
    this.title = title; 
    this.clues = clues;
  }
}
// this is the response of the getCategory looks like, picking out the details and structuring the response  [
//    { title: "Math",
//      clues: [
//        {question: "2+2", answer: 4, showing: null},
//        {question: "1+1", answer: 2, showing: null}
//        ...
//      ],
//    },
//    { title: "Literature",
//      clues: [
//        {question: "Hamlet Author", answer: "Shakespeare", showing: null},
//        {question: "Bell Jar Author", answer: "Plath", showing: null},
//        ...
//      ],
//    },
//    ...
//  ]

let categories = []; //will hold the categories and the category details 


/** Get NUM_CATEGORIES random category from API.
 *
 * Returns array of category ids
 */

async function getCategoryIds() { //needs to wait for the response to come back before continuing, making API call to get categoryIDs
  let response = await axios.get(
    "https://rithm-jeopardy.herokuapp.com/api/categories?count=100"
  );
  let catIds = response.data.map((cat) => cat.id);
  return _.sampleSize(catIds, 6);
 
}

/** Return object with data about a category:
 *
 *  Returns { title: "Math", clues: clue-array }
 *
 * Where clue-array is:
 *   [
 *      {question: "Hamlet Author", answer: "Shakespeare", showing: null},
 *      {question: "Bell Jar Author", answer: "Plath", showing: null},
 *      ...
 *   ]
 */

async function getCategory(catId) {
  let response = await axios.get(
    `https://rithm-jeopardy.herokuapp.com/api/category?id=${catId}`
  );
  params: {
    id: catId;
  }
  let cat = response.data;
  let clues = cat.clues.map((clue) => ({
    question: clue.question,
    answer: clue.answer,
    showing: null,
  }));
  return { title: cat.title, clues };
}

/** Fill the HTML table#jeopardy with the categories & cells for questions.
 *
 * - The <thead> should be filled w/a <tr>, and a <td> for each category
 * - The <tbody> should be filled w/NUM_QUESTIONS_PER_CAT <tr>s,
 *   each with a question for each category in a <td>
 *   (initally, just show a "?" where the question/answer would go.)
 */

function fillTable() {
  let table = document.querySelector('#jeopardy'); //uses JavaScript to select an HTML element from the Document Object Model (DOM) and assign it to a variable named table
  let thead = table.querySelector('thead'); //jquery library, creates new thead element
  let tbody = table.querySelector('tbody'); //jquery library, creates new tbody element 
  let row = document.createElement('tr');
  let cell = document.createElement('td');
}
//If thead doesn't exist, this is how to create the table  
if (!thead) {
  thead = document.createElement('thead'); //This code creates a new <thead> element and assigns it to the thead variable. This element can then be further manipulated //(e.g., adding rows and cells) and appended to a table element in the DOM.
    table.prepend(thead); //jQuery, where a <thead> element is being inserted at the beginning of a <table> element
}
if (!tbody) {
  tbody = document.createElement('tbody');
  table.appendChild
}
else {
  tbody.innerHTML = '';
}

/** Handle clicking on a clue: show the question or answer.
 *
 * Uses .showing property on clue to determine what to show:
 * - if currently null, show question & set .showing to "question"
 * - if currently "question", show answer & set .showing to "answer"
 * - if currently "answer", ignore click
 * */

function handleClick(evt) {}

/** Wipe the current Jeopardy board, show the loading spinner,
 * and update the button used to fetch data.
 * this is the result from the getCategory function
 */

function showLoadingView() {}

/** Remove the loading spinner and update the button used to fetch data. */

function hideLoadingView() {}

/** Start game:
 *
 * - get random category Ids
 * - get data for each category
 * - create HTML table
 * */

async function setupAndStart() {
  let catIds = await getCategoryIds();
  for (let catId of catIds) {
    let category = await getCategory(catId);
    categories.push(category);
  }
}


/** On click of start / restart button, set up game. */

let startButton = document.getElementById("start");
startButton.addEventListener("click", setupAndStart);
/** On page load, add event handler for clicking clues */

// TODO
//each function triggers a separate step one-by-one dependingo n what is called
