// ==========================
// ELEMENT
// ==========================

const loading = document.getElementById("loading");
const welcome = document.getElementById("welcome");
const envelopeSection = document.getElementById("envelopeSection");
const book = document.getElementById("book");
const endingPage = document.getElementById("endingPage");

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");
const restartBtn = document.getElementById("restartBtn");

const chapterTitle = document.getElementById("chapterTitle");
const chapterContent = document.getElementById("chapterContent");
const pageNumber = document.getElementById("pageNumber");
const progressBar = document.getElementById("progressBar");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");


// ==========================
// LOADING
// ==========================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        loading.style.opacity="0";

        setTimeout(()=>{

            loading.style.display="none";

        },1000);

    },1800);

});

// ==========================
// OPEN LETTER
// ==========================

startBtn.addEventListener("click",()=>{

    welcome.style.display="none";

    envelopeSection.style.display="flex";

    setTimeout(()=>{

        continueBtn.style.display="block";

    },1000);

});

// ==========================
// CONTINUE
// ==========================

continueBtn.addEventListener("click",()=>{

    envelopeSection.style.display="none";

    book.style.display="flex";

    showChapter();

});

// ==========================
// CHAPTER DATA
// ==========================

const chapters = [

{
title:"Chapter One\nThe Day You Found Me",

content:`When we first talked, you were the one who sent the first message.

I was never the type of person who liked to contact someone first. If someone reached out to me, I usually just replied normally.

Until now, I still wonder...

How did you find me?

Why did you decide to send me a message and start talking to me?

Because at that time, I wasn't looking for love anymore.

I had already decided that I didn't want to fall in love or get involved in a relationship again.

But somehow...

I still replied to your message.

From the beginning, I only saw you as a friend.

A few hours and days later, you asked for my photo, and then you showed me yours too.

After that, you suddenly asked for my WhatsApp number.

That was the first time I wondered...

Maybe you started becoming interested in me.

Since we started talking on WhatsApp, you began sending me messages more often and replying to my stories.

For me, that was where everything started.

Then you told me that you liked me, even though we had not known each other for long.

At that time, I barely even talked to you.

And I started wondering...

How could someone develop feelings so quickly?

When I asked you why, you said it was because I was unique, because of who I was, and because you felt comfortable and safe with me.

But I still wondered...

Can comfort at the beginning sometimes become a trap?

Shouldn't someone get to know another person more deeply before calling it love?

That was why I rejected you at first and ignored some of your messages.

Not because I hated you.

I was just afraid of falling in love again.

I knew how painful it could become.

At that time, I had only recently recovered from something that affected me deeply, and I didn't want to go through the same thing again.

But day by day, you kept trying to get closer to me.

And slowly, I started to see your effort.

I still remember when you asked me to give you a chance.

You said it felt like you were begging for love from someone who didn't even love you yet.

And somehow...

I finally gave you that chance.

Actually, it happened because of a misunderstanding.

I had not truly said yes yet, but you already thought I had accepted you.

In the end, because I didn't want to hurt your feelings, I chose to accept this relationship.

After that, you started saying many romantic things.

But honestly...

At that time, I only saw them as sweet words from someone who was good at expressing feelings.

I wasn't fully able to believe them yet.

You continued sending me messages every day.

Maybe that was where my feelings slowly started to grow.

Honestly, I didn't even know how to love someone properly at that time.

I was still trying to understand myself.

You often said that I didn't love you, that I was cold.

But it wasn't because I had no feelings.

I just didn't know how to show my love the way you needed.

Because being with you was my first relationship after I had chosen to close my heart for a long time.`
},

{
title:"Chapter Two\nThe Differences We Faced",

content:`A few days after we officially became a couple, we started facing differences that had actually existed from the beginning.

I still remember a conversation that made you upset.

At that time, I often talked about marriage because for me, a relationship should have a purpose and direction.

But you told me that hearing about it every day started to feel overwhelming.

That was when I realized that we looked at some things differently.

You felt that our differences were too big, like the sky and the earth.

And you decided to end our relationship.

The painful part was...

You chose to leave when I was finally starting to become interested in you and slowly falling in love.

I never wanted to force you to stay.

I accepted your decision, even though it hurt.

I still remember when you said it was the best decision and that you would stop contacting me because everything only felt like a waste of time.

But strangely...

After some days and weeks, you were the one who came back.

You started asking about how I was doing, you wanted to know about my life, and slowly you became present again.

That was when I felt confused.

Because before, you were the one who said everything was over.

You were the one who said you wouldn't contact me again.

But in the end, you were also the one who opened that door again.

You told me that you couldn't forget me.

You wanted to make sure I was okay.

And because my feelings for you had already started to grow...

I accepted you back.

After we were together again, I started seeing some changes in you.

We spent time together again and slowly became closer than before.

At that moment, I started understanding what you meant when you said you felt like you were begging for love from me.

I realized that sometimes I looked cold and not very romantic.

So I started trying to learn how to show my feelings better.

I tried to become someone who could express love more openly.

And I still remember when you said it was okay.

You knew I was still learning how to express my feelings and show my way of loving you.`
},

{
title:"Chapter Three\nThe Things I Started To Understand",

content:`As time went by, we shared many moments together.

I still remember the first time I felt jealous.

I felt jealous of your friends and the people who seemed so happy when they talked with you.

Slowly, I also started learning more about your past.

You told me about your childhood, your friends, and the problems you had faced in your life.

From those stories, I saw someone who had a big heart.

Someone who had a lot of empathy and was always willing to help others whenever they needed you.

That was one of the things I admired about you.

But at the same time...

I started feeling that something was changing.

Slowly, I felt you becoming colder toward me.

Those feelings made me think a lot.

I tried to ask you honestly.

Sometimes I even pushed you to tell me what was really happening because I wanted to understand.

And eventually, you answered me honestly.

After that, there was a misunderstanding between us that made both of us feel hurt and disappointed.

You felt disappointed because I tested you.

I understand why it hurt you.

Looking back, I know that my way of handling my fear was not the right way.

But I want you to know...

My intention was never to play with your feelings.

I was only trying to find an answer to the fear inside my head.

I wanted to know if the changes I felt were real or if they were only my own assumptions.

I wanted to prove to myself that maybe I was just overthinking.

I tried to see how you would act when there was an opportunity, because I noticed that you were someone who could easily talk with other girls, whether they were friends or people you had just met.

Maybe for you, it was something normal.

But from my perspective, it created a fear inside me.

A fear of losing someone I had started to care about deeply.

Maybe we were both just trying to protect ourselves in different ways.

You were trying to be understood.

And I was trying to feel safe.

But sometimes, without realizing it, our fears caused us to hurt each other.`
},

{
title:"Chapter Four\nTrying To Find My Way Back",

content:`I still remember when you asked me to become the person I was before.

You wanted me to love you like I did in the beginning, without always being trapped in my fears.

And I truly tried.

I tried to become someone who could laugh again, make jokes, and bring happiness to you.

I wanted us to enjoy this relationship again without being controlled by fear and overthinking.

But honestly...

There was one thing you said that stayed in my heart.

When you said that I was your escape.

Maybe you didn't mean it the way I understood it.

But those words still hurt me.

Because before that, I always believed that I was someone you truly wanted to build a future with.

Someone you wanted to create a home with, grow together with, and love until we were old.

But after hearing those words, I started questioning myself.

Was I only someone who came into your life at the right time?

Was I only someone who filled a space that was empty?

Sometimes I felt like I was a clown trying to make someone smile, while that clown was also tired and secretly wanted to be smile but I realized we're not both clowns... it's just me. My life is basically a comedy show

Every time I tried to become the person I was before, every time I tried to bring back the warmth between us...

I often felt you slowly becoming more distant.

Even so, I kept trying to think positively.

I told myself maybe you were tired, busy, or dealing with something you couldn't explain yet.

So every day, I kept learning the same word.

Understanding.

I tried to understand your feelings.

I tried to understand your actions.

I tried to understand your changes.

Until I slowly forgot how to understand myself.

You were always honest with me, and I appreciate that.

But sometimes, the words "I love you" feel different from the first time you said them.

Back then, I could feel the certainty behind those words.

Now, sometimes I feel like those words are said only to calm my worries.

Maybe I am wrong.

But that is honestly how I feel.

I often ask myself...

Why does loving someone sometimes feel so exhausting?

Why does something that should feel like home sometimes become a place where I feel tired?

I never regret loving you.

If I had to start everything again...

Maybe I would still choose to know you.

Because through you, I learned many things about myself.

I learned that loving someone else should never mean losing myself.`
},

{
title:"Chapter Five\nI Just Want You To Understand Me",

content:`I also want you to know one thing.

During our relationship, I always tried to protect your feelings.

Things that I thought could make you uncomfortable, I slowly let go.

I reduced my conversations with some of my friends.

I distanced myself from people who I thought might create doubts between us.

There was even someone I blocked because I knew it would make you uncomfortable.

I did those things not because you forced me.

I did them because I loved you.

Because for me, my partner's comfort is something important.

But sometimes, quietly...

I wondered.

Did you ever do the same for me?

Did you ever ask yourself what could make me feel safe?

Did you ever wonder if I felt loved in the way I needed?

I am not saying that I am right and you are wrong.

I only want us to see this relationship from both sides.

Because maybe, all this time, we were both trying.

We were just trying in different ways.

I know your life has not always been easy.

I know you have your own wounds and fears.

That is why I never truly hated you.

I was only tired.

Not tired of loving you.

But tired of constantly wondering if I was still loved the same way as before.

I also remember when you told me about someone from your past.

I felt like there was still a small part of your heart that was affected by that story.

Not because you still loved that person.

But maybe because you once experienced a kind of love that made you feel wanted and valued.

Maybe that is why you always search for someone who will stay and not leave you.

If one day you decide that this relationship is no longer what you want...

I will not force you to stay.

But there is one lesson I will always remember.

Don't rush to call comfort love.

Because the comfort we feel at the beginning does not always show who someone truly is.

For me, love is not only about how someone makes us feel at the start.

Love is about how someone continues choosing us after seeing our flaws, our wounds, and the imperfect parts of ourselves.

I don't know how our story will end.

But whatever happens...

Thank you.

Thank you for being a part of my life.

And I hope that if one day we have to walk on different paths, we both carry lessons from this relationship, not wounds that we continue to carry forever.`
},

{
    title: "Chapter 6\nA Few Things I Never Said",
    content: `To be honest, this part feels a little embarrassing for me.

Before I met you, I was the kind of person who avoided saying cheesy or romantic things. They always made me cringe. But somehow, for you, I did it anyway. Not because it came naturally, but because I truly loved you.

When I look at you, I see someone with a kind of empathy that many people don't notice. I see someone incredibly strong—someone who kept moving forward despite every storm life threw at him.

Maybe I don't compliment you very often. It's not because I don't appreciate you. I just never really knew how to put beautiful thoughts into beautiful words. Sometimes my feelings stay hidden between the lines, and I know that may have left you feeling confused, or even made you think I saw you in a bad way.

Life has never been only about love.

We both have our own dreams, our own future, our own responsibilities. There are jobs to chase, friends to care about, and battles that no one else can fight for us. We both get tired. We both carry things we're trying to overcome.

I still remember when you told me to relax.

I want to be like you sometimes—calm, steady, and able to take things one step at a time. I can be calm too, depending on the situation. But there's one thing I can never be relaxed about: my dreams and my future.

I'll keep fighting for them, no matter how difficult the road becomes. Even if I have to fall again and again. Even if luck rarely seems to be on my side. I won't lose hope. If the path has to be full of twists and turns before I reach the destination, then so be it.

The same goes for you.

We both have our own lives in the real world. Our own paths to walk.

And more than anything, I hope we both succeed in reaching the futures we're fighting for.`
}

];

