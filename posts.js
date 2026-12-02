/* =====================================================================
   ANUSHREE'S POSTS — this is the only file you need to edit to post.

   HOW TO ADD A NEW POST
   1. Copy the example block below (from the first { to the },).
   2. Paste it right under the line  "const POSTS = ["  so the newest
      post is at the top.
   3. Change the date, title, tag and text. Keep the quote marks and
      the ` backticks around the text.
   4. Leave an empty line between paragraphs.
   5. Save (on GitHub: "Commit changes"). The site updates in ~1 minute.

   Example block to copy:

   {
     date: "2026-12-01",
     title: "Your post title",
     tag: "Update",
     photos: [
       { src: "images/your-photo.jpg", caption: "A short caption" }
     ],
     text: `First paragraph.

Second paragraph. Links like https://example.com work automatically.`
   },

   ---------------------------------------------------------------------
   ADDING PHOTOS
   1. Upload the photo into the "images" folder first.
      Use simple file names: no spaces, e.g. seminar-2026.jpg
   2. Then mention it in the post in one of two ways:

   a) PHOTOS UNDER THE FIRST PARAGRAPH — the  photos:  line.
      One photo shows large; two or more show as a gallery.
        photos: [
          { src: "images/seminar-1.jpg", caption: "Presenting my findings" },
          { src: "images/seminar-2.jpg", caption: "With fellow researchers" }
        ],
      Don't want a photo? Delete the whole  photos: [ ... ],  part.

   b) A PHOTO BETWEEN PARAGRAPHS — put this on its own line, with an
      empty line above and below it:
        [photo: images/field-visit.jpg | Caption goes here]

   Tip: phone photos are large. Resize to about 1200 pixels wide
   (under 500 KB) so the site stays fast. Visitors can tap any photo
   to see it full screen.
   ---------------------------------------------------------------------

   Tag ideas: Update, Research, Reading notes, Conference, Reflection
   ===================================================================== */

