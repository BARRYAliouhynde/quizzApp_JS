// const configContainer = document.querySelector(".config-container");
// const quizContainer = document.querySelector( ".quiz-container" );
// const resultContainer = document.querySelector(".result-container" );
// const answerOptions = document.querySelector(".answer-options");
// const nextQuestionBtn = document.querySelector(".next-question-btn");
// const questionStatus = document.querySelector(".question-status");
// const timerDisplay = document.querySelector(".time-duration");




//  // Quiz state variables
// const QUIZ_TIME_LIMIT = 15;
//  let currentTime = QUIZ_TIME_LIMIT;
//  let timer = null;
//  let quizCategory = "programming";
//  let numberOfQuestions = 5;
//  let categoryQuestions = null;
//  const questionsIndexHistory = [];
// let correctAnswersCount = 0;
 
// //Display the quiz result and   the quiz container
// const showQuizResult = () => {
//   quizContainer.style.display= "none";
//   resultContainer.style.display = "block";
    
//     const resultText = `You answered <b>${ correctAnswersCount }</b> out of <b>${ numberOfQuestions }</b>
//     questions correctly. Great effort!`;
//   document.querySelector(".result-message").innerHTML = resultText;
// }
 
// // Clear and reset the timer
//  const resetTimer = () => {
//   clearInterval(timer);
//   currentTime = QUIZ_TIME_LIMIT;
//   timerDisplay.textContent = `${currentTime}s`;
// }

// // Initialize and start the timer for the current question
// const startTimer = () => {
//     timer = setInterval( () =>
//     {
//         currentTime--;
//         timerDisplay.textContent = `${currentTime}s`;

//         if ( currentTime <= 0 )
//         {
//             clearInterval( timer );
//             highlightCorrectAnswer();
//             nextQuestionBtn.style.visibility = "visible";
//             quizContainer.querySelector(".quiz-timer" ).style.background = "#c31402";

//             // Disable all answer options after one option is selected
//             answerOptions.querySelectorAll( ".answer-option" ).forEach( option => option.style.pointerEvents =
//                 "none" );
//         }
//     }, 1000);
//  }

// // Fetch a random question from based on the selected category
//  const getRandomQuestion = () =>{
//   const categoryQuestions = questions.find(cat => cat.category.toLowerCase() === quizCategory.toLowerCase
//       () ).questions || [];
     
//     // Show the results if all questions have been used
//     if(questionsIndexHistory.length >= Math.min(categoryQuestions.length, numberOfQuestions)){
//         return showQuizResult();
//         }
     
//     // Filter out already asked questions and choose a random one
//     const availableQuestions = categoryQuestions.filter((_, index) => !questionsIndexHistory.includes
//         ( index ) );
    
//     const randomQuestion = availableQuestions[ Math.floor( Math.random() * availableQuestions.length ) ];
    
//     questionsIndexHistory.push(categoryQuestions.indexOf(randomQuestion));
//     return randomQuestion;
// }



// // Highlight the correct answer option and and icon
// const highlightCorrectAnswer = () =>
// {
//     const correctOption = answerOptions.querySelectorAll(".answer-option")[categoryQuestions.correctAnswer];
//     correctOption.classList.add("correct");
//     const iconHTML =`<span class="material-symbols-rounded"> check_circle </span>`;
//     correctOption.insertAdjacentHTML( "beforeend", iconHTML );
// }


// // Handle the user's answer selection
// const handleAnswer = ( option, answerIndex ) =>
// {
//     clearInterval( timer );
    
//     const isCorrect = categoryQuestions.correctAnswer === answerIndex;
//     option.classList.add(isCorrect ? 'correct' : 'incorrect');
//     !isCorrect ? highlightCorrectAnswer() : correctAnswersCount++;
    
//     // Insert icon based on correctness
//     const iconHTML = `<span class="material-symbols-rounded"> ${ isCorrect ? 'check_circle' : 'cancel' } </span>`;
//     option.insertAdjacentHTML( "beforeend", iconHTML );
    
//     // Disable_all answer options after one option is selected

