var firstP= document.getElementById("demo");
var secondP= document.getElementById("demo2");

var  quotesList=[
    {
        quote: "Do not take life too seriously. You will not get out alive.",
        author:'--Elbert Hubbard'
    },
    {
        quote: "Resentment is like drinking poison and waiting for your enemies to die.",
        author:'--Nelson Mandela'
    },
    {
        quote: "You miss 100% of the shots you don't take.",
        author:'--Wayne Gretzy'
    },
    {
        quote: "It's not what happens to you, but how you react to it that matters.",
        author:'--Epictetus'
    },
    {
        quote: "Resentment is like drinking poison and waiting for your enemies to die.",
        author:'--Nelson Mandela'
    },
    {
        quote:"The best revenge is massive success.",
        author:'--Frank Sinatra'
    },
    {
        quote:"“Without music, life would be a mistake.”",
        author:'-- Friedrich Nietzsche'
    },
    {
        quote:"“We accept the love we think we deserve.",
        author:'-- Stephen Chbosky'
    },
    {
        quote:"“Live as if you were to die tomorrow. Learn as if you were to live forever.”",
        author:'-- Mahatma Gandhi'
    },
    {
        quote:"“Always forgive your enemies; nothing annoys them so much.”",
        author:'-- Oscar Wilde'
    },
]

function QuoteOfTheDay(){
  var x=Math.floor(Math.random()*quotesList.length);
  firstP.innerHTML=quotesList[x].quote;
  secondP.innerHTML=quotesList[x].author;

    
}

