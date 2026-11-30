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
   date: "2017-02-14",
   title: "Arranged lunch for underpriviledged children at the University Of Dhaka",
   tag: "Update",
   photos: [
       { src: "images/IMG_3949.JPG,IMG_3951.JPG,IMG_3952.JPG,IMG_3953.JPG, caption: "On Valentine's Day, with the assistance of my classmates, I arranged a lunch for underprivileged children at the University of Dhaka." }
    ],
   text: `First paragraph.

Second paragraph. Links like https://example.com work automatically.`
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