//     answerOptions.querySelectorAll(".answer-option").forEach( option => option.style.pointerEvents = "none" );
//     nextQuestionBtn.style.visibility = "visible";
// }

// // Render the current question and its options in the quiz
//  const renderQuestion = () => {
//   categoryQuestions = getRandomQuestion();
//   if(!categoryQuestions) return; 
//   resetTimer();
//   startTimer();
     
//    // Update the UI
//   answerOptions.innerHTML = "";
//   nextQuestionBtn.style.visibility = "hidden";
//   quizContainer.querySelector(".quiz-timer" ).style.background = "#32313C";
//   document.querySelector(".question-text").textContent = categoryQuestions.question;
//   questionStatus.innerHTML = `<b>${questionsIndexHistory.length}</b> of <b>${numberOfQuestions}</b> Questions`;

// //Create options <li> elements, append them and add click event listener
// categoryQuestions.options.forEach( (option, index) => {
//   const li = document.createElement("li");
//   li.classList.add("answer-option");
//   li.textContent = option;
//   answerOptions.appendChild(li);
//   li.addEventListener("click", () => handleAnswer(li, index));
//  });

// }

// // Start the quiz and render the random question
//  const startQuiz = () => {
//   configContainer.style.display = "none";
//   quizContainer.style.display = "block";
//   // Update the quiz category and number of questions
//   quizCategory = configContainer.querySelector(".category-option.active").textContent;
//   numberOfQuestions =parseInt(configContainer.querySelector(".question-option.active").textContent);
//   renderQuestion();
// }

//  // Highlight the selected option on click - category or no. of question
// document.querySelectorAll(".category-option, .question-option").forEach(option => {
//   option.addEventListener("click", () =>{
//     option.parentNode.querySelector(".active").classList.remove("active");
//     option.classList.add("active");
// } );
// });

// // Reset the quiz and return to the configuration container
// const resetQuiz = () =>
// {
//     resetTimer();
//     correctAnswersCount = 0;
//     questionsIndexHistory.length = 0;
//     configContainer.style.display = "block";
//     resultContainer.style.display = "none";
// }

// // renderQuestion();
// nextQuestionBtn.addEventListener("click", renderQuestion);
// document.querySelector(".try-again-btn").addEventListener("click", resetQuiz);
// document.querySelector(".start-quiz-btn").addEventListener("click", startQuiz);

let quizContainer = document.querySelector( ".quiz-container" );
let answerOptions = document.querySelector( ".answer-options" );
let nextQuestionBtn = document.querySelector( ".next-question-btn" );
let questionStatus = document.querySelector( ".question-status" );
let quizFooter = document.querySelector( "quiz-footer" );
let timerDisplay = document.querySelector( ".time-duration" );
let resultContainer = document.querySelector( ".result-container" );
let tryAgain = document.querySelector( ".try-again-btn" );
let configContainer = document.querySelector( ".config-container" );

let QUIZ_TIME_LIMIT = 15;
let currentTime = QUIZ_TIME_LIMIT;
let quizCategory = "programming";
let categoryQuestions = null;
let questionsIndexHistory = [];
let numberOfQuestions = 3;
let timer = null;
let correctAnswersCounter = 0;


let getRandomQuestion = () =>
{
  const categoryQuestions = questions.find( cat => cat.category.toLowerCase() === quizCategory.toLowerCase()).questions || [];
  

   if ( questionsIndexHistory.length >= Math.min( categoryQuestions.length, numberOfQuestions) )
  {
     return showQuizResult();
  };

  let availableQuestions = categoryQuestions.filter( ( _, index ) => !questionsIndexHistory.includes( index ) );

  let randomQuestion = availableQuestions[Math.floor( Math.random() * availableQuestions.length )];

  questionsIndexHistory.push( categoryQuestions.indexOf( randomQuestion ) );
  return randomQuestion;
}