// ==========================
// CURRENT PAGE
// ==========================

let current = 0;


// ==========================
// SHOW CHAPTER
// ==========================

function showChapter(){

    chapterTitle.style.opacity="0";
    chapterContent.style.opacity="0";

    setTimeout(()=>{

        chapterTitle.innerHTML =
        chapters[current].title.replace("\n","<br>");

        chapterContent.innerText =
        chapters[current].content;

        pageNumber.innerText =
        `${current+1} / ${chapters.length}`;

        progressBar.style.width =
        ((current+1)/chapters.length)*100+"%";

        chapterTitle.style.opacity="1";
        chapterContent.style.opacity="1";

    },300);

    prevBtn.disabled = current === 0;
nextBtn.disabled = false;

if (current === chapters.length - 1) {
    nextBtn.textContent = "Finish";
} else {
    nextBtn.textContent = "Next";
}

}


// ==========================
// NEXT
// ==========================

nextBtn.addEventListener("click",()=>{

    if(current < chapters.length-1){

        current++;

        showChapter();

    }else{

        book.style.display="none";

        endingPage.style.display="flex";

    }

});


// ==========================
// PREVIOUS
// ==========================

prevBtn.addEventListener("click",()=>{

    if(current>0){

        current--;

        showChapter();

    }

});


// ==========================
// RESTART
// ==========================

restartBtn.addEventListener("click",()=>{

    endingPage.style.display="none";

    book.style.display="flex";

    current=0;

    showChapter();

});
  