const POSTS = [

  {
    date: "2026-02-14",
    title: "A free lunch for children in Khulna",
    tag: "Community service",
    photos: [
      { src: "images/free-lunch.jpg", caption: "Cooking for the lunch in Khulna" }
    ],
    text: `Arranged a free lunch for underprivileged children in Khulna, and joined in the cooking myself. It continues something I first started as a student at the University of Dhaka in 2017.`
  },

  {
    date: "2023-01-24",
    title: "Hosting the annual sports prize-giving at Kabi Sufia Kamal Hall",
    tag: "Leadership",
    photos: [
      { src: "images/honorable-provost.jpg", caption: "With our Provost, Dr. Tauhida Rashid" }
    ],
    text: `With our honourable Provost, Dr. Tauhida Rashid, at the annual sports prize-giving ceremony of Kabi Sufia Kamal Hall, University of Dhaka. I served as host of the event.`
  },

  {
    date: "2021-12-20",
    title: "Celebrating the University of Dhaka's centenary",
    tag: "Event",
    photos: [
      { src: "images/Get-together.jpg", caption: "Department of Sanskrit, University of Dhaka" }
    ],
    text: `A get-together with classmates and teachers of the Department of Sanskrit after we successfully organised our programme celebrating the 100th Foundation Day of the University of Dhaka.`
  },

  {
    date: "2021-10-30",
    title: "An exhibition on cultural superstitions",
    tag: "Research",
    photos: [
      { src: "images/cultural-superstitions1.jpg" },
      { src: "images/cultural-superstitions2.jpg" }
    ],
    text: `Visited an exhibition exploring cultural superstitions with our course coordinator, Al Nasif.

Seeing how artists interpret belief and superstition sharpened my interest in how such ideas shape everyday decisions, including decisions about health. That question now sits at the centre of my research.`
  },

  {
    date: "2021-10-15",
    title: "Submitting my research methodology project",
    tag: "Research",
    photos: [
      { src: "images/Submission-day.jpg", caption: "With course coordinator Dr. Sanchita Guha" }
    ],
    text: `Submission day for our individual research methodology projects, with our course coordinator, Dr. Sanchita Guha.

This course gave me my first hands-on training in designing and carrying out a research project, the foundation for the mixed-methods study I later completed.`
  },

  {
    date: "2019-08-16",
    title: "Recognised by the Dhaka University Tourist Society",
    tag: "Leadership",
    photos: [
      { src: "images/Prize-giving-ceremony.jpg", caption: "Receiving the DUTS appreciation award" }
    ],
    text: `Received an appreciation award from the Dhaka University Tourist Society (DUTS) for serving as Assistant Office Secretary of its 2018–19 committee.`
  },

  {
    date: "2019-03-04",
    title: "Department study tour to India",
    tag: "Academic",
    photos: [
      { src: "images/Tour1.jpg" },
      { src: "images/Tour2.jpg", caption: "At India Gate, Delhi" },
      { src: "images/Tour3.jpg", caption: "Manali" }
    ],
    text: `Took part in the Department of Sanskrit's annual international study tour, visiting Delhi, Agra, Kashmir and Manali.

Seeing historic and cultural sites linked to the traditions we study, and the everyday life around them, was a highlight of my undergraduate years.`
  },

  {
    date: "2018-08-03",
    title: "Brave the Shave: standing with cancer patients",
    tag: "Community service",
    photos: [
      { src: "images/Brave-the-Shave.jpg", caption: "After donating my hair" }
    ],
    text: `Took part in Brave the Shave, a programme in solidarity with cancer patients, and donated my hair.

Hair loss during treatment can carry real stigma, especially for women. This is part of the social side of illness that I now study in my research on cancer awareness in Bangladesh.`
  },

  {
    date: "2018-07-15",
    title: "Elected Assistant Office Secretary of the Dhaka University Tourist Society",
    tag: "Leadership",
    photos: [
      { src: "images/DUTS_election.jpg", caption: "With our honourable adviser after the election" }
    ],
    text: `With our honourable adviser after the Dhaka University Tourist Society (DUTS) election, where I was elected Assistant Office Secretary of the 2018–19 committee.

Through the society I helped organise events such as World Tourism Day and student tours.`
  },

  {
    date: "2017-06-06",
    title: "A seminar by Professor Amartya Sen",
    tag: "Academic",
    photos: [
      { src: "images/Amartya-Sen.jpg" }
    ],
    text: `Attended a seminar by Nobel laureate Professor Amartya Sen.

His work on inequality, capability and health as part of human development continues to shape how I think about access to care in Bangladesh.`
  },

  {
    date: "2017-04-24",
    title: "Welcoming the Indian High Commissioner",
    tag: "Event",
    photos: [
      { src: "images/cultural-program.jpg" }
    ],
    text: `Helped organise a cultural programme to welcome the Indian High Commissioner during his visit to the University of Dhaka, presenting Bengali culture to our guests.`
  },

  {
    date: "2017-03-25",
    title: "Standing up for a safer campus",
    tag: "Civic engagement",
    photos: [
      { src: "images/student_protest1.jpg" },
      { src: "images/student_protest2.jpg" }
    ],
    text: `Joined fellow students at the University of Dhaka in a peaceful demonstration calling for a campus free from violence and intimidation.

It was an early lesson in how collective action can shape institutions and everyday life.`
  },

  {
    date: "2017-02-14",
    title: "Lunch for underprivileged children at the University of Dhaka",
    tag: "Community service",
    photos: [
      { src: "images/IMG_3949.JPG" },
      { src: "images/IMG_3951.JPG" },
      { src: "images/IMG_3952.JPG" },
      { src: "images/IMG_3953.JPG" }
    ],
    text: `On Valentine's Day, with the help of my classmates, I arranged a lunch for underprivileged children at the University of Dhaka.`
  },

  {
    date: "2026-11-18",
    title: "Welcome to my website",
    tag: "Update",
    photos: [
      { src: "images/graduation-day.jpg", caption: "Graduation day at the University of Dhaka" }
    ],
    text: `Hello, and thank you for visiting. I'm Anushree Sarker, a graduate of the Department of Sanskrit at the University of Dhaka, now preparing for master's and doctoral study. My interests span medical sociology, health-seeking behaviour, women's health, chronic disease awareness, social norms, and quantitative and qualitative research methods.

I'll use this page to share updates on my research, notes on what I'm reading, and reflections on health, gender and society in Bangladesh. If you work on similar questions, I would be glad to hear from you.`
  },

  {
    date: "2026-11-10",
    title: "Working paper: cultural mindsets and chronic disease awareness",
    tag: "Research",
    text: `I recently completed a mixed-methods study on how cultural beliefs shape awareness of chronic diseases and cancer in Bangladesh, with a focus on breast cancer among women.

The study combined a survey of 500 people in Dhaka, Barisal and Sylhet with 50 qualitative interviews. One clear finding was the urban–rural gap: rural respondents leaned more on traditional healers, expressed more fatalistic views about illness, and knew less about breast self-examination.

The abstract is in the Research section of this site. The full paper is available on request.`
  }

];