const resetTimer = () =>
{
  clearInterval( timer );
  currentTime = QUIZ_TIME_LIMIT;
  timerDisplay.textContent = `${currentTime}s`;
}
const startTimer = () =>
{
  timer = setInterval(() => {
    currentTime--;

    timerDisplay.textContent = `${ currentTime }s`;

    if (currentTime <= 0) {
      clearInterval( timer );
      highlightAnswer();
      nextQuestionBtn.style.visibility = "visible";
      quizContainer.querySelector( ".quiz-timer" ).style.background = "#c31402";
    }

  },1000 );
}


const highlightAnswer = () =>
{
  const correctOption = answerOptions.querySelectorAll( ".answer-option" )[ categoryQuestions.correctAnswer ];
  correctOption.classList.add( "correct" );
  const iconHtml = `<span class="material-symbols-rounded">check_circle</span>`;
  correctOption.insertAdjacentHTML( "beforeend", iconHtml );
  
  answerOptions.querySelectorAll( ".answer-option" ).forEach( option => option.style.pointerEvents = "none" );
  nextQuestionBtn.style.visibility = "visible";
}

const handleAnswer = ( answer, answerIndex ) =>
{
  const isCorrect = categoryQuestions.correctAnswer === answerIndex;
  clearInterval( timer );
  answer.classList.add( isCorrect ? 'correct' : 'incorrect' );

  !isCorrect ? highlightAnswer() : correctAnswersCounter++;

  const iconHtml = `<span class="material-symbols-rounded"> ${isCorrect ? 'check_circle' : 'cancel' }  </span>`;

  // const element = answerOptions.querySelectorAll( ".answer-option" )[ categoryQuestions.correctAnswer ];
  answer.insertAdjacentHTML( "beforeend", iconHtml );

  nextQuestionBtn.style.visibility = "visible";
  answerOptions.querySelectorAll( ".answer-option" ).forEach( option => option.style.pointerEvents = "none" );
}

let renderQuestion = () =>
{
 categoryQuestions = getRandomQuestion();
  if(!categoryQuestions) return; 
  resetTimer();
  startTimer();
  
  // update UI
  answerOptions.innerHTML = "";
  quizContainer.querySelector( ".question-text" ).textContent = categoryQuestions.question;
   nextQuestionBtn.style.visibility = "hidden";
  questionStatus.innerHTML = `<b> ${ questionsIndexHistory.length } </b> of <b>${ numberOfQuestions }</b> Questions`;
  quizContainer.querySelector( ".quiz-timer" ).style.background = " #32313C";

  
  categoryQuestions.options.forEach( (option, index) =>
  {
    let li = document.createElement( "li" );
    li.classList.add( "answer-option" );
    li.textContent = option;
    answerOptions.appendChild( li );
    li.addEventListener( "click", () => handleAnswer( li, index ) );
  } );
  
}

const showQuizResult = () =>
{
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";
  resultContainer.querySelector( ".result-message" ).innerHTML =
    ` You answered <b>${correctAnswersCounter} </b> out of <b>${numberOfQuestions} </b> questions correctly. Great effort!`
}
const resetQuiz = () =>
{
  resetTimer();
  correctAnswersCounter = 0;
  questionsIndexHistory.length = 0;
  resultContainer.style.display = "none";
  configContainer.style.display = "block";
}

const startQuiz = () =>
{
  quizCategory = configContainer.querySelector( ".category-option.active" ).textContent;
  numberOfQuestions = parseInt( configContainer.querySelector( ".question-option.active" ).textContent );

  configContainer.style.display = "none";
  quizContainer.style.display = "block";

  renderQuestion();
}

document.querySelectorAll( ".question-option, .category-option" ).forEach( option =>
{
  option.addEventListener( "click", () =>
  {
    option.parentNode.querySelector( ".active" ).classList.remove( "active" );
    option.classList.add( "active" );
  } );
} );
// const resetQuiz = () =>
// {
//     resetTimer();
//     correctAnswersCount = 0;
//     questionsIndexHistory.length = 0;
//     configContainer.style.display = "block";
//     resultContainer.style.display = "none";
// }


renderQuestion();

nextQuestionBtn.addEventListener( "click", renderQuestion );
tryAgain.addEventListener( "click", resetQuiz );
configContainer.querySelector( ".start-quiz-btn" ).addEventListener( "click", startQuiz );